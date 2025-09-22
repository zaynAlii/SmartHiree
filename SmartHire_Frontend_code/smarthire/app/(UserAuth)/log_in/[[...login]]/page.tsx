"use client"
import React, { useState , useEffect } from "react";
import { useRouter } from "next/navigation"; 
import InputFiled from "@/app/(UserAuth)/log_in/_component/input";
import Cookies from 'js-cookie';
import { useAppDispatch } from "@/app/store/hooks";
import { setNameAndId } from "@/app/store/slices/slice";

type UserCredentials={
  username:string,
  password:string
}

type UserError=Partial<Omit<UserCredentials,"">>


const LoginPage = () => {
  const dispatch=useAppDispatch()
  const [formData, setFormData] = useState<{username:string,password:string}>({ username: "", password: "" });
  const [error,setError]=useState<UserError>()
  const [token , setToken]=useState<string>("")
  const [username,setusername]=useState<string>("")
  const router = useRouter();

  const handleChange = (e:any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  let NewError:UserError={}
   
  const handleSubmit =async (e:any) => {
    e.preventDefault();
    
    if (!formData.username) NewError.username = "Username is required";
    if (!formData.password) NewError.password = "XXXXXXXX is required";
    setError(NewError)
    
    if (Object.keys(NewError).length==0){
      // setReloading(True)
      try{
        const form_Data=new URLSearchParams()
        form_Data.append('username',formData.username)
        form_Data.append('password',formData.password)
        console.log(form_Data)
        const response=await fetch("http://localhost:8002/api/v1/user/login/access_token",
            {
              method: "POST",
              headers: {
                // "Content-Type": "application/json",
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: form_Data,
            }
          );
          if (!response.ok) {
          const result:{detail:string} = await response.json() as {detail:string};
          console.log(result.detail)
              throw new Error("Request Failed");
          }
          else {
              const result2 =await response.json()  as {id:number,username:string , token:string}
              // console.log(result2)
              setToken(result2.token)
              setusername(result2.username)
              dispatch(setNameAndId({id:result2.id , username:result2.username}))
              
          }



        
        
        // setResponse(result);
      } catch (err: any) {
        setError(err.message);
        // console.log(errors);
      }


    }
     
    // Add your login logic here
    console.log("Form submitted", formData);
  };

  useEffect(()=>{
    if (token) {
      Cookies.set('token', token)
      Cookies.set('username', username)
      router.push('/main/Dashboard')
    }
  },[token])

  


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-600 text-white">
      <div className="bg-white text-gray-900 p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Username<span className="text-red-500">*</span>
            </label>
            {/* <InputFiled 
                name="username"
                type="text"
                id="email"
                usernameIs={formData.username}
                stateChange={handleChange}
                required={true}
                placeholder="Enter your email"
                /> */}
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your Username "
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition">
            Log In
          </button>
        </form>
        <p className="mt-4 text-sm text-center">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-500 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;


