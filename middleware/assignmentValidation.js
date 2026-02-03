function assignmentValidation(req,res,next){
    const {title,content,category,email} = req.body;
    if(!title || !content || !category || !email){
        return res.status(400).json({message:"All fields are required"});
    }
    next();
}

export default assignmentValidation;