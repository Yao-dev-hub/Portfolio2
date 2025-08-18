import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

function About() {
    return (
        <div className='w-full px-[12%] py-10 scroll-mt-20' id='about'>
            <h2 className='text-center mb-2 font-Ovo text-lg'>Introduction</h2>
            <h2 className='text-center text-5xl font-Ovo'>A propos de moi</h2>
            <div className='flex w-full flex-col lg:flex-row items-center gap-20 my-20' >
                <div className='w-64 md:w-80 max-w-none rounded-3xl shadow-black'>
                    <Image src={assets.me} alt="User Image" className="w-full rounded-3xl" />
                </div>
                <div className="flex-1">
                    <p className='mb-10 max-w-2xl font-Ovo'> Je suis un développeur passionné par la création d'applications web modernes et performantes.
                        J'aime relever des défis techniques et apprendre de nouvelles compétences pour améliorer mes projets.
                        Mon objectif est de créer des expériences utilisateur fluides et intuitives.</p>

                    <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                        {infoList.map(({ icon, iconDark, title, description }, index) => {
                            return (
                                <li key={index} className='border-[0.5px]  border-gray-400  rounded-lg p-6  cursor-pointer hover:bg-pink-100 hover:-translate-y-1 duration-500 hover:shadow-black shadow-md'>
                                    <Image src={icon} alt='title' className='w-7 mt-3' />
                                    <h3 className='font-semibold my-4 text-gray-700'>{title}</h3>
                                    <p className='text-gray-600 text-sm'>{description}</p>
                                </li>

                            )
                        })}
                    </ul>
                    <h4 className='text-gray-700 my-6'>Technologies que j'utilise </h4>
                    <ul className='flex items-center sm:gap-5'>
                        {toolsData.map((tool, index) => {
                            return (
                                <li key={index} className='flex items-center justify-center w-12 bg-pink-50 sm:w-14 aspect-square rounded-lg border border-gray-400 hover:-translate-y-1 duration-500'>
                                    <Image src={tool} alt="tool" className='w-5 sm:w-7 ' />
                                </li>
                            )
                        })}
                    </ul>
                </div>

            </div>
        </div>
    )
}

export default About