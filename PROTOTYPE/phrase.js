'use strict'
// First phrase in index.html. Time intervals are half-open, in milliseconds.
const starts=[0,1100,2000,2600,4600], ends=[1100,2000,2600,4400,6000], pitches=[60,63,65,62,64]
const syllables=[0,1,1,2,3]
const names=['Đô 4','Mi♭ 4','Fa 4','Rê 4','Mi 4']
const el=id=>document.getElementById(id)
const button=el('start'), progress=document.querySelector('progress')
const words='Mây bay qua đồi'.split(' ').map(text=>{
  const span=document.createElement('span')
  span.textContent=text
  el('words').append(span)
  return span
})
let session=null
function highlight(index){
  words.forEach((word,i)=>{
    if(i===syllables[index])word.setAttribute('aria-current','true')
    else word.removeAttribute('aria-current')
  })
}
function finish(message='Đã dừng. Bạn có thể hát lại.',complete=false){
  const s=session
  session=null
  if(s){
    clearInterval(s.timer)
    if(s.capture){
      s.capture.port.onmessage=null
      s.capture.port.close()
      s.capture.disconnect()
    }
    s.stream?.getTracks().forEach(track=>track.stop())
    s.samples?.fill(0)
    s.audio.close().catch(()=>{})
  }
  highlight(-1)
  progress.value=complete?progress.max:0
  button.className=''
  button.textContent='Hát lại'
  el('mic').textContent='Mic đang tắt'
  el('status').textContent=message
  el('note').textContent=names.join(' · ')
  el('cue').textContent=complete?'Hết câu':'Đã dừng'
  endAttempt(s,complete)
  if(!complete&&s){
    button.focus({preventScroll:true})
    el('status').scrollIntoView({block:'nearest'})
  }
}
function guidance(s,index){
  if(s.capture)return s.feedback?.index===index?s.feedback.text:'Chưa nghe rõ'
  s.analyser.getFloatTimeDomainData(s.samples)
  return measureFrame(s,index,s.elapsed,s.samples)
}
function measureFrame(s,index,ms,pcm){
  const frequency=estimatePitch(pcm,s.audio.sampleRate,true)
  if(!frequency)return 'Chưa nghe rõ'
  const cents=1200*Math.log2(frequency/440)-100*(pitches[index]-69)
  s.bins[Math.floor(ms/10)]=cents
  return Math.abs(cents)<=50?'✓ Đúng cao độ':cents<0?'↑ Nâng giọng':'↓ Hạ giọng'
}
function tick(s){
  if(session!==s)return
  if(s.audio.state!=='running'||document.hidden)return finish('Gián đoạn. Hãy hát lại.')
  const ms=s.elapsed=(s.audio.currentTime-s.start)*1000-s.samples.length*500/s.audio.sampleRate
  if(ms>=progress.max){
    if(!s.capture)return finish('Đã tắt mic. Hát lại để tập thêm.',true)
    if(ms>progress.max+1500)return finish('Mất dữ liệu mic. Hãy hát lại.')
    return
  }
  const index=starts.findIndex((start,i)=>start<=ms&&ms<ends[i])
  progress.value=Math.max(0,ms)
  if(index!==s.index){
    highlight(index)
    s.index=index
    el('note').textContent=ms<0?'Chuẩn bị · Đô 4':index<0?'Lấy hơi':'Nốt đích · '+names[index]
  }
  const cue=ms<0?String(Math.ceil(-ms/1000)):index<0?'Nghỉ':guidance(s,index)
  if(el('cue').textContent!==cue)el('cue').textContent=cue
}
button.onclick=async()=>{
  if(session)return finish()
  if(document.hidden)return
  if(!navigator.mediaDevices?.getUserMedia||typeof estimatePitch!=='function')
    return finish('Không mở được bộ đo. Kiểm tra các tệp và trình duyệt.')
  let s
  try{
    session=s={audio:new AudioContext({sampleRate:48000}),bins:Array(600).fill(null)}
    lockAttempt()
    button.textContent='Hủy'
    button.className='active'
    progress.value=0
    el('cue').textContent='Đang chờ mic'
    el('status').textContent='Hãy cho phép dùng mic trong trình duyệt.'
    await s.audio.resume()
    if(session!==s)return
    const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:false,echoCancellation:false,autoGainControl:false},video:false})
    if(session!==s)return stream.getTracks().forEach(track=>track.stop())
    s.stream=stream
    s.input=stream.getAudioTracks()[0].getSettings().deviceId
    const lost=()=>{if(session===s)finish('Mic bị ngắt. Kiểm tra thiết bị rồi hát lại.')}
    for(const track of stream.getAudioTracks()){
      track.onended=track.onmute=lost
      if(track.readyState==='ended')return lost()
    }
    s.analyser=s.audio.createAnalyser()
    s.analyser.fftSize=2048
    s.samples=new Float32Array(s.analyser.fftSize)
    s.source=s.audio.createMediaStreamSource(stream)
    if(location.protocol!=='file:'&&s.audio.audioWorklet){
      await s.audio.audioWorklet.addModule('capture-worklet.js')
      if(session!==s)return
      const startFrame=Math.round((s.audio.currentTime+2)*s.audio.sampleRate)
      s.start=startFrame/s.audio.sampleRate
      s.capture=new AudioWorkletNode(s.audio,'phrase-capture',{
        channelCount:1,channelCountMode:'explicit',processorOptions:{startFrame}
      })
      s.observed=new Set()
      s.capture.port.onmessage=({data})=>{
        try{
          if(session!==s)return
          if(data.done){
            if(s.observed.size!==s.bins.length)
              return finish('Thiếu khung thu âm do gián đoạn kỹ thuật. Hãy hát lại lượt này.')
            return finish('Đã tắt mic. Hát lại để tập thêm.',true)
          }
          s.observed.add(Math.floor(data.ms/10))
          const i=starts.findIndex((start,i)=>start<=data.ms&&data.ms<ends[i])
          if(i>=0)s.feedback={index:i,text:measureFrame(s,i,data.ms,data.pcm)}
        }catch{
          if(session===s)finish('Không đo được cao độ. Hãy thử lại.')
        }finally{
          data.pcm?.fill(0)
        }
      }
      s.capture.onprocessorerror=()=>{if(session===s)finish('Mất dữ liệu mic. Hãy hát lại.')}
      const mute=s.audio.createGain()
      mute.gain.value=0
      s.source.connect(s.capture).connect(mute).connect(s.audio.destination)
    }else{
      s.source.connect(s.analyser)
      s.start=s.audio.currentTime+2
    }
    el('mic').textContent='● Mic đang bật'
    button.textContent='Dừng mic'
    el('status').textContent='Ngân chữ “bay” qua hai nốt. Nghỉ một chút trước chữ “đồi”.'
    const update=()=>{
      try{tick(s)}catch{if(session===s)finish('Không đo được cao độ. Hãy thử lại.')}
    }
    s.timer=setInterval(update,s.capture?25:9)
    update()
  }catch(error){
    if(!s||session===s)finish(error.name==='NotAllowedError'?'Mic chưa được phép. Cho phép mic rồi thử lại.':'Không mở được mic. Kiểm tra thiết bị rồi thử lại.')
  }
}
function leave(){if(session)finish('Đã dừng khi rời trang.');stopSample()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
window.addEventListener('pagehide',()=>{leave();resetPair()})
navigator.mediaDevices?.addEventListener('devicechange',()=>{
  leave();resetPair()
  el('status').textContent='Thiết bị thay đổi. Hãy hát lại từ lượt 1.'
})
