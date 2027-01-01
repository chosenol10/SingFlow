'use strict'
const {test} = require('node:test')
const assert = require('node:assert/strict')
const evaluator = require('./evaluate.cjs')
const {createTakeContract} = require('./take-contract.cjs')

function fixture() {
  const lesson = {schemaVersion:1, id:'demo', version:2, phrases:[
    {id:'p1', startMs:1000, endMs:1200, notes:[
      {syllableId:'s1', startMs:1000, endMs:1030},
      {syllableId:'s2', startMs:1050, endMs:1073},
      {syllableId:'s2', startMs:1073, endMs:1090}
    ]}
  ]}
  const context = {lessonId:'demo', version:2, phraseId:'p1', syllableId:'s2',
    speed:0.5, transpose:-1, deviceToken:Symbol(), routeToken:Symbol()}
  const selection = {...context, firstToken:Symbol(), secondToken:Symbol()}
  const take = (takeToken,cents) => ({...context,takeToken,
    bins:[1050,1060,1070,1073,1083].map(startMs=>({startMs,cents}))})
  const pair = {first:take(selection.firstToken,-90),
    second:take(selection.secondToken,-35),direction:'raise'}
  return {lesson,selection,pair,run:createTakeContract(lesson,selection)}
}

test('original note grid, no rest, no speed scaling, no device data forwarded', t=>{
  const {run,pair,lesson,selection} = fixture()
  lesson.phrases[0].notes.pop()
  selection.speed = 1
  const spy = t.mock.method(evaluator,'evaluate')
  assert.equal(run(pair),'improved')
  const key = '["demo",2,"p1","s2"]'
  assert.deepEqual(spy.mock.calls[0].arguments,[{
    first:{key,bins:Array(5).fill(-90)}, second:{key,bins:Array(5).fill(-35)},direction:'raise'
  }])
})

test('explicit unvoiced bins preserve the denominator at 60% and 40%', ()=>{
  const {run,pair} = fixture()
  const bins = pair.second.bins
  bins[0].cents = bins[1].cents = null
  assert.equal(run(pair),'improved')
  bins[2].cents = null
  assert.equal(run(pair),'insufficient')
})

test('60 percent in each take cannot hide only 20 percent overlap',()=>{
  const {run,pair}=fixture()
  pair.first.bins.forEach((bin,i)=>{bin.cents=[-100,-100,-55,null,null][i]})
  pair.second.bins.forEach((bin,i)=>{bin.cents=[null,null,-55,-10,-10][i]})
  assert.equal(run(pair),'insufficient')
  assert.equal(evaluator.evaluate({
    first:{key:'s2',bins:pair.first.bins.map(bin=>bin.cents)},
    second:{key:'s2',bins:pair.second.bins.map(bin=>bin.cents)},
    direction:'raise'
  }),'insufficient')
})

test('decimal subtraction at the improvement threshold',()=>{
  const {run,pair}=fixture()
  pair.first.bins.forEach(bin=>{bin.cents=-80.1})
  pair.second.bins.forEach(bin=>{bin.cents=-60.1})
  assert.equal(run(pair),'improved')
  pair.second.bins.forEach(bin=>{bin.cents=-60.14})
  assert.equal(run(pair),'too-small')
})

test('second take coverage cannot reverse the first take correction direction',()=>{
  const {run,pair}=fixture()
  pair.first.bins.forEach((bin,i)=>{bin.cents=[-100,-100,90,90,90][i]})
  pair.second.bins.forEach((bin,i)=>{bin.cents=[-35,-35,35,null,null][i]})
  assert.equal(run({...pair,direction:'lower'}),'improved')
  assert.equal(run({...pair,direction:'raise'}),'wrong-direction')
})

function reject(name,change,field) {
  test(name,t=>{
    const {run,pair} = fixture()
    change(pair)
    const spy = t.mock.method(evaluator,'evaluate')
    assert.throws(()=>run(pair),{name:'RangeError',message:'Invalid '+field})
    assert.equal(spy.mock.callCount(),0)
  })
}
for(const [field,value] of Object.entries({lessonId:'other',version:1,phraseId:'p2',
  syllableId:'s1',speed:1,transpose:0,deviceToken:Symbol(),routeToken:Symbol(),takeToken:Symbol()})){
  reject('changed '+field,p=>{p.second[field]=value},field)
  reject('both missing '+field,p=>{delete p.first[field];delete p.second[field]},field)
}
reject('same wrong lesson',p=>{p.first.lessonId=p.second.lessonId='wrong'},'lessonId')
reject('replay',p=>{p.second=p.first},'takeToken')
reject('first incomplete',p=>p.first.bins.pop(),'binCount')
reject('second incomplete',p=>p.second.bins.pop(),'binCount')
reject('both missing same target',p=>{for(const t of [p.first,p.second])t.bins.splice(2,1)},'binCount')
reject('both empty',p=>{p.first.bins=p.second.bins=[]},'binCount')
reject('extra target',p=>p.first.bins.push({startMs:1090,cents:0}),'binCount')
reject('hole',p=>{delete p.first.bins[1]},'missingBin')
reject('duplicate',p=>{p.first.bins[2]=p.first.bins[1]},'startMs')
reject('both shifted',p=>{p.first.bins[1].startMs=p.second.bins[1].startMs=1061},'startMs')
reject('reordered',p=>p.second.bins.reverse(),'startMs')
reject('missing direction',p=>{delete p.direction},'direction')
for(const v of [NaN,Infinity,undefined,'0']) reject('invalid cents '+v,p=>{p.second.bins[0].cents=v},'cents')
for(const [field,value] of Object.entries({speed:0.9,transpose:4,deviceToken:'raw',routeToken:Symbol('named'),syllableId:'unknown'})){
  test('invalid reference '+field,()=>{
    const {lesson,selection}=fixture()
    assert.throws(()=>createTakeContract(lesson,{...selection,[field]:value}),RangeError)
  })
}
test('malformed timeline and reused token',()=>{
  const {lesson,selection}=fixture()
  assert.throws(()=>createTakeContract(lesson,{...selection,secondToken:selection.firstToken}),/tokens/)
  lesson.phrases[0].notes[2].startMs++
  assert.throws(()=>createTakeContract(lesson,selection),/syllableId/)
})
