import {getDataFromToken} from "@/helpers/GetDataFromToken";
import { NextRequest,NextResponse } from "next/server";
import User from "@/models/userModel.js";
import { connect } from "@/dbConfig/dbConfig";

connect();

export async function GET(request: NextRequest) {
    try{
       const userID = await getDataFromToken(request);
       const user = await User.findOne({_id : userID}).select("-password -isAdmin -createdAt -updatedAt ");
       return NextResponse.json({message : "user Found", user},{status : 200});
    }catch(error : any){
        return NextResponse.json({message : error.message},{status : 500});
    }}