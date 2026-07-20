import React from 'react'
import { Link, useResolvedPath } from 'react-router-dom'
import { ShoppingBagIcon, ShoppingCartIcon } from "lucide-react"
import ThemeSelector from './ThemeSelector';
import { useThemeStore } from '../store/useThemeStore';

const Navbar = () => {
    const {pathname} = useResolvedPath();
    const isHomePage = pathname === '/';
    const products = 8;

    const {theme, setTheme} = useThemeStore();

  return (
    <div className='sticky top-0 z-50 border-b bg-base-100 backdrop-blur-lg border-base-content/10'>
      <div className='mx-auto max-w-7xl'>
        <div className="navbar px-4 min-h-[4rem] justify-between">
            {/* LOGO */}
            <div className='flex-1 lg:flex-none'>
                <Link to="/" className='flex items-center gap-2'>
                    <div className='flex items-center gap-2'>
                        <ShoppingCartIcon className='size-9 text-primary' />
                        <span className="font-mono text-2xl font-semibold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">POSGRESTORE</span>
                    </div>
                </Link>
            </div>

            {/* RIGHT SIDE */}
            <div className='flex items-center gap-4'>
                <ThemeSelector />
                {isHomePage && (
                    <div className="indicator">
                        <div className='p-2 transition-colors rounded-full hover:bg-base-200'>
                            <ShoppingBagIcon className='size-5' />
                            <span className="badge badge-sm badge-primary indicator-item">{products}</span>
                        </div>
                    </div>
                )}
            </div>

        </div>
      </div>
    </div>
  )
}

export default Navbar
