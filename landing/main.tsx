import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Button} from './components/ui/button'
import {Input} from './components/ui/input'
import './hero.css'
declare function enter(mode:string,name:string,password:string):Promise<string>
const root=createRoot(document.getElementById('intro')!)
function Landing(){
 const [mode,setMode]=useState("login")
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 async function start(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(!(document.getElementById('nickname') as HTMLInputElement).value.trim())return
  if(busy)return
  setBusy(true);setError('')
  try{
   const message=await enter(mode,(document.getElementById('nickname') as HTMLInputElement).value,(document.getElementById('password') as HTMLInputElement).value)
   if(message){setError(message);setBusy(false);return}
  }catch{setError('Could not connect. Please try again.');setBusy(false);return}
  document.body.classList.remove('entering')
  root.unmount()
 }
 return <div className="room relative flex flex-col items-center justify-center overflow-hidden text-center">
  <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" aria-hidden="true" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"/>
  <div className="relative z-10 flex flex-col items-center px-6">
   <div className="animate-fade-rise text-xs tracking-[0.24em] font-medium">BRCM PRACTICE ROOM</div>
   <h1 style={{fontFamily:"'Instrument Serif', serif"}} className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] font-normal">Ready for<br/>your <em>quiz?</em></h1>
   <form onSubmit={start}>
    <div className="modes liquid-glass">{['login','signup'].map(m=><button type="button" key={m} disabled={busy} aria-pressed={mode===m} onClick={()=>{setMode(m);setError('')}}>{m==='login'?'Log in':'Sign up'}</button>)}</div>
    <div className="liquid-glass animate-fade-rise-delay rounded-full"><Input id="nickname" readOnly={busy} onChange={()=>setError('')} required maxLength={28} pattern=".*\S.*" autoComplete="username" aria-label="Username" placeholder="Enter your username" className="text-center"/></div>
    <div className="liquid-glass animate-fade-rise-delay rounded-full"><Input id="password" type="password" readOnly={busy} onChange={()=>setError('')} required minLength={4} maxLength={256} autoComplete={mode==='login'?'current-password':'new-password'} aria-label="Password" placeholder={mode==='login'?'Password':'Password · 4+ characters'} className="text-center"/></div>
    {mode==='signup'&&<p className="legacy">Already practiced? Use your original browser and username to keep your progress.</p>}
    <div className="animate-fade-rise-delay-2"><Button disabled={busy} className="liquid-glass cursor-pointer px-14 py-5" type="submit">{busy?'Please wait…':mode==='login'?'Log in':'Sign up'}</Button></div>
    {error&&<div role="alert" style={{marginTop:14,textShadow:'0 1px 4px #001',background:'#001d32dc',padding:10,borderRadius:14}}>{error}</div>}
   </form>
  </div>
 </div>
}
root.render(<Landing/>)
