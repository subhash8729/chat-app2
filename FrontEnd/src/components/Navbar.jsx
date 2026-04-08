import { Cloud, LogOut, LogOutIcon, Settings, Settings2, User, User2Icon, UserCircle } from 'lucide-react'
import React, { useState } from 'react'

const Navbar = () => {
    const [visible_profile, SetVisible_profile] = useState(false);
    const [visible_settings, SetVisible_settings] = useState(false);
    return (
        <div className='w-full px-3 md:px-9 h-[40px] flex justify-between bg-zinc-600'>
            <logo-div className="w-auto flex gap-2 md:gap-4">
                <div className='h-full aspect-square flex items-center'>
                    <img className='h-[90%] w-full  block' src="/images/logo.svg" alt="logo img" />
                </div>
                <div className='h-full flex items-center font-mozila font-extrabold md:text-2xl'>Chatty</div>
            </logo-div>
            <menu-section-div className="w-auto flex gap-3 md:gap-8">
                <div className='relative'>
                    <Settings onClick={()=>{SetVisible_settings(!visible_settings); SetVisible_profile(false)}} className='h-full' />
                    <div className={`${visible_settings? "h-[160px] p-3" :"h-[0px]"} absolute transition-all right-0 mt-2 w-[160px] overflow-hidden bg-zinc-900 rounded-xl shadow-lg z-50`}>
                        <div className='flex  gap-2 items-center h-[20px]'> <User className='h-8/9' /> Profile</div>
                        <div className='flex my-2 gap-2 items-center h-[20px]'> <Cloud className='h-8/9'/> Cloud data</div>
                        <div className='flex my-2 gap-2 items-center h-[20px]'> <Settings2 className='h-8/9'/> More Settings</div>
                        <div className='flex my-2 gap-2 items-center h-[20px]'> <LogOutIcon className='h-8/9'/> Logout</div>
                    </div>
                </div>


                <div className='relative'>
                    <UserCircle onClick={() => { SetVisible_profile(!visible_profile); SetVisible_settings(false) }} className='h-full ' />


                    <div className={`${visible_profile ? "h-26" : "h-0"} transition-all duration-300 absolute right-0 mt-2 w-80 overflow-hidden bg-zinc-900 rounded-xl shadow-lg z-50`}>
                        <div className={`${visible_profile? "p-4" : ""} transition-all duration-500`}>
                            <div className="flex items-center space-x-3">
                                <img
                                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
                                    alt="{user.name}"
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold ">Subhash Dhaka</h3>
                                    <p className="text-sm text-gray-600">Bio : I am cs Student</p>
                                    <div className="flex items-center mt-1 space-x-2">
                                        <span className="inline-flex px-2 py-1 text-xs text-gray-600 font-medium rounded-full">
                                            Role :
                                        </span>
                                        <span className="text-xs text-gray-500">User</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </menu-section-div>
        </div>
    )
}

export default Navbar