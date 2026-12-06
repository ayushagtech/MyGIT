const yargs=require("yargs");
const {hideBin}=require("yargs/helpers");

const {initRepo}=require("./controllers/init.js");
const {addRepo}=require("./controllers/add.js");
const {commitRepo}=require("./controllers/commit.js");

const argv = yargs(hideBin(process.argv))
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
    .demandCommand(1,"You Need Atleast One Command").help().argv;
    
