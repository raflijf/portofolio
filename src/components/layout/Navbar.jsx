import { useState } from "react";

import { Button } from "@heroui/react";

import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

import Logo from "../ui/Logo";


export default function Navbar() {
    const [right, setRight] = useState(() => localStorage.getItem('navAlign') == 'true' || false )
    const handleNavAlign = (right) => {
        localStorage.setItem('navAlign', right)
        setRight(right)
    }
  
    return ( 
         <header className="fixed  w-full top-3 px-5 z-50 flex justify-center ">
            <div className={`w-full max-w-7xl  flex items-center gap-2  ${right && 'justify-end'}`}>
                {right && <Button size="sm" variant="outline" className="max-lg:hidden" onClick={() => handleNavAlign(false)}><ArrowLeftIcon/></Button>  }
                <div className=" bg-transparent backdrop-blur-xs border hover:border-primary-400 duration-500  rounded-full w-full max-w-xl">
                    <div className={`flex items-center justify-between ${right ? 'pl-10 flex-row-reverse' : 'pr-10'}`}>
                        <Logo className="size-15"/>
                        <ul className="list-none flex  w-7/10 sm:w-1/2 justify-between "> 
                            <li><a href="#" className="font-semibold text-md md:text-lg  hover:text-primary-400 duration-200 " >Home</a></li>
                            <li><a href="#about" className="font-semibold text-md md:text-lg  hover:text-primary-400 duration-200">About</a></li>
                            <li><a href="#project" className="font-semibold text-md md:text-lg  hover:text-primary-400 duration-200">Project</a></li>
                        </ul>
                    </div>
                </div>
                {!right && <Button size="sm" className="max-lg:hidden" onClick={() => handleNavAlign(true)} variant="outline"><ArrowRightIcon/></Button>  }
            </div>
        </header>
    )
}














