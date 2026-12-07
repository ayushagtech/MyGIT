const fs=require("fs").promises;
const path=require("path");
const {s3,S3_BUCKET}=require("../config/aws-config");
const {ListObjectsV2Command,GetObjectCommand}=require("@aws-sdk/client-s3");

async function pullRepo() {
    const repoPath=path.resolve(process.cwd(),".MyGIT");
    const commitsPath=path.join(repoPath,"commits");

    try {
        const command=new ListObjectsV2Command({Bucket:S3_BUCKET,Prefix:"commits/",});
        const data=await s3.send(command);
        const objects=data.Contents;
        for(const object of objects) {
            const key=object.Key;
            const commitDir=path.join(commitsPath,path.dirname(key).split("/").pop());
            await fs.mkdir(commitDir,{recursive:true});
            const command=new GetObjectCommand({
                Bucket:S3_BUCKET,
                Key:key,
            });
            const response=await s3.send(command);
            const fileContent=await response.Body.transformToByteArray();
            await fs.writeFile(path.join(repoPath,key),fileContent);
        }
        console.log("All commit pulled from s3");

    } catch (err) {
        console.log("Error pulling from S3 : ",err);
    }
}

module.exports={pullRepo};