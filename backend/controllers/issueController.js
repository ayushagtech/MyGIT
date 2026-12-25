const createIsuue=(req,res)=>{
    res.send("Issue Created");
};

const updateIssueById=(req,res)=>{
    res.send("Issue Updated");
};

const deleteIssueById=(req,res)=>{
    res.send("Issue Deleted");
};

const getAllIssues=(req,res)=>{
    res.send("All Issues Fetched");
};

const getIssueById=(req,res)=>{
    res.send("Issue Fetched");
};

module.exports={
    createIsuue,
    updateIssueById,
    deleteIssueById,
    getAllIssues,
    getIssueById
};