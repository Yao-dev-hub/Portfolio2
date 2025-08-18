import { assets } from '@/assets/assets'
import Image from 'next/image'
import assert from 'node:assert'
import React, { useState } from 'react'

function Contact() {
    const [result, setResult] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        setResult("Envoie en cours ...");
        const formData = new FormData(event.target);

        try {
            formData.append("access_key", "11302a7f-4c7d-4c40-87cc-08d3b1e3346b");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        setIsLoading(false);
        if (data.success) {
            setResult("Message envoyé avec succès !");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
        } catch (error) {
            console.error("Error:", error);
            setIsLoading(false);
            setResult("Une erreur s'est produite lors de l'envoi du message. Veuillez réessayer plus tard.");
        }finally {
            setTimeout(() => {
                setResult("");
                setIsLoading(false);
            }, 8000);
        }
    };

    return (
        <div id='contact' onSubmit={onSubmit} className='w-full px-[12%] py-10  '>
            <h2 className='text-center mb-2 font-Ovo text-lg'>Contactez-moi </h2>
            <h2 className='text-center text-5xl font-Ovo'>Veillez remplir le formulaire ci-dessous</h2>
            <p className='text-center font-Ovo my-5'>Je suis à votre écoute pour toute demande d'information ou de collaboration.</p>
            <form className='max-w-2xl mx-auto'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 mb-8'>
                    <input type="text" placeholder='Entrez votre nom' name='nom' required className='flex-1 outline-none p-3 border-[0.5px] border-gray-400 rounded-md bg-white ' />
                    <input type="email" placeholder='Entrez votre email' name='email' required className='flex-1 outline-none  p-3 border-[0.5px] border-gray-400 rounded-md bg-white ' />
                </div>
                <textarea required placeholder='Entrez votre message' name='message' cols='16' className='w-full outline-none p-3 mb-6 border-[0.5px] border-gray-400 rounded-md bg-white ' ></textarea>
                <button type="submit" className='px-8 py-3 text-white rounded-full  w-max flex items-center justify-between gap-2 bg-black/80 mx-auto hover:bg-black duration-500 '>Envoyer  <Image src={assets.right_arrow_white} alt="Flèche droite" className='w-4' /> </button>
                {isLoading ? (
                    <p className='mb-4'>{result}</p>
                ):(
                    <p className='mb-4'>{result}</p>
                )}
            </form>
        </div>
    )
}

export default Contact