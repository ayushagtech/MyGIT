const express=require("express");
const issueController=require("../controllers/issueController.js");
const issueRouter=express.Router();

issueRouter.post("create",issueController.createIsuue);
issueRouter.put("/update/:id",issueController.updateIssueById);
issueRouter.delete("/delete/:id",issueController.deleteIssueById);
issueRouter.get("/all",issueController.getAllIssues);
issueRouter.get("/:id",issueController.getIssueById);

module.exports=issueRouter;