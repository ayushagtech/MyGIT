const express=require("express");
const userController=require("../controllers/userController.js");
const userRouter=express.Router();

userRouter.get("/all",userController.getAllUsers);
userRouter.post("/signup",userController.signup);
userRouter.post("/login",userController.login);
userRouter.get("/:id",userController.getUserProfile);
userRouter.put("/update/:id",userController.updateUserProfile);
userRouter.delete("/delete/:id",userController.deleteUserProfile);

module.exports=userRouter;