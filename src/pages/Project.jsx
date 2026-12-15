import { useState } from "react";

import { useOverlayState } from "@heroui/react";

import ProjectCard from "../components/layout/Card";
import ProjectDetail from "../components/layout/ProjectDetail";

import Projects from "../data/projects.json"

export default function Project() {
    const [data, setData] = useState([])
    const modalState = useOverlayState()

    const handleOpen = (data) => {
        modalState.open()
        setData(data)
    }

    return (
        <section className="scroll-m-20 max-w-5xl mx-auto max-lg:px-5" id="project">
            <div className="">
                <h1 className="text-3xl md:text-4xl font-bold mb-5">My Project</h1>
                <div className="flex justify-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 ">
                        {Projects?.map(( project, i) => (
                            <ProjectCard key={i} handleOpen={handleOpen} data={project}/>
                        ))}
                    </div>
                </div>
            </div>
            <ProjectDetail isOpen={modalState.isOpen} onOpenChange={modalState.setOpen} data={data}/>
        </section>
    )
}