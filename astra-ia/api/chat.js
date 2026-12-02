module.exports=async(req,res)=>{
  if(req.method!=="POST")return res.status(405).json({error:"Método no permitido"});
  try{
    const {messages,tier}=req.body||{};
    if(!Array.isArray(messages)||!messages.length)return res.status(400).json({error:"Mensajes inválidos"});
    const model=tier==="complex"?"claude-opus-5-5":"claude-sonnet-5-5";
    const clean=messages.slice(-20).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,12000)}));
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":process.env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01"},body:JSON.stringify({model,max_tokens:tier==="complex"?8000:2000,messages:clean})});
    const j=await r.json();
    if(!r.ok)return res.status(500).json({error:(j.error&&j.error.message)||"Error de la IA"});
    res.status(200).json({text:j.content.filter(c=>c.type==="text").map(c=>c.text).join("")});
  }catch(e){res.status(500).json({error:"Error del servidor"})}
};
