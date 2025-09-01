import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Admin(){
  const nav = useNavigate()
  const [ok,setOk] = useState(false)
  const [msg,setMsg] = useState('Checking…')
  useEffect(()=>{
    (async()=>{
      const r = await fetch('/api/admin/check',{ credentials:'include' })
      if(r.ok){ setOk(true); setMsg('Welcome!') } else { nav('/admin/login') }
    })()
  },[])
  async function sendTest(){
    const r = await fetch('/api/admin/test-email', { method:'POST' })
    setMsg(r.ok ? 'Test email sent' : 'Failed to send test email')
  }
  return <div className="max-w-3xl mx-auto px-6 py-12">
    <h1 className="text-2xl font-bold">Admin</h1>
    <p className="text-gray-600 mt-1">{msg}</p>
    {ok && <div className="mt-6 grid gap-4">
      <button onClick={sendTest} className="bg-slate-800 text-white px-4 py-2 rounded">Send test email (Resend)</button>
      <a href="/api/sitemap.xml" className="underline">View sitemap.xml</a>
      <a href="/api/robots.txt" className="underline ml-4">View robots.txt</a>
    </div>}
  </div>
}
