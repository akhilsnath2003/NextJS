import {connect} from "@/dbConfig/dbConfig"
import User from "@/models/userModel.js"
import { NextResponse , NextRequest } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";

connect()

export async function POST(req : NextRequest){
    try{
        const reqBody = await req.json()
        const {username,password} = reqBody
        console.log(reqBody)

        // check if user exists
        const user = await User.findOne({username})
        if(!user){
            // return NextResponse.json({error: "User does not exist"}, {status: 400})
            return NextResponse.json({error : "Invalid credentials"},{status : 400})
        }
        const validPassword = await bcrypt.compare(password,user.password)
        if(!validPassword){
            return NextResponse.json({error : 'Invalid password'},{status  : 400})
        }

        //  now since we know username and password are valid

        const tokenData = {
            id : user._id,
            username : user.username,
            email : user.email
        }

        const token = await jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiresIn : "1d"})
        const response = NextResponse.json({message : "Login successful",token : token , success : true})
        response.cookies.set("token",token,{httpOnly : true })
        return response
    }catch(error : any){
        return NextResponse.json({error: error.message}, {status: 500})
    }
}