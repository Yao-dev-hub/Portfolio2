import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

function NavBar() {

    const [isScroll, setIsScroll] = useState(false)
    const sideMenuRef = useRef()

    const openMenu = () => {
        sideMenuRef.current.style.transform = "translateX(-16rem)"
    }

    const closeMenu = () => {
        sideMenuRef.current.style.transform = "translateX(16rem)"
    }

    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (scrollY > 50) {
                setIsScroll(true)
            } else {
                setIsScroll(false)
            }
        })
    },[])
    
    return (
        <>
            <div className="fixed top-0 right-0 w-12/12 -z-10 -translate-y-[80%]">
                <Image src={assets.header_bg_color} alt="Header_logo" className='w-full' />
            </div>
            <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${isScroll ? "bg-white opacity-50 backdrop-blur-lg shadow-sm" : ""}`}>
                <a href="#top" className=' cursor-pointer weight-700 text-4xl '>
                    Eric <span className='weight-900 text-2xl text-red-900'>.</span>
                </a>
                <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${isScroll ? "" : "bg-white shadow-sm opacity-50"}`}>
                    <li><a className="font-Ovo" href="#top">Accueil</a></li>
                    <li><a className="font-Ovo" href="#about">À propos</a></li>
                    <li><a className="font-Ovo" href="#services">Mes services</a></li>
                    <li><a className="font-Ovo" href="#travail">Mon travail</a></li>
                    <li><a className="font-Ovo" href="#contact">Contactez-moi</a></li>
                </ul>
                <div className="flex items-center gap-4">
                    <button><Image src={assets.moon_icon} className="w-4" alt='moon icon' /></button>
                    <a className='hidden md:flex items-center font-Ovo gap-3 px-10 rounded-full  py-2.5 border border-gray-500 ml-4 ' href="#contact">Contact <Image src={assets.arrow_icon} alt="Contact" className='w-3' /></a>
                    <button className="block md:hidden ml-3" onClick={openMenu}>
                        <Image src={assets.menu_black} alt='menu icon' className='w-4' />
                    </button>
                </div>

                {/* Mobile menu view */}
                <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed top-0 -right-64 bottom-0 z-50 w-64 h-screen bg-rose-200 transition duration-500'>
                    <div className='absolute right-6 top-6 rounded-full border px-2 py-2 border-gray-800' onClick={closeMenu}>
                        <Image src={assets.close_black} alt='close icon' className='w-5 cursor-pointer' />
                    </div>
                    <li><a className="font-Ovo" onClick={closeMenu} href="#top">Accueil</a></li>
                    <li><a className="font-Ovo" onClick={closeMenu} href="#about">À propos</a></li>
                    <li><a className="font-Ovo" onClick={closeMenu} href="#services">Mes services</a></li>
                    <li><a className="font-Ovo" onClick={closeMenu} href="#travail">Mon travail</a></li>
                    <li><a className="font-Ovo" onClick={closeMenu} href="#contact">Contactez-moi</a></li>
                </ul>
            </nav>
        </>
    )
}

export default NavBar