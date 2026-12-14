import Background from '../components/ui/Background'

import { Button } from '@heroui/react'

import { Typewriter } from 'react-simple-typewriter'

import photo from '../assets/myPhoto.jpeg'


export default function Home() {
    return (
        <section className='relative' id="#">            
            <Background clickShock={false} dotSize={4} activeColor='#4B006E'/>
            <div className='container mx-auto flex items-center h-screen justify-center  '>
                <div className='flex flex-col gap-3'>
                    <div className='p-2 border rounded-full w-fit duration-200 hover:border-primary-base mx-auto'>
                        <img src={photo} alt="photo" className='size-35 md:size-50  rounded-full grayscale-100 hover:grayscale-0 duration-200 '/>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <p className='text-md md:text-lg font-medium text-center'>Halo semua👋👋, saya</p>
                        <h1 className='text-2xl md:text-4xl font-bold  text-center '>
                            <Typewriter 
                                cursor={true}
                                loop={0}
                                words={['M.RAFLI JULIANSYAH FARRAS', 'ELECTRICAL ENGINEERING STUDENT']}
                            />
                        </h1>
                        <p className='text-sm md:text-md font-normal text-center'>Student of <span className='text-lg md:text-xl font-medium'>Sriwijaya University </span></p>
                        <p className='text-center text-md md:text-lg font-normal px-10'>Electrical Engineering student exploring the intersection of technology, software, and innovation.</p>
                    </div>
                    <div className='flex justify-center' >
                        <Button onClick={() => location.href="#project"} className="bg-linear-to-r from-primary-base  to-secondary-base" size='lg'>Explore Project </Button>
                    </div>
                </div>
            </div>
        </section>       
    )
}