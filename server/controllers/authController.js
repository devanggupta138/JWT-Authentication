import bcrypt from 'bcrypt'
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const signup = async(req, res) => {
    try{
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if(existingUser){
            if(existingUser.username === username){
                return res.status(409).json({
                    message: "Username already exists"
                });
            }
            else if(existingUser.email === email){
                return res.status(409).json({
                    message: "Email already exists"
                });
            }
        }
        
        
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
        });
    
        await newUser.save()
        
        return res.status(201).json({
            message: "Signup complete"
        });

    }catch(error){
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};


export const login = async (req, res) => {
    try{
        const { identifier, password } = req.body;
        if (!identifier || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { username: identifier },
                { email: identifier }
            ]
        });

        if (!existingUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if(!isMatch){
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: existingUser._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "10m"
            }
        );
        
        return res.status(201).json({
            message: "Login complete",
            token
        });

    }catch(error){
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};


export const profile = async (req, res) => {
    try {
        const id = req.user.id;

        const user = await User.findById(id).select("username email");

        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }

        return res.status(200).json(user);

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};