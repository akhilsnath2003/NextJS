'use client';
import Link from "next/link";
import React ,{useEffect }from "react";
import { useRouter} from "next/navigation";
import axios  from "axios";
import toast, { Toaster } from 'react-hot-toast';

export default function signup(){
    const [user,setUser] = React.useState({
        email : '',
        password : '',
        username : ''
    })
    const router = useRouter()
    const [loading , setloading] = React.useState(false)
    const onSignup = async ()=>{
        try{
            setloading(true)
            const res = await axios.post('/api/user/signup',user)
            console.log("SignUp successful ",res.data)
            router.push("/login")
            toast.success("SignUp successful")
        }catch(error : any){
            console.log("SignUp failed ",error.message)
            toast.error(error.message)

        }finally{
            setloading(false)
        }

    }
    const [buttonDisabled,setButtonDisabled] = React.useState(false)
    useEffect(()=>{
        if(user.email.length>0 && user.password.length>0 && user.username.length>0){
            setButtonDisabled(false)
        }else{
            setButtonDisabled(true)
        }

    },[user])

    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
           <h1>{loading? "Processing.." : "Signup"}</h1>
           <hr></hr>
           <label htmlFor="email">Email</label>
           <input id="email" type="email" value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})} placeholder="email" className="p-1 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600"></input>
           <label htmlFor="username">Username</label>
           <input id="username" type="text" value={user.username} onChange={(e)=>setUser({...user,username: e.target.value})} placeholder="username" className="p-1 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600"></input>
           <label htmlFor="password">Password</label>
           <input id="password" type="password" value={user.password} onChange={(e)=>setUser({...user,password: e.target.value})} placeholder="password" className="p-1 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600"></input>
           <button className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none hover:bg-white hover:text-black hover:border-gray-800" onClick={onSignup}>{buttonDisabled?"Fill To SignUp":"SignUp"}</button>
           <p>already a user? <a href="/login" className="text-red-300">Login Here</a></p>
           <Toaster />
        </div>
    )
}