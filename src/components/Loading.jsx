import React from 'react'

const Loading = () => {
  return (
    <div className='flex justify-center item-center h-full mt-[6vw]'>
      <div className='animate-spin border-4 border-t-transparent w-6 h-6 scale-[2] rounded-full border-red-300 '></div>
      
    </div>
  )
}

export default Loading
