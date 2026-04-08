import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from "react-router-dom"
import Signup from './pages/Signup'
import Login from './pages/Login'
import Chat from './pages/Chat'
import { useAuthStore } from './store/useAuthStore.js'
import ProfilePage from './pages/ProfilePage.jsx'
import Settings from './pages/Settings.jsx'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar.jsx'
import { Loader } from 'lucide-react'
import { useSystemData } from './store/useSystemData.js'

const App = () => {
  const {device, setDevice} = useSystemData();
  const { checkAuth, authUser, isCheckingAuth } = useAuthStore();
  useEffect(() => {
    checkAuth();
  }, [])
  useEffect(() => {
    const handleResize = () => {
      if(window.innerWidth>767){
        setDevice("pc")
      }
      else{
        setDevice("mobile")
      }
    };
    handleResize()
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isCheckingAuth) {
    return (<div className='w-full h-screen flex justify-center items-center'>
      <Loader className='size-10 animate-spin' />
    </div>)
  }
  return (
    <>
      <Routes>
        <Route path='/' element={!authUser ? <Signup /> : <Navigate to="/chat" />} />
        <Route path='/login' element={!authUser ? <Login /> : <Navigate to="/chat" />} />
        <Route path='/chat' element={authUser ? <Chat /> : <Navigate to="/login" />} />
        <Route path='/profile' element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
        <Route path='/settings' element={<Settings />} />
        <Route path='/test' element={<Navbar />} />
        <Route path='*' element={<Navigate to="/login" />} />
      </Routes>
      <Toaster />
    </>
  )
}

export default App