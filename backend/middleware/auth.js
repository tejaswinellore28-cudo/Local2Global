const jwt = require('jsonwebtoken');
module.exports = (roles=[]) => (req,res,next)=>{
  try { const h=req.headers.authorization||''; if(!h.startsWith('Bearer ')) return res.status(401).json({error:'Login required'}); req.user=jwt.verify(h.slice(7),process.env.JWT_SECRET); if(roles.length&&!roles.includes(req.user.role)) return res.status(403).json({error:'Access denied'}); next(); }
  catch(e){res.status(401).json({error:'Invalid or expired token'});}
};
