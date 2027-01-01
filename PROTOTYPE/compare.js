'use strict'
const lesson={schemaVersion:1,id:'may',version:1,phrases:[{
  id:'p1',startMs:0,endMs:6000,notes:starts.map((startMs,i)=>({
    startMs,endMs:ends[i],syllableId:'w'+syllables[i]
  }))
}]}
let previous=null, sampleAudio=null
const wordSelect=el('word'), directionSelect=el('direction')
words.forEach((word,i)=>wordSelect.add(new Option(word.textContent,String(i))))
function controls(){
  const comparing=!!previous
  const done=!el('result').hidden
  el('choice').hidden=!comparing
  el('reset').hidden=!comparing&&!done
  el('sample').disabled=false
  el('round').textContent=done?'KẾT QUẢ':comparing?'LƯỢT 2 / 2':'LƯỢT 1 / 2'
  button.hidden=done
  button.disabled=comparing&&(!wordSelect.value||!directionSelect.value)
  button.textContent=comparing?'Hát lượt 2':'Bắt đầu hát'
}
wordSelect.onchange=directionSelect.onchange=controls
function lockAttempt(){
  el('sample').disabled=true
  el('choice').hidden=el('reset').hidden=true
}
function resetPair(){
  previous=null
  wordSelect.value=directionSelect.value=''
  el('result').hidden=true
  el('metrics').replaceChildren()
  el('headline').textContent=el('verdict').textContent=''
  el('common-coverage').textContent=''
  el('cue').textContent='Sẵn sàng'
  el('status').textContent='Bấm Bắt đầu hát và cho phép dùng mic.'
  progress.value=0
  controls()
}
el('reset').onclick=()=>{
  resetPair()
  button.focus()
}

function makeTake(s,selection,token){
  const bins=[]
  for(const note of lesson.phrases[0].notes){
    if(note.syllableId!==selection.syllableId)continue
    for(let ms=note.startMs;ms<note.endMs;ms+=10)
      bins.push({startMs:ms,cents:s.bins[ms/10]})
  }
  return {...selection,lessonId:lesson.id,version:lesson.version,takeToken:token,bins}
}
function comparePair(a,b){
  if(!a.input||a.input!==b.input){
    resetPair()
    el('status').textContent='Không xác minh được cùng mic. Giữ nguyên thiết bị và hát lại từ đầu.'
    return
  }
  const selection={phraseId:'p1',syllableId:'w'+wordSelect.value,speed:1,transpose:0,
    deviceToken:Symbol(),routeToken:Symbol(),firstToken:a.token,secondToken:b.token}
  const first=makeTake(a,selection,a.token), second=makeTake(b,selection,b.token)
  const outcome=createTakeContract(lesson,selection)({first,second,direction:directionSelect.value})
  const raw=[first,second].map(take=>take.bins.map(bin=>bin.cents))
  const shared=sharedBins(...raw)
  const common=shared[0].filter(Number.isFinite).length/shared[0].length
  const missing=raw.flatMap((bins,i)=>bins.filter(Number.isFinite).length/bins.length<.6?[i+1]:[])
  const messages={
    improved:'Bạn đã chọn đúng hướng. Lượt hai sát nốt hơn ở phần đo được trong cả hai lượt.',
    insufficient:missing.length?'Chưa đủ dữ liệu giọng ở lượt '+missing.join(' và ')+'.':
      'Hai lượt có quá ít thời điểm cùng có giọng để so sánh ('+Math.floor(common*100)+'%).',
    'wrong-direction':'Hướng bạn chọn chưa khớp với độ lệch của lượt đầu.',
    'not-eligible-word':'Chữ này ở lượt đầu đã gần nốt mẫu. Thử chọn chữ khác.',
    review:'Giọng dao động hai phía của nốt đích. Hãy thử giữ nốt đều hơn.',
    'too-small':'Chưa đạt mức cải thiện thử nghiệm 20 cents.'
  }
  const values=shared.map((bins,i)=>{
    const voiced=bins.filter(Number.isFinite)
    const coverage=raw[i].filter(Number.isFinite).length/bins.length
    const error=common>=.6?middle(voiced.map(Math.abs)):null
    const box=document.createElement('div'), number=document.createElement('strong')
    box.textContent='Lượt '+(i+1)
    number.textContent=error===null?'—':error.toFixed(1)+' ¢'
    box.append(number,'Có giọng '+Math.floor(coverage*100)+'%')
    el('metrics').append(box)
    return error
  })
  const delta=values[0]-values[1]
  const change=values.includes(null)?'Thiếu dữ liệu':delta>=19.95&&!reachesImprovementThreshold(delta)?'Giảm dưới 20 cents':Math.abs(delta)<.05?'Không đổi':
    (delta>0?'Giảm ':'Tăng ')+Math.abs(delta).toFixed(1)+' cents'
  el('headline').textContent=words[+wordSelect.value].textContent+' · '+change
  el('common-coverage').textContent='Có giọng ở cả hai lượt trong '+Math.floor(common*100)+'% thời lượng của chữ.'
  el('verdict').textContent=messages[outcome]
  el('result').hidden=false
  el('status').textContent='Đã tắt mic. So sánh trung vị độ lệch tuyệt đối của chữ đã chọn.'
}
function endAttempt(s,complete){
  if(complete){
    const take={input:s.input,bins:s.bins,token:Symbol()}
    if(previous){
      const first=previous
      previous=null
      comparePair(first,take)
    }else if(!take.bins.some(Number.isFinite)){
      el('status').textContent='Chưa nghe rõ giọng. Hãy kiểm tra mic và hát lại lượt 1.'
    }else{
      previous=take
      el('status').textContent='Đã tắt mic. Chọn chữ và hướng chỉnh trước khi hát lại.'
    }
  }
  controls()
}

function stopSample(){
  if(!sampleAudio)return
  const a=sampleAudio
  sampleAudio=null
  el('sample-speed').disabled=false
  clearInterval(a.timer)
  a.close().catch(()=>{})
  el('sample').textContent='▷ Nghe câu mẫu'
  el('pause-sample').hidden=true
  el('pause-sample').disabled=false
  el('pause-sample').textContent='Tạm dừng mẫu'
  el('sample-status').textContent='Đã dừng mẫu. Bấm Nghe câu mẫu để nghe lại.'
  highlight(-1);progress.value=0
  controls()
}
el('sample').onclick=async()=>{
  if(sampleAudio)return stopSample()
  if(session)return
  let a
  try{
    const speedSelect=el('sample-speed')
    const readRate=()=>{
      const speed=Number(speedSelect.value)
      return [0.5,0.75,1].includes(speed)?1000*speed:1000
    }
    let scoreMsPerSecond=readRate()
    a=sampleAudio=new AudioContext()
    speedSelect.disabled=true
    button.disabled=true
    el('choice').hidden=el('reset').hidden=true
    el('sample').textContent='Dừng mẫu'
    el('sample-status').textContent='Đang mở âm thanh mẫu…'
    await a.resume()
    if(sampleAudio!==a)return
    el('pause-sample').hidden=false
    el('sample-status').textContent='Đang nghe mẫu. Theo dõi chữ được tô sáng.'
    let base=a.currentTime+.03
    const schedule=(at)=>pitches.map((pitch,i)=>{
      const osc=a.createOscillator(),g=a.createGain()
      const from=at+starts[i]/scoreMsPerSecond,to=at+ends[i]/scoreMsPerSecond
      osc.frequency.value=440*2**((pitch-69)/12)
      g.gain.setValueAtTime(0,from).linearRampToValueAtTime(.065,from+.015)
        .setValueAtTime(.065,to-.025).linearRampToValueAtTime(0,to)
      osc.connect(g).connect(a.destination)
      osc.start(from);osc.stop(to)
      return osc
    })
    let next=null
    let current=schedule(base)
    const loop=el('loop-sample')
    a.updateSpeedLock=()=>{
      speedSelect.disabled=!loop.checked||!!a.paused||a.state!=='running'||el('pause-sample').disabled
    }
    const cancel=nodes=>nodes.forEach(osc=>{osc.disconnect();osc.stop()})
    a.syncLoop=()=>{
      a.updateSpeedLock()
      if(loop.checked&&!next){
        const at=Math.max(base+progress.max/scoreMsPerSecond,a.currentTime+.015)
        next={at,nodes:schedule(at)}
      }
      else if(!loop.checked&&next&&a.currentTime<next.at){
        cancel(next.nodes)
        next=null
      }
    }
    a.syncLoop()
    a.restartAtSpeed=()=>{
      const rate=readRate()
      if(speedSelect.disabled||!loop.checked||a.paused||a.state!=='running'||rate===scoreMsPerSecond)return
      speedSelect.disabled=true
      try{
        cancel(current)
        if(next)cancel(next.nodes)
        next=null
        scoreMsPerSecond=rate
        base=a.currentTime+.03
        current=schedule(base)
        progress.value=0
        highlight(-1)
        a.syncLoop()
      }catch{
        stopSample()
        el('sample-status').textContent='Không đổi được tốc độ. Hãy nghe lại từ đầu.'
      }
    }
    a.renderPosition=()=>{
      if(next&&a.currentTime>=next.at){
        base=next.at
        current=next.nodes
        next=null
        a.syncLoop()
      }
      const ms=(a.currentTime-base)*scoreMsPerSecond
      progress.value=Math.max(0,Math.min(ms,progress.max))
      highlight(starts.findIndex((v,i)=>v<=ms&&ms<ends[i]))
      return ms
    }
    a.timer=setInterval(()=>{
      if(a.paused)return
      const ms=a.renderPosition()
      if(ms>=progress.max&&!next){
        stopSample()
        el('sample-status').textContent='Hết câu mẫu. Bấm Nghe câu mẫu để nghe lại.'
        return
      }
      if(a.state!=='running'){
        stopSample()
        el('sample-status').textContent='Âm thanh bị gián đoạn. Hãy nghe lại từ đầu.'
        return
      }
    },25)
  }catch{
    if(a===sampleAudio||!a){stopSample();el('sample-status').textContent='Không phát được mẫu. Kiểm tra loa rồi thử lại.'}
  }
}
el('loop-sample').onchange=()=>sampleAudio?.syncLoop?.()
el('sample-speed').onchange=()=>sampleAudio?.restartAtSpeed?.()
el('pause-sample').onclick=async()=>{
  const a=sampleAudio
  if(!a)return
  const control=el('pause-sample')
  const hadFocus=document.activeElement===control
  control.disabled=true
  el('sample-speed').disabled=true
  try{
    if(a.paused)await a.resume()
    else{
      a.paused=true
      await a.suspend()
    }
    if(sampleAudio!==a)return
    a.paused=a.state==='suspended'
    a.renderPosition()
    control.textContent=a.paused?'Tiếp tục mẫu':'Tạm dừng mẫu'
    el('sample-status').textContent=a.paused?'Đã tạm dừng mẫu.':'Đang nghe mẫu. Theo dõi chữ được tô sáng.'
  }catch{
    if(sampleAudio===a){
      stopSample()
      el('sample-status').textContent='Không điều khiển được âm thanh. Hãy nghe lại từ đầu.'
    }
  }finally{
    if(sampleAudio===a){
      control.disabled=false
      a.updateSpeedLock()
      if(hadFocus&&document.activeElement===document.body)control.focus()
    }
  }
}
