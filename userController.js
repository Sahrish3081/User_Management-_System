const User = require("../models/User");

// load registration page
exports.loadRegister = (req,res)=>{
    res.render("user/registration");
};

// insert user
exports.insertUser = async (req,res)=>{
    try {

        const user = new User({
            name:req.body.name,
            email:req.body.email,
            mobile:req.body.mobile,
            image:req.file.filename,
            password:req.body.password,
            is_admin:0
        });

        const userData = await user.save();

        if(userData){
            res.render("user/registration",{message:"Your registration has been successful!"});
        }else{
            res.render("user/registration",{message:"Your registration has not been successful!"});
        }

    } catch(error){
        res.status(400).send(error);
    }
};