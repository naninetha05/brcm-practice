import {createRoot} from 'react-dom/client'
import {Button} from './components/ui/button'
import {Input} from './components/ui/input'
import './hero.css'
declare function enter(event:React.FormEvent<HTMLFormElement>):void
const root=createRoot(document.getElementById('intro')!)
function Landing(){
 function start(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(!(document.getElementById('nickname') as HTMLInputElement).value.trim())return
  enter(e)
  document.body.classList.remove('entering')
  root.unmount()
 }
 return <div className="room relative flex flex-col items-center justify-center overflow-hidden text-center">
  <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" aria-hidden="true" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"/>
  <div className="relative z-10 flex flex-col items-center px-6">
   <div className="animate-fade-rise text-xs tracking-[0.24em] font-medium">BRCM PRACTICE ROOM</div>
   <h1 style={{fontFamily:"'Instrument Serif', serif"}} className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] font-normal">Ready for<br/>your <em>quiz?</em></h1>
   <form onSubmit={start}>
    <div className="liquid-glass animate-fade-rise-delay rounded-full"><Input id="nickname" required maxLength={28} pattern=".*\S.*" autoComplete="off" aria-label="Your name" placeholder="Enter your name" className="text-center"/></div>
    <div className="animate-fade-rise-delay-2"><Button className="liquid-glass cursor-pointer px-14 py-5" type="submit">Start</Button></div>
   </form>
  </div>
 </div>
}
root.render(<Landing/>)
