const express=require("express");
const dotenv=require("dotenv");
const mongoose=require("mongoose");
const cors=require("cors");
const http=require("http");
const {Server}=require("socket.io");

const yargs=require("yargs");
const {hideBin}=require("yargs/helpers");

const {initRepo}=require("./controllers/init.js");
const {addRepo}=require("./controllers/add.js");
const {commitRepo}=require("./controllers/commit.js");
const {pushRepo}=require("./controllers/push.js");
const {pullRepo}=require("./controllers/pull.js");
const {revertRepo}=require("./controllers/revert.js");

dotenv.config();
console.log("MongoDB URL:", !!process.env.MONGODB_URL);
console.log("JWT Secret:", !!process.env.JWT_SECRET_KEY);

const mainRouter=require("./routes/main.router.js");

const argv = yargs(hideBin(process.argv))
    .command("start","Start a new server",{},startServer)
    .command("init","Initialize a new repository",{},initRepo)
    .command("add <file>","Add a file to the repository",(yargs)=>{
        yargs.positional("file",{
            describe:"File to add to the staging area",
            type:"string",
        })
    },(argv)=>{
        addRepo(argv.file);
    })
    .command("commit <message>","Commit the staged files",(yargs)=>{
        yargs.positional("message",{
            describe:"Commit message",
            type:"string",
        })
    },(argv)=>{
        commitRepo(argv.message);
    })
    .command("push","Push commits to s3",{},pushRepo)
    .command("pull","Pull commits from s3",{},pullRepo)
    .command("revert <commitID>","Revert to a specific commit",(yargs)=>{
        yargs.positional("commitID",{
            describe:"CommitID to revert to",
            type:"string",
        })
    },(argv)=>{
        revertRepo(argv.commitID);
    })
    .demandCommand(1,"You Need Atleast One Command").help().argv;


function startServer() {

    const app=express();
    const httpServer=http.createServer(app);
    const io=new Server(httpServer,{
        cors:{
            origin:"*",
            methods:["GET","POST"],
        },
    });
    let port=process.env.PORT;

    app.use(express.json());
    app.use(cors({origin:"*"}));

    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("Database Connected");
    })
    .catch((err)=>{
        console.log("Unable to connect to the database",err);
    });

    app.use("/",mainRouter);

    io.on("connection",(socket)=>{
        socket.on("joinRoom",(userID)=>{
            console.log("====");
            console.log(userID);
            console.log("====");
            socket.join(userID);
        });
    });

    mongoose.connection.once("open",async()=>{
        console.log("CRUD Operations");
    });

    httpServer.listen(port,()=>{
        console.log("Server is listening on port : ",port);
    });
}