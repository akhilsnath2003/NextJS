import {connect} from "@/dbConfig/dbConfig"
import User from "@/models/userModel.js"
import { NextResponse , NextRequest } from "next/server"
import bcrypt from "bcryptjs"
import {sendEmail} from "@/helpers/mailer"

connect()

export async function POST(req : NextRequest) {
    try{
        const reqBody = await req.json()
        const {username,email,password} = reqBody

        console.log(reqBody)

        // check if user already exists
        const user = await User.findOne({email})
        if(user){
            return NextResponse.json({error : "User already exists"},{status : 400})
        }

        // hash password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        //  create user
        const newuser = new User({
            username,
            email,
            password : hashedPassword
        })
        const saveUser = await newuser.save()
        await sendEmail ({email, emailType: "VERIFY", userId: saveUser._id})
        return NextResponse.json({message : "User created successfully",user : saveUser , success : true},{status : 201})

    }catch(error : any){
        return NextResponse.json({error : error.message},{status : 500})
    }
}