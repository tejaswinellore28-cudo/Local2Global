const router=require('express').Router(),prisma=require('../client');router.get('/',async(req,res)=>res.json(await prisma.category.findMany({orderBy:{name:'asc'}})));module.exports=router;
