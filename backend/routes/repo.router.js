const express=require("express");
const repoController=require("../controllers/repoController.js");
const repoRouter=express.Router();

repoRouter.post("/create",repoController.createRepository);
repoRouter.get("/all",repoController.getAllRepositories);
repoRouter.get("/:id",repoController.fetchRepositoryById);
repoRouter.get("/:name",repoController.fetchRepositoryByName);
repoRouter.get("/:userID",repoController.fetchRepositoryForCurrentUser);
repoRouter.put("/update/:id",repoController.updateRepositoryById);
repoRouter.patch("/toggle/:id",repoController.toggleVisibilityById);
repoRouter.delete("/delete/:id",repoController.deleteRepositoryById);

module.exports=repoRouter;