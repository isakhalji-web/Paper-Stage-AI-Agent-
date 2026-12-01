import express from 'express';
const app=express();app.use(express.json({limit:'2mb'}));
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'paper-stage-server',mode:'starter'}));
app.post('/api/production/plan',async(req,res)=>{const{topic='',script='',language='Urdu',duration='45–60 seconds'}=req.body??{};if(!String(topic).trim()&&!String(script).trim())return res.status(400).json({error:'Provide a topic or script.'});return res.status(501).json({error:'Gemini production planning is not connected yet. Implement using AI_STUDIO_BUILD_PROMPT.md.',received:{topic,script,language,duration}})});
const port=Number(process.env.PORT||8080);app.listen(port,'0.0.0.0',()=>console.log('Paper Stage starter server on '+port));
