'use client';
import Link from "next/link";
import React,{useEffect} from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from 'react-hot-toast';

export default function login(){
    const router = useRouter()
    const [user,setUser] = React.useState({
        password : '',
        username : ''
    })
    const [buttonDisabled,setButtonDisabled] = React.useState(false)
    const [loading,setLoading] = React.useState(false)

    const onLogin = async ()=>{
        try{
            setLoading(true)
           const response =  await axios.post('/api/user/login',user)
           console.log("Login success",response.data)
           toast.success("Login successful")
            router.push('/profile')
        }catch(error : any){
            console.log(error.message)
            toast.error(error.message)
        }finally{
            setLoading(false)
        }
        
    }
    useEffect(()=>{
        if(user.username.length > 0 && user.password.length > 0){
            setButtonDisabled(false)
        }else{
            setButtonDisabled(true)
        }
    },[user])
    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
           <h1>{loading ? "Loading..." : "Login"}</h1>
           <hr></hr>
           <label htmlFor="username">Username</label>
           <input id="username" type="text" value={user.username} onChange={(e)=>setUser({...user,username: e.target.value})} placeholder="username" className="p-1 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600"></input>
           <label htmlFor="password">Password</label>
           <input id="password" type="password" value={user.password} onChange={(e)=>setUser({...user,password: e.target.value})} placeholder="password" className="p-1 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:border-gray-600"></input>
           <button className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none hover:bg-white hover:text-black hover:border-gray-800" onClick={onLogin}>{buttonDisabled ? "Disabled" : "Login"}</button>
           <p>New user? <a href="/signup" className="text-red-300"> Register Here</a></p>
           <Toaster/>
        </div>
    )
}