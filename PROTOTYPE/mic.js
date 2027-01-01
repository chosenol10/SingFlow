'use strict'
const el=id=>document.getElementById(id)
const target=el('target'),start=el('start'),play=el('play')
const ctx=document.querySelector('canvas').getContext('2d')
const hz=m=>440*2**((m-69)/12)
const nameOf=m=>['Đô','Đô♯','Rê','Rê♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'][m%12] + ' '+(Math.floor(m/12)-1)
for(let m=41;m<=81;m++)target.add(new Option(nameOf(m)+' · '+Math.round(hz(m))+' Hz',m))
target.value='57'
let session=null, points=[]
function paint(now){
  ctx.clearRect(0,0,800,308)
  ctx.fillStyle='#142e35';ctx.fillRect(0,134,800,40)
  ctx.fillStyle='#65e4d0';ctx.fillRect(0,153,800,2)
  ctx.beginPath();ctx.strokeStyle='#ffaf78';ctx.lineWidth=6
  let last=-Infinity
  while(points.length&&points[0].at<now-4000)points.shift()
  for(const {at,cents} of points){
    if(cents===null){last=-Infinity;continue}
    const x=798-(now-at)/5,y=154-Math.max(-360,Math.min(360,cents))*.4
    if(at-last>150)ctx.moveTo(x,y);else ctx.lineTo(x,y)
    last=at
  }
  ctx.stroke()
}
function clearTrace(){
  points=[];paint(0)
  el('note').textContent='—';el('hz').textContent='Chưa có giọng';el('level').value=0
}
function stop(message='Đã dừng. Bấm Bắt đầu hát để thử lại.'){
  const s=session
  session=null
  if(s){
    clearInterval(s.timer)
    s.stream?.getTracks().forEach(t=>t.stop())
    s.samples?.fill(0)
    if(s.audio.state!=='closed')s.audio.close().catch(()=>{})
  }
  clearTrace()
  start.dataset.stop='false';start.textContent='Bắt đầu hát'
  play.disabled=target.disabled=false
  el('state').textContent='Mic đang tắt';el('cue').textContent='Sẵn sàng'
  el('status').textContent=message
}
function analyse(s){
  if(session!==s)return
  if(s.audio.state!=='running')return stop('Âm thanh bị gián đoạn. Hãy bắt đầu lại.')
  s.analyser.getFloatTimeDomainData(s.samples)
  let energy=0
  for(const v of s.samples)energy+=v*v
  const rms=Math.sqrt(energy/s.samples.length)
  el('level').value=Math.min(1,rms*6)
  const f=rms>.003?estimatePitch(s.samples,s.audio.sampleRate):null
  const cents=f===null?null:1200*Math.log2(f/hz(+target.value))
  const now=performance.now()
  points.push({at:now,cents});paint(now)
  el('note').textContent=f===null?'—':nameOf(Math.round(69+12*Math.log2(f/440)))
  el('hz').textContent=f===null?'Chưa có giọng':f.toFixed(1)+' Hz · '+(cents>0?'+':'')+Math.round(cents)+' cents'
  el('cue').textContent=f===null?'Ngân một nốt rõ hơn':Math.abs(cents)<=50?'✓ Đúng cao độ':cents<0?'↑ Nâng giọng':'↓ Hạ giọng'
}
async function begin(mic){
  if(session)return stop()
  if(mic&&(!navigator.mediaDevices?.getUserMedia||typeof estimatePitch!=='function'))
    return stop('Không mở được bộ đo. Mở mic.html từ thư mục PROTOTYPE bằng Edge hoặc Chrome.')
  let s
  try{
    s=session={audio:new AudioContext()}
    start.dataset.stop='true';start.textContent=mic?'Hủy':'Dừng nốt mẫu'
    play.disabled=target.disabled=true
    el('status').textContent=mic?'Đang chờ quyền dùng mic…':'Nghe nốt rồi hát lại khi mic được bật.'
    await s.audio.resume()
    if(session!==s)return
    if(!mic){
      const osc=s.audio.createOscillator(),gain=s.audio.createGain(),now=s.audio.currentTime
      osc.frequency.value=hz(+target.value)
      gain.gain.setValueAtTime(0,now).linearRampToValueAtTime(.065,now+.03).setValueAtTime(.065,now+1).linearRampToValueAtTime(0,now+1.2)
      osc.connect(gain).connect(s.audio.destination)
      osc.onended=()=>{if(session===s)stop('Bấm Bắt đầu hát rồi ngân lại nốt vừa nghe.')}
      osc.start();osc.stop(now+1.2);return
    }
    const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:false,echoCancellation:false,autoGainControl:false},video:false})
    if(session!==s){stream.getTracks().forEach(t=>t.stop());return}
    s.stream=stream
    const lost=()=>{if(session===s)stop('Mic bị ngắt. Kiểm tra thiết bị rồi thử lại.')}
    for(const track of stream.getAudioTracks()){track.onended=lost;track.onmute=lost}
    s.analyser=s.audio.createAnalyser()
    s.analyser.fftSize=2**Math.ceil(Math.log2(s.audio.sampleRate*.046))
    s.samples=new Float32Array(s.analyser.fftSize)
    s.source=s.audio.createMediaStreamSource(stream)
    s.source.connect(s.analyser)
    start.textContent='Dừng mic';el('state').textContent='● Mic đang bật'
    el('status').textContent='Hát từng nốt trong phòng yên tĩnh. Dừng mic để đổi nốt mẫu.'
    s.timer=setInterval(()=>analyse(s),50)
  }catch(e){
    if(session===s||!s)stop(e.name==='NotAllowedError'?'Mic chưa được phép. Cho phép mic trong trình duyệt và Windows rồi thử lại.':e.name==='NotFoundError'?'Không tìm thấy mic. Hãy kết nối thiết bị.':'Không thể mở âm thanh. Kiểm tra thiết bị rồi thử lại.')
  }
}
start.onclick=()=>begin(true)
play.onclick=()=>begin(false)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
window.addEventListener('pagehide',()=>stop())
navigator.mediaDevices?.addEventListener('devicechange',()=>{if(session?.stream)stop('Thiết bị thay đổi. Hãy bắt đầu lại.')})
clearTrace()
