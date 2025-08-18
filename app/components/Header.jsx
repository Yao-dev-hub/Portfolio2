import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

function Header() {
    return (
        <div className='w-11/12 max-w-3xl mx-auto  h-screen flex flex-col justify-center items-center gap-4 text-center '>
            <div>
                <Image src={assets.me} alt="Profile Image" className='w-32 h-32  border border-gray-400 rounded-full' />
            </div>
            <h3 className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo' >Bonjour , je suis Yao Parfait Eric <Image src={assets.hand_icon} alt="Hand Icon" className='w-6' /></h3>
            <h2 className='text-2xl text-center sm:text-6xl lg:text-[66px] font-Ovo'>
                Développeur Full Stack vivant en côte d'ivoire.
            </h2>
            <p className='max-w-2xl mx-auto font-Ovo'>Je suis passionné par le développement web et j'aime créer des applications performantes et évolutives.</p>
            <div className='flex flex-column sm:flex-row items-center gap-4 mt-4'>
                <a href="#contact" className='px-10 py-3 border-white rounded-full bg-black text-white flex items-center gap-2'>Contactez-moi <Image src={assets.right_arrow_white} alt="Right Arrow" className='w-4' /></a>
                <a href="/CV-eric.pdf" download className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2' >Voir mon CV <Image src={assets.download_icon} alt="Download Icon" className='w-4' /></a>
            </div>
        </div>
    )
}

export default Header