const fs=require("fs").promises;
const path=require("path");
const {s3,S3_BUCKET}=require("../config/aws-config");
const {PutObjectCommand}=require("@aws-sdk/client-s3");

async function pushRepo() {
    const repoPath=path.resolve(process.cwd(),".MyGIT");
    const commitsPath=path.join(repoPath,"commits");

    try {
        const commitDirs=await fs.readdir(commitsPath);
        for(const commitDir of commitDirs) {
            const commitPath=path.join(commitsPath,commitDir);
            const files=await fs.readdir(commitPath);
            for(const file of files) {
                const filePath=path.join(commitPath,file);
                const fileContent=await fs.readFile(filePath);
                const params={
                    Bucket:S3_BUCKET,
                    Key:`commits/${commitDir}/${file}`,
                    Body:fileContent
                };
                const command=new PutObjectCommand(params);
                await s3.send(command);
            }
        }
        console.log("All commits pushed to s3");
    } catch (err) {
        console.log("Error pushing to S3 : ",err);
    }
}

module.exports={pushRepo};