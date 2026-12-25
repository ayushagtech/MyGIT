const express=require("express");
const userRouter=require("./user.router.js");
const repoRouter=require("./repo.router.js");
const issueRouter=require("./issue.router.js");
const mainRouter=express.Router();

mainRouter.get("/",(req,res)=>{
    res.send("Hello");
});

mainRouter.use("/",userRouter);
mainRouter.use("/",repoRouter);
mainRouter.use("/",issueRouter);

module.exports=mainRouter;