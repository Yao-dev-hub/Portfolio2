import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

function Footer() {
    return (
        <div>
            <div className='text-center'>
                Eric <span className='weight-900  text-2xl text-red-900'>.</span>
                <div className='w-max  flex items-center mx-auto gap-2 rounded-full px-4 py-2 bg-gray-100'>
                    <Image src={assets.mail_icon} alt="mail icon" className='w-6' />parfaitericyao123@gmail.com
                </div>
            </div>

            <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6'>
                <p>&copyright Yao Parfait Eric . Tous droits reservés .</p>
                <ul className='flex items-center gap-10 justify-center sm:mt-0'>
                    <li><a href="#" target='_blank'>GitHub</a></li>
                    <li><a href="#" target='_blank'>Linkeldin</a></li>
                    <li><a href="#" target='_blank'>Facebook</a></li>
                </ul>
            </div>
        </div>
    )
}

export default Footer