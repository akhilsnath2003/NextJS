"use client"
import React,{useState} from 'react'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import Link from 'next/link';

export default function profile(){
    const [data , setData] = React.useState("nothing")
    const router = useRouter()
    const onLogout = async () => {
        try{
            
           await axios.get('/api/user/logout')
            toast.success("Logout successful")
            router.push('/login')
            console.log("Logout successful")
            
        }catch(error : any){
            console.log(error.message)
            toast.error(error.message)

        }
    }
    const getUserData = async () => {
        const response = await axios.get('/api/user/me')
        console.log(response.data)
        setData(response.data.user._id)
    }
    return (
<div className="p-4 flex flex-col flex-wrap min-h-screen justify-center items-center ">
    <h1 > This is a profile section</h1>
    <hr></hr>
    <h2 className='bg-green-100 text-blue-500'>{data === 'nothing' ? "No data available" : <Link href={`/profile/${data}`}>{data}</Link>}</h2>
    <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-4" onClick={onLogout}>Logout</button>
    <button className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-4" onClick={getUserData}>GETdata</button>
    <Toaster />
</div>

    )
}