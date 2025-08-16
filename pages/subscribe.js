
import { useState } from 'react';
export default function Subscribe(){
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(e){
    e.preventDefault();
    setSending(true);
    setMsg('');
    try{
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {'content-type':'application/json'},
        body: JSON.stringify({ email })
      });
      const j = await res.json();
      if(j.ok){
        setMsg('Subscribed successfully!');
        setEmail('');
      }else{
        setMsg('Error: ' + (j.error || 'unknown'));
      }
    }catch(e){
      setMsg('Network error');
    }finally{
      setSending(false);
    }
  }

  return (
    <main style={{padding:20,fontFamily:'Inter, Arial, sans-serif'}}>
      <h1>Subscribe for updates</h1>
      <form onSubmit={submit} style={{maxWidth:420}}>
        <input placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:8,marginBottom:8}} />
        <button type="submit" disabled={!email || sending} style={{padding:'8px 12px'}}>Subscribe</button>
      </form>
      {msg && <p style={{marginTop:12}}>{msg}</p>}
      <p style={{marginTop:12,fontSize:13,color:'#666'}}>We will store your email. If Mailchimp is configured, we will add you automatically.</p>
    </main>
  );
}
