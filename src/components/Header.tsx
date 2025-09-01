import React from 'react'
import Link from "next/link"
const Header = () => {
    return (
        <div className='absolute  z-10 text-white'>
            <nav className="flex items-center container justify-between mx-auto h-14">
                    <Link href= '/'>Home</Link>
                    <div className="flex gap-2">
                    <Link href='/performance'>Performance</Link>
                    <Link href='/reliability'>reliablity</Link>
                    
                </div>
            </nav>
            
            </div>
    )
}

export default Header;