import React from 'react'
import { SpotlightNew } from '@/components/ui/spotlight-new'
import { Button } from '@/components/ui/button'
import ProfilePhoto from '@/components/ProfilePhoto'
import { IconBrandWhatsapp } from '@tabler/icons-react'
import TypeWriter from './TypeWriter'

const Hero = () => {
    return (
        <div className='h-screen relative width-full'>
            <SpotlightNew />

            <div className="h-screen w-full dark:bg-black-100 bg-white  dark:bg-dot-white/[0.1] bg-dot-black/[0.2] relative flex items-center justify-center">
                {/* Radial gradient for the container to give a faded look */}
                <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
                <div className="w-full text-4xl sm:text-7xl font-bold relative z-20 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 py-8">
                    <div className='h-screen w-full flex items-between justify-center'>
                        <div className="flex items-center justify-center sm:justify-between flex-col sm:flex-row w-full max-w-7xl">
                            <div
                                className='sm:hidden w-[200px] h-[200px] relative rounded-full overflow-hidden border-4 border-blue-400/30 transition-all duration-300 hover:border-blue-400/80 hover:shadow-lg hover:shadow-blue-500/20 group cursor-pointer'
                            >
                                <ProfilePhoto priority />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <div className='text-white w-full sm:w-[50%] px-4 sm:px-4'>
                                <div className='flex h-[60px]'></div>
                                <h1 className='text-4xl sm:text-6xl font-bold mb-4 text-center sm:text-left'>
                                    Hi, It&apos;s{" "}
                                    <span className='text-primary'>
                                        Hasinthaka
                                    </span>
                                </h1>
                                <TypeWriter />
                                <p className="text-gray-300 max-w-xl text-base font-light text-center sm:text-left">
                                    Software Engineering undergraduate at University of Kelaniya, passionate about tech and innovation.
                                </p>

                                <div className="flex gap-4 mt-12 justify-center sm:justify-start">
                                    <Button asChild>
                                        <a href="/CV-Hasinthaka.pdf" target="_blank" rel="noopener">Download CV</a>
                                    </Button>
                                    <Button asChild variant={'outline'}>
                                        <a href="https://wa.me/94763215389" target="_blank" rel="noopener noreferrer">
                                            <IconBrandWhatsapp />
                                            Contact
                                        </a>
                                    </Button>
                                </div>
                            </div>
                            <div className='text-white w-[50%] h-[80px]'>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
