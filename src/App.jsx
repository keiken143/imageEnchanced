import React from 'react'
import Home from './components/Home'
const App = () => {
  return (
    <div className='flex flex-col items-center justify-center bg-blue-100 min-h-screen px-4 py-4'>
      <div className='text-center mb-2'>
        <h1 className='text-5xl font-bold text-gray-100 mb-3'>
          AI Image Enchancer{""}
        </h1>
        <p className='text-lg text-stone-500'>Upload you image and Enchance by AI in seconds !! </p>
      </div>
      <Home/>
      <div className='text-sm text-grey-500 my-6'>
        Powered By @THE-KUKU-AGENCY-AI
      </div>
    </div>
  )
}

export default App
