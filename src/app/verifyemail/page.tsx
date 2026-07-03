"use client"
import React,{useState,useEffect} from 'react'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import Link from 'next/link';


export default function VerifyEmailPage(){
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState("");

    const verifyUserEmail = async () => {
        try {
            const response = await axios.post('/api/user/verifyEmail', { token });
            console.log(response.data);
            setVerified(true);
            toast.success("Email verified successfully");
        } catch (error: any) {
            console.error(error.response?.data?.message || error.message);
            setError(error.response?.data?.message || error.message);
            toast.error(error.response?.data?.message || error.message);
        }}

        useEffect(() => {
            const urlToken = window.location.search.split('=')[1];
            setToken(urlToken || "");
        },[]);

        useEffect(() => {
            if(token.length > 0){
                verifyUserEmail();
            }
        }, [token]);
        return(
            <>
            <div className="p-4 flex flex-col flex-wrap min-h-screen justify-center items-center ">
                <h1 > This is a Verify Email section</h1>
                <h2 className = "text-red-500">{token ? `Token: ${token}` : `No token found`}</h2>
                <hr></hr>
                {verified && <h2 className='bg-green-100 text-blue-500'>Email verified successfully! You can now <Link href="/login">login</Link>.</h2>}
            </div>
             <div className="p-4 flex flex-col flex-wrap min-h-screen justify-center items-center ">
                <h1 className="text-red-500">OOps we ran into a problem {error}</h1>
               
            </div>
            
            </>
        )
}