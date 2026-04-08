import React, { useState } from 'react'
import axios from "axios"
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import { isValidEmail } from '../Functions/function';
import { axiosInstance } from '../lib/axios';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';



const Login = () => {
    const { login } = useAuthStore();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email:"",
        password:""
    })

    const submit_login = (e) => {
        e.preventDefault();
        console.log("data going to be sent is ", formData);
        login(formData)
    }

    return (
        <div className='flex justify-center font-mozila'>
            {/* -Chat Logo Div */}
            <div className='w-[350px] pt-20 h-screen'>
                <div className='flex justify-center'>
                    <div className='w-[100px] bg-white rounded-full h-[100px]'>
                        <img src="/images/logo.svg" alt="" />
                    </div>
                </div> {/* Chat Logo Div */}

                <div className='w-full h-auto overflow-hidden'>
                    <div className='font-mozila m-10 text-center font-bold text-2xl'>
                        Log In to Chatty
                    </div>
                    <form onSubmit={submit_login} onChange={(e) => { setFormData(prev=>({...prev , [e.target.name] : e.target.value})) }}>
                        <div className={`w-[350px] duration-500 transition-transform flex h-auto`}>

                            <div className='w-[350px]'>
                                <div>
                                    <div className='w-[300px] block mx-auto'>
                                        Enter your Email
                                    </div>
                                    <div>
                                        <input name='email' className='outline-2 pl-2 focus:outline-green-600 rounded-sm p-1 my-2 w-[300px] block mx-auto' type="text" placeholder='example@gmail.com' />
                                    </div>
                                    <div className='w-[300px] mt-5 block mx-auto'>
                                        Enter your password
                                    </div>
                                    <div>
                                        <input name='password' className='outline-2 pl-2 focus:outline-green-600 rounded-sm p-1 my-2 w-[300px] block mx-auto' type="password" placeholder='- - - - - - -' />
                                    </div>
                                    <div className='w-[300px] mt-5 block mx-auto cursor-pointer text-blue-500' onClick={() => navigate("/")}>
                                        Create a new account ?
                                    </div>

                                    <button className='block w-[100px] py-3 px-3 text-center my-6 rounded-lg m-auto bg-black text-white'>
                                        Log In
                                    </button>
                                </div>
                            </div>

                        </div>


                    </form>
                </div>

            </div>
        </div>
    )
}

export default Login