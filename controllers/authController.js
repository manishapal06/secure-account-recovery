const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const crypto=require("crypto");
const User=required("../models/User");
const sendEmail=required("../utils/sendEmail");
//REGISTER
exports.register=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const hashed=await bcrypt.hash(password,10);
        const user=await User.create({email,password:hashed});
        res.statuus(201).json({success:true,
            user});
        }catch(err){
            res.status(400).json({error:err.message
            });
        }
    
    };
    //LOGIN
    exports.login=async(req,res)=>{
        try{
            const {email,password}=req.body;
            const user=await User.findOne({email});
            if(!user) return res.status(400).json({error:"Invalid credentials"});
            const match=await bcrypt.compare(password,user.password);
            if(!match) return res.status(400).json({error:"Invalid credentials"});
            const token=jwt.sign({id:user._id},'8c7c6da91b8f8293567f9ae7be74d2548e9dbd563da8de9121d2561d7ac3b0548d2148eefa9f85542d64bb910b32c8249ce0d5e8673210ca8068054a19317d98'{
                expiresIn:'1h',
            });
            res.json({success:true,token});
        }catch(err){
            res.status(500).json({error:err.message});
        }
    };

