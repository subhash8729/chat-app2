import { UserCircleIcon } from '@heroicons/react/24/solid'
import React, { use, useEffect, useRef, useState } from 'react'
import ChatContainer from '../components/ChatContainer'
import axios from 'axios'
import { useAuthStore } from '../store/useAuthStore'
import { EllipsisVertical, Loader } from 'lucide-react'
import Navbar from '../components/Navbar'
import { useChatStore } from '../store/useChatStore'
import NoChatSelected from '../components/NoChatSelected'
import { useSystemData } from '../store/useSystemData'
import { io } from 'socket.io-client'
import useSocketStore from '../store/useSocketStore'
import { useNavigate } from 'react-router-dom'


const Chat = () => {
  const { isCheckingAuth, authUser } = useAuthStore();
  const { device, currentPage, setCurrentPage } = useSystemData();
  const {makeSocket} = useSocketStore();
  const { selectedUser, subscribeToMessages, setSelectedUser, getUsers, users, isUsersLoading } = useChatStore();
  const contacts_ref = useRef(null);
  const chatContainer_ref = useRef(null);

  const navigate = useNavigate()
  useEffect(() => {
    const socket = makeSocket();
    socket.on("connect", () => {
      console.log("ye fire huyi h jai ho");
      console.log("Connected:", socket.id);
    });
    socket.on("new_message",(message)=>{
      console.log("message aaya");
      console.log("The message came from socket io is ",message);
      subscribeToMessages(message);
      //here we have to save this message to state_management

    });
    return () => socket.disconnect(); // cleanup
  }, []);
  useEffect(() => {
    getUsers();
  }, [])
  useEffect(() => {
    if (device == "pc") return;
    if (currentPage == "chat") {
      contacts_ref.current.classList.add("block")
      contacts_ref.current.classList.remove("hidden")
      chatContainer_ref.current.classList.add("hidden")
      chatContainer_ref.current.classList.remove("block")

    }
    else {
      chatContainer_ref.current.classList.add("block")
      chatContainer_ref.current.classList.remove("hidden")
      contacts_ref.current.classList.add("hidden")
      contacts_ref.current.classList.remove("block")
    }
  }, [currentPage])

  if (isCheckingAuth) {
    return (<div className='w-full h-screen flex justify-center items-center'>
      <Loader className='size-10 animate-spin' />
    </div>)
  }
  if (isUsersLoading) {
    return <div>Users are Loading</div>
  }

  return (
    <div className='w-full h-screen overflow-auto bg-white text-black font-mozila'>


      <div className='w-full h-[60px] overflow-hidden px-3'>
        {/* logo div */}
        <div className='w-full justify-between flex gap-4 items-center h-full'>
          <div className='font-bold text-lg text-zinc-700'>
            Chatty
          </div>
          {/* It is to show profile image */}
          <div className='flex gap-3 items-center h-full'>
            <div onClick={()=>{navigate("/profile")}} className='h-[40px] flex justify-center items-center text-2xl font-bold rounded-full w-[40px] bg-green-500'>
              S
            </div>
            {/* this is menu logo and UI */}
            <div className='w-[40px] h-[40px] flex items-center justify-center'>
            <EllipsisVertical className='w-3/4 h-3/4' />
            </div>
          </div>
        </div>
      </div>

      <div className='w-full h-[calc(100vh-60px)] md:grid md:grid-cols-3'>

        {/* Contacts */}
        <div ref={contacts_ref} className='col-span-1  overflow-auto h-[calc(100vh-60px)]'>
          <div className='w-full p-4  h-full px-5'>
            {/* Contacts */}
            <div className='w-full pl-2 flex items-center gap-1 h-[30px]'>
              <UserCircleIcon className='w-7 h-7 text-blue-600' />
              <div className='font-bold text-1xl'>Contacts</div>
            </div>

            {/* contacts */}
            <div className='w-full mt-3 overflow-auto'>

              {
                users.map((user) => (
                  <div className='w-full rounded bg-zinc-300 flex gap-1 p-1 mb-2 h-[60px] hover:bg-zinc-400'
                    key={user._id}
                    onClick={() => { setSelectedUser(user); setCurrentPage("chatContainer") }}
                  >
                    <div className='flex items-center h-full'>
                      <div className='h-7/8 aspect-square flex justify-center items-center rounded-full'>
                        <UserCircleIcon className='w-full h-full' />
                      </div>
                    </div>
                    <div className='pt-[10px] text-sm'>
                      {user.fullName}
                    </div>
                  </div>
                ))
              }

            </div>

          </div>
        </div>
        {/* if device is mobile show chat container on click */}
        {/* when page = chat to chat ko block container ko hidden, jb page= chatcontainer to chat ko chatcontainer ko block chat ko hidden */}


        <div ref={chatContainer_ref} className='hidden h-[calc(100vh-60px)] md:block md:col-span-2'>
          {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
        </div>
      </div>

    </div>
  )
}

export default Chat