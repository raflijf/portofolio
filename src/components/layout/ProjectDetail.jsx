import { Modal, Button, Chip } from "@heroui/react"

import Logo from "../ui/Logo"

import { ArrowTopRightOnSquareIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline"


const Status = ({status}) => {
    if (status === 'Paused') return  <Chip className="text-amber-500" >Paused</Chip>
    else if (status === 'Completed') return  <Chip className="text-green-500" >Completed</Chip>
}

export default function ProjectDetail({isOpen, onOpenChange, data}) {
    return (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} >
            <Modal.Backdrop>
                <Modal.Container size="cover" className="max-w-3xl">
                    <Modal.Dialog >
                        <Modal.CloseTrigger />
                        <Modal.Header className="flex flex-row items-center ">
                            <Modal.Icon className="bg-default text-foreground">
                                <Logo />
                            </Modal.Icon>
                            <Modal.Heading className="text-2xl">{data?.title}</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <div className="text-foreground">
                                <img src={data?.img} alt="recipedia" className="w-full rounded-lg mb-3" />
                                <div className="space-x-2 flex justify-end">
                                    <Chip className="text-blue-500" >{data?.year}</Chip>
                                    <Status status={data?.status} />
                                </div>
                                <div className="space-y-5">
                                    <div>
                                        <h2 className="text-xl mb-2 font-medium">Tentang Project</h2>
                                        <p>{data?.description}</p>
                                    </div>
                                    <div>
                                        <h2 className="text-xl mb-2 font-medium">Tech Stack</h2>
                                        <ul className="space-y-1.5 list-inside list-disc" >
                                            {data?.stacks?.map((stack, i) => (
                                                <li>
                                                    <span key={i} className="font-medium">{stack.tech}</span> - <span>{stack.reason}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h2 className="text-xl mb-2 font-medium">Fitur</h2>
                                        <ul className="list-disc list-inside">
                                            {data?.features?.map((feature, i) => (
                                                <li key={i}>{feature}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="space-x-3">
                                        <Button onClick={() => data?.github ? location.href=data?.github : undefined } isDisabled={!data?.github} className="text-primary-400 border-primary-400 hover:bg-primary-400/10" variant="outline"> <ArrowTopRightOnSquareIcon/>Github</Button>
                                        <Button className="bg-primary-400" onClick={() => {data?.demo ? location.href=data?.demo : undefined }} isDisabled={!data?.demo} ><ArrowTopRightOnSquareIcon/> Demo</Button>
                                    </div>
                                    {data.messages && 
                                        <div className="flex items-center gap-2 text-orange-400">
                                            <ExclamationCircleIcon className="size-5"/><span>{data.messages}</span>
                                        </div>
                                    }
                                </div>
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button className="" slot="close" variant="ghost">Close</Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>

    )
}