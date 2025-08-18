import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

function Services() {
    return (
        <div id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
            <h2 className='text-center mb-2 font-Ovo text-lg'>Qu'est ce que je propose ? </h2>
            <h2 className='text-center text-5xl font-Ovo'>Mes services</h2>
            <p className='max-w-2xl mx-auto text-center mt-5 mb-12'>Que vous soyez une entreprise ou un indépendant, je vous propose des services adaptés à vos besoins pour vous aider à atteindre vos objectifs.</p>
            <div className='grid grid-cols-1 sm:grid-cols-4 gap-6 my-10'>
                {serviceData.map(({ icon, title, description, link }, index) => {
                    return (
                        <div key={index} className='border border-gray-400 rounded-lg px-8 py-12  hover:shadow-lg cursor-pointer hover:-translate-x-1 duration-500 hover:bg-pink-50'>
                            <Image src={icon} alt={title} className='w-10' />
                            <h3 className='text-gray-700 my-4 text-lg'>{title}</h3>
                            <p className='text-gray-700 text-sm leading-5'>{description}</p>
                            <a href={link} className='flex items-center gap-2 text-sm mt-5'>Voir plus  <Image src={assets.right_arrow} alt='Flèche droite' className='w-4' /> </a>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Services