import { ChevronLeft } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'

const ProfilePage = () => {
  const navigate = useNavigate()
  const {authUser} = useAuthStore()
  return (
    <div>
      <nav className='w-full flex justify-between px-4 items-center bg-zinc-900 h-[50px]'>
        <div className='h-full flex gap-4 items-center'>
          <ChevronLeft onClick={() => { navigate("/chat") }} className='h-[40px] w-[40px]' />
          <div className='font-bold'>Profile</div>
        </div>
        <div>end</div>
      </nav>
      <div className='w-full space-y-3 p-3'>
        {/* profile img, edit section */}
        <div className='flex flex-col'>
          <div className='w-[200px] h-[200px] mx-auto bg-zinc-500 rounded-full flex justify-center items-center text-7xl font-bold text-black'>S</div>
          <div className='m-auto my-5 border-2 border-green-900 px-5 rounded-full py-1 hover:bg-green-800'>Edit</div>
        </div>

        <div>
          <div>Name</div>
          <div className='border-zinc-500 text-zinc-300 flex items-center justify-between  border-2 h-[30px] rounded-sm py-5 px-3'>
            <div spellCheck="false" className='cursor-default flex-1 outline-none'>{authUser.fullName}</div>
            <div className='hover:text-green-700'>Edit</div>
          </div>
        </div>
        <div>
          <div>Phone/ Email</div>
          <div className='border-zinc-500 text-zinc-300 flex items-center gap-3 justify-between border-2 h-[30px] rounded-sm py-5 px-3'>
            <div spellCheck="false" className='md:w-auto h-auto cursor-default flex-1 outline-none overflow-auto'>{authUser.email}</div>
            <div className='flex-0 hover:text-green-700'>Edit</div>
          </div>
        </div>
        <div>
          <div>About</div>
          <div className='border-zinc-500 text-zinc-300 flex items-center justify-between  border-2 h-[30px] rounded-sm py-5 px-3'>
            <div spellCheck="false" className='cursor-default flex-1 outline-none'>Hey, I am using Chatty app</div>
            <div className='hover:text-green-700'>Edit</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage