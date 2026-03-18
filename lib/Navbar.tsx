"use client"

import React from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
const Navbar = () => {

    let pathName = usePathname()


    let routings = [
        {path: "/services", name: "Services"},
        {path: "/pricing", name: "Pricing"},
        {path: "/faq", name: "Questions"},




    ]

   

    return (
    <>
        <div className='h-6 bg-zinc-700 text-white'><p className='text-right mr-2 text-[18px]'>+94703143435</p></div>

        <nav>
            <div className='max-md:hidden bg-zinc-900 flex flex-row justify-between h-[55px] items-center'>

                <Link href={"/"} className='text-white text-[21px] ml-5'>Pro Websites LK</Link>
               
                <div className='flex justify-center gap-22'>

                   {
                    routings.map((item, index) => (
                      
                    <Link key={index} className={(pathName == item.path) ? "text-[grey]": "text-white hover:text-[grey]"} href={item.path}>{item.name}</Link>
                     
                    ))
                   }

                  


                </div>


                <div>
                    <Link className='bg-amber-600 p-1 rounded-2xl text-white mr-5 text-[18px]' href={"/contact"}>Contact</Link>
                </div>
            </div>
            <div className='min-md:hidden h-[55px] bg-zinc-900 flex justify-between items-center'>
                <div className='w-[100px]'>
                    <button id='toggleM' className='h-[40px] w-[45px] relative z-40000' onClick={() => {
                        const t = document.getElementById("toggleM")
                        const n = document.getElementById("navPad")
                        n?.classList.toggle("hidden")
                        t?.classList.toggle("open")
                    }}>
                        <div className="ham-top"></div>
                        <div className="ham-mid"></div>
                        <div className="ham-bottom"></div>

                    </button>
                </div>
                <div>
                    <Link href={"/"} className='text-white text-2xl'>Pro Websites LK</Link>
                </div>
                <div>
                    <Link className='bg-amber-600 p-1 rounded-2xl text-white mr-1 text-[15px]' href={"/contact"}>Contact</Link>
                </div>

            </div>

            <div id='navPad' className='hidden absolute top-0 left-0 w-full h-screen bg-black '>

                <div className="h-[100px]"></div>
                
                <div className='relative w-full  flex flex-col items-center gap-8 '>
                    {routings.map((value, index) => (
                     
                            <Link className='text-2xl text-white' key={index} href={value.path} onClick={() => {
                                    const t = document.getElementById("toggleM")
                                    const n = document.getElementById("navPad")
                                    n?.classList.toggle("hidden")
                                    t?.classList.toggle("open")
                            }}>{value.name}</Link>
                       
                    ))}
                </div>

                <div className='absolute bottom-0 right-0'>
                    <p className='text-zinc-500 white m-3'>Pro Websites LK</p>
                </div>
            </div>
        </nav>
    </>
  )
}

export default Navbar