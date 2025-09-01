import React from 'react'
import image from "public/myimage.jpg"
import Image from 'next/image'
const Hero = () => {
  return (
    <div  className='relative h-screen'>
        <div className='absolute inset-0 -z-10'>
        <Image  
        src={image}
        fill
        alt="image"
        style={{objectFit:'cover'}}
        />
        <div className='absolute inset-0 bg-gradient-to-r from-slate-900'/>
        </div>
        <div className='flex items-center justify-center pt-42'>
            <h1 className='font-bold text-6xl text-white'>My Wallpaper</h1>
        </div>
    </div>
  )
}

export default Hero