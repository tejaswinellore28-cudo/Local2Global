require('dotenv').config(); const express=require('express'),cors=require('cors'),path=require('path');
const app=express(); app.use(cors()); app.use(express.json()); app.use('/uploads',express.static(path.join(__dirname,'uploads')));
app.get('/api/health',(req,res)=>res.json({ok:true,app:'Local2Global'}));
for(const [p,f] of Object.entries({auth:'auth',stores:'stores',products:'products',orders:'orders',cart:'cart',categories:'categories',ai:'ai',admin:'admin',upload:'upload'})) app.use('/api/'+p,require('./routes/'+f));
const port=process.env.PORT||5000; app.listen(port,()=>console.log(`API running on ${port}`));
