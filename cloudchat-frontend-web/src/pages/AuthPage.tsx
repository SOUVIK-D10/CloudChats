import React from 'react'
import Panel from '../components/AuthPanel'

const LoginPage: React.FC = () => {
  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-cover bg-center relative'
        style={{backgroundImage: `url('./loginpage.png')`}}
        >
        <div className='relative z-10 p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl'>
            <h2 className='text-white text-xl font-bold mb-6 text-center tracking-wide [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]'>CloudChat</h2>
            <Panel/>
        </div>
    </div>
  )
}

export default LoginPage