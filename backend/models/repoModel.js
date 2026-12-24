const mongoose=require("mongoose");

const RepoSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
    },
    description:String,
    content:[
        {
            type:String,
        },
    ],
    visibility:Boolean,
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    issues:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Issue",
        },
    ],
});

const Repository=mongoose.model("Repository",RepoSchema);
module.exports=Repository;