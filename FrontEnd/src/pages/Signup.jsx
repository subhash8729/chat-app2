import React, { useState } from 'react'
import axios from "axios"
import { ArrowLeftIcon } from '@heroicons/react/24/solid';
import { isValidEmail } from '../Functions/function';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/useAuthStore.js';


const Signup = () => {
    const [inputValidation, setInputValidation] = useState(false);
    const { signup } = useAuthStore();
    const [continue_btn_click, setContinue_btn_click] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        fullName: "",
        username: "",
        password: ""
    });
    const validateForm = () => {
             if (!formData.email.trim())    { toast.error("Email is required");    return true }
        else if (!formData.username.trim()) { toast.error("Username is required"); return true }
        else if (!formData.password.trim()) { toast.error("Password is required"); return true }
    }

    const form_handle = async (e) => {
        e.preventDefault()
        if (validateForm()) { setValidationComplete(true); return }
        if(!isValidEmail(e.target.email.value)){ toast.error("Invalid Email adress"); return}
        console.log(formData);
        signup(formData);

    }
    const handle_input_change = (e) =>{
        if(isValidEmail(e.target.value)) setInputValidation(true)
        else setInputValidation(false)
    }

    const button_handle = (e) => {
        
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

                <div className='w-full h-auto'>
                    <div className='font-mozila mt-7 text-center font-bold text-2xl'>
                        Sign Up with Chatty
                    </div>
                    <form onChange={button_handle} onSubmit={form_handle}>

                        <div className='w-[350px] mt-7'>

                            <div>
                                <div className='w-[300px] text-sm block mx-auto'>
                                    Enter your Email
                                </div>
                                <div>
                                    <input
                                        name='email'
                                        className={`outline-2 ${inputValidation? "focus:outline-green-600" :"focus:outline-red-600"}  rounded-sm p-1 my-2 w-[300px] block mx-auto`}
                                        type="text"
                                        value={formData.email}
                                        onChange={(event) => { setFormData({ ...formData, email: event.target.value }); handle_input_change(event); }}
                                        placeholder='example@ex.com' />
                                </div>
                                <div className='w-[350px]'>
                                    <div className='w-[300px] mt-3 text-sm block mx-auto'>
                                        Enter your Fullname
                                    </div>
                                    <div>
                                        <input
                                            onChange={(event) => { setFormData({ ...formData, fullName: event.target.value }) }}
                                            name='fullName'
                                            className='outline-2 focus:outline-yellow-600 pl-2 rounded-sm p-1 my-2 w-[300px] block mx-auto'
                                            type="text"
                                            value={formData.fullName}
                                            placeholder='john abcd' />
                                    </div>
                                    <div>
                                        <div className='w-[300px] mt-3 text-sm block mx-auto'>
                                            Create your username
                                        </div>
                                        <div>
                                            <input
                                                onChange={(event) => { setFormData({ ...formData, username: event.target.value }) }}
                                                name='username'
                                                value={formData.username}
                                                className='outline-2 focus:outline-yellow-600 pl-2 rounded-sm p-1 my-2 w-[300px] block mx-auto'
                                                type="text"
                                                placeholder='john123' />
                                        </div>
                                        <div className='w-[300px] mt-3 block text-sm mx-auto'>
                                            Create your password
                                        </div>
                                        <div>
                                            <input
                                                name='password'
                                                value={formData.password}
                                                onChange={(event) => { setFormData({ ...formData, password: event.target.value }) }}
                                                className='outline-2 focus:outline-yellow-600 rounded-sm p-1 pl-2 my-2 w-[300px] block mx-auto'
                                                type="password"
                                                placeholder=' • • • • • • • • • •' />
                                        </div>

                                        <Link to='/login' className='w-[300px] mt-4 text-blue-500 block mx-auto'>
                                            Already have an account?
                                        </Link>
                                        <button className='block w-[100px] text-sm py-3 px-3 text-center my-6 rounded-lg m-auto bg-black text-white'>
                                            Sign Up
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>



                    </form>
                </div>

            </div>
        </div>
    )
}

export default Signup