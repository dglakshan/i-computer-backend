import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/userModel.js"


export async function createUserAsync(req, res) {
	const hashedPassword = bcrypt.hashSync(req.body.password, 10);

	const user = new User({
		email: req.body.email,
		firstName: req.body.firstName,
		lastName: req.body.lastName,
		password: hashedPassword,
        roll : req.body.roll
	});
	try {
		
		await user.save();
		res.json({ message: "User created successfully" });

	} catch (error) {

		res.json({ message: "Error creating user", error: error });

	}
}

    
export function userLogin(req,res){
    User.findOne({email : req.body.email})
        .then((user)=>{
            if(user == null){
                res.status(401).json({massage : "User with given email not found"})
            }else{
                const isPasswordValid = bcrypt.compareSync(req.body.password,user.password)
                if(isPasswordValid){
                    const token = jwt.sign(
                        {
                            email : user.email,
                            firstName : user.firstName,
                            lastName : user.lastName,
                            isEmailVerified : user.isEmailVerified,
                            role: user.roll
                        },"abcd"
                    )
                    console.log(token)
                    
                    res.json({masseage : "User login success"})
                }else{
                    res.status(401).json({massage : "Invalid password ,please try agein"})
                }
            } 
        }
        
        ).catch(()=>{
            res.status(500).json({massage : "Internal server error"})
        })
}

export function isAdmin(req){
	if(req.user == null){
		return false
	}
	if(req.user.role == "admin"){
		return true
	}else{
		return false
	}
}
