const createRepository=(req,res)=>{
    res.send("Repository Created");
};

const getAllRepositories=(req,res)=>{
    res.send("All Repositories Fetched");
};

const fetchRepositoryById=(req,res)=>{
    res.send("Repository Fetched");
};

const fetchRepositoryByName=(req,res)=>{
    res.send("Repository Fetched");
};

const fetchRepositoryForCurrentUser=(req,res)=>{
    res.send("Repositories For Logged In User Fetched");
};

const updateRepositoryById=(req,res)=>{
    res.send("Repository Updated");
};

const toggleVisibilityById=(req,res)=>{
    res.send("Visibility Toggled");
};

const deleteRepositoryById=(req,res)=>{
    res.send("Repository Deleted");
};

module.exports={
    createRepository,
    getAllRepositories,
    fetchRepositoryById,
    fetchRepositoryByName,
    fetchRepositoryForCurrentUser,
    updateRepositoryById,
    toggleVisibilityById,
    deleteRepositoryById
};