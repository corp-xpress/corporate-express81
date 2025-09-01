export default async function handler(req){
  try{
    const form = await req.formData();
    const legal = form.get('legal_name')||'';
    const alt = form.get('alt_name')||'';
    try{
      if(process.env.RESEND_API_KEY){
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({ from:'info@corp-xpress.com'info@corp-xpress.com', to:'info@corp-xpress.com', subject:'New Intake (names)', text:`Business Legal Name: ${legal}\nAlternative Name: ${alt}` });
      }
    }catch(e){}
    return new Response(JSON.stringify({ok:true}), {status:200, headers:{'content-type':'application/json'}});
  }catch(e){
    return new Response(JSON.stringify({ok:false}), {status:200, headers:{'content-type':'application/json'}});
  }
}