const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const {MongoClient}=require("mongodb");
var ObjectId=require("mongodb").ObjectId;

const url=process.env.MONGODB_URL;

let client;
async function connectClient(){
    if(!client)
    {
        client=new MongoClient(url);
    }
    await client.connect();
};

const signup=async(req,res)=>{
    let {email,username,password}=req.body;
    try {
        await connectClient();
        const db=client.db("MyGIT");
        const usersCollection=db.collection("users");
        const user=await usersCollection.findOne({username});
        if(user) {
            return res.status(400).json({message:"User Already Exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser={
            username,
            email,
            password:hashedPassword,
            repositories:[],
            followedUsers:[],
            starRepos:[],
        };
        const result=await usersCollection.insertOne(newUser);
        console.log(process.env.JWT_SECRET_KEY);
        const token=jwt.sign({id:result.insertedId},process.env.JWT_SECRET_KEY,{expiresIn:"1h"});
        res.json({token});
    } catch(err) {
        console.error("Error Signing Up : ",err.message);
        res.status(500).send("Server Error");
    }
};

const login=async(req,res)=>{
    const {email,password}=req.body;
    try {
        await connectClient();
        const db=client.db("MyGIT");
        const usersCollection=db.collection("users");
        const user=await usersCollection.findOne({email});
        if(!user) {
            return res.status(400).json({message:"Invalid Credentials"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch) {
            return res.status(400).json({message:"Invalid Credentials"});
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:"1h"});
        res.json({token,userId:user._id});
    } catch (err) {
        console.error("Error Logging In : ",err.message);
        res.status(500).send("Server Error");
    }
};

const getAllUsers=async(req,res)=>{
    try {
        await connectClient();
        const db=client.db("MyGIT");
        const usersCollection=db.collection("users");
        const allUsers=await usersCollection.find({}).toArray();
        res.json(allUsers);
    } catch (err) {
        console.error("Error During Fetching : ",err.message);
        res.status(500).send("Server Error");
    }
};

const getUserProfile=async(req,res)=>{
    let id=req.params.id;
    try {
        await connectClient();
        const db=client.db("MyGIT");
        const usersCollection=db.collection("users");
        const user=await usersCollection.findOne({
            _id:new ObjectId(id)
        });
        if(!user) {
            return res.status(404).json({message:"User Not Found"});
        }
        res.send(user);
    } catch (err) {
        console.error("Error During Fetching : ",err.message);
        res.status(500).send("Server Error");
    }
};

const updateUserProfile=async(req,res)=>{
    let id=req.params.id;
    let {email,password}=req.body;
    try {
        await connectClient();
        const db=client.db("MyGIT");
        const usersCollection=db.collection("users");
        let updateFieds={email};
        if(password) {
            const hashedPassword=await bcrypt.hash(password,10);
            updateFieds.password=hashedPassword;
        }
        const result=await usersCollection.findOneAndUpdate({_id:new ObjectId(id)},{$set:updateFieds},{returnDocument:"after"});
        if(!result) {
            return res.status(404).json({message:"User Not Found"});
        }
        res.send(result);
    } catch (err) {
        console.error("Error During Updation : ",err.message);
        res.status(500).send("Server Error");
    }
};

const deleteUserProfile=async(req,res)=>{
    let id=req.params.id;
    try {
        await connectClient();
        const db=client.db("MyGIT");
        const usersCollection=db.collection("users");
        const result=await usersCollection.deleteOne({_id:new ObjectId(id)});
        if(result.deleteCount==0) {
            return res.status(404).json({message:"User Not Found"});
        }
        res.json({message:"User Profile Deleted"});
    } catch (err) {
        console.error("Error During Deletion : ",err.message);
        res.status(500).send("Server Error");
    }
};

module.exports={getAllUsers,
    signup,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile
};