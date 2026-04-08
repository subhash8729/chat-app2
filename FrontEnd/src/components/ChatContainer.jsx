import React, { useEffect, useRef, useState } from 'react'
import { PaperAirplaneIcon, UserCircleIcon } from '@heroicons/react/24/outline'
import { useChatStore } from '../store/useChatStore'
import { useAuthStore } from '../store/useAuthStore';
import { ArrowLeftCircleIcon } from '@heroicons/react/24/solid';
import { useSystemData } from '../store/useSystemData';
// import store from '../Functions/useDataStore'

const ChatContainer = () => {
  const { selectedUser, sendMessage, getMessages, messages, isMessagesLoading } = useChatStore();
  const { currentPage, setCurrentPage, device } = useSystemData()
  const [text, setText] = useState("")
  const { authUser } = useAuthStore();
  const input_ref = useRef(null)
  // const { userData, updateMessage } = store();

  // console.log("user data is ", userData);
  // updateMessage("subhash", "Hello, how are you?", "12:00 PM"); 
  useEffect(() => {
    if(selectedUser) {
      console.log("fired");
      console.log(input_ref);
      input_ref.current.focus()
    }
    getMessages(selectedUser._id);
  }, [])

  const handle_change = (e) => {
    setText(e.target.value);
  }
  const handle_submit = (e) => {
    e.preventDefault();
    sendMessage({
      text: text,
      image: ""
    })
  }

  if (isMessagesLoading) return <div>Loading Messages</div>

  return (
    <div className='w-full h-full'>
      <div className='w-full h-full rounded-lg overflow-hidden bg-zinc-200'>
        {/* Top area */}
        <div className='w-full flex gap-2 h-[50px] px-3 items-center bg-zinc-500 text-white'>
          {
            device === "mobile" && (
              <div className='w-[40px] h-[40px]  rounded-full' >
                <ArrowLeftCircleIcon onClick={() => { setCurrentPage("chat") }} className='w-full h-full' />
              </div>
            )
          }
          <div className='w-[40px] h-[40px]  rounded-full' >
            <UserCircleIcon className='w-full h-full' />
          </div>
          <div>{selectedUser.fullName}</div>
        </div>

        {/* chat area */}
        <div className='w-full p-5 space-y-2 h-[calc(100%-100px)] bg-zinc-700 overflow-auto'>

          {
            messages.map((message) => (
              <div key={message._id} className={`chat ${message.senderId == authUser._id ? "chat-end" : "chat-start"}`}>
                <div className="chat-image avatar">
                  <div className="w-10 rounded-full">
                    <img
                      alt="Tailwind CSS chat bubble component"
                      src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
                    />
                  </div>
                </div>
                <div className="chat-bubble">{message.text}</div>
              </div>
            ))
          }

        </div>

        {/* Input area */}
        <div className='w-full flex bg-zinc-500 h-[50px]'>

          <form className='flex justify-between w-full' onSubmit={handle_submit} onChange={handle_change}>
            <input ref={input_ref} type="text" placeholder='Type a message' className='pl-3 flex items-center outline-none w-[calc(100%-50px)] h-full' />
            <button className='w-[50px] h-[50px] flex items-center justify-center'>
              <PaperAirplaneIcon className='w-6 h-6 text-zinc-600' />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ChatContainer