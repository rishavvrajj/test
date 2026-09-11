import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import SearchBar from './SearchBar'
import { Bell, Home, ShoppingCart } from 'lucide-react'

export default function NavBar() {
  return (
    <div className='flex items-center justify-between border-b border-gray-200'>

      {/* Left */}
      <Link href={'/'} className='flex items-center gap-2' >
        <Image src={'/favicon.png'} alt="Spotify" width={16} height={16} className='w-6 h-6 md:w-9 md:h-9' />
        <p className='hidden md:block text-md font-medium tracking-wider'>Spotify</p>
      </Link>

      {/* Right */}
      <div className='flex items-center justify-center gap-6'>
        <SearchBar  />
        <Link href={'/'} className=''>
          <Home className='w-4 h-4 text-gray-600'/>
        </Link>
        <Bell className='w-4 h-4 text-gray-600' />
        <ShoppingCart className='w-4 h-4 text-gray-600' />
        <Link href={'/login'} >Sign in</Link>
      </div>

    </div>
  )
}3