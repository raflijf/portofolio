import {Button, Card, Chip} from "@heroui/react";

export default function ProjectCard({handleOpen, data}) {
    return (
        <Card className=" max-w-sm max-sm:w-full lg:max-w-md " data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
           <div className="overflow-hidden rounded-xl">
                <img src={data?.img} alt="" className="aspect-[2/1] w-full h-50 lg:h-60 object-cover duration-200  hover:scale-105"/>
           </div>
           <div className="flex flex-col gap-4">
                <Card.Header className="gap-1">
                    <Card.Title className="pe-8 text-xl lg:text-2xl">{data?.title}</Card.Title>
                    <Card.Description className="line-clamp-2">
                        {data?.description}
                    </Card.Description>
                </Card.Header>

                <Card.Footer className="flex w-full max-md:flex-col max-md:gap-3 max-md:items-start md:items-center  md:justify-between ">
                    <div className="flex flex-wrap gap-2">
                        {data?.stacks.map(stack => (
                            <Chip>{stack.tech}</Chip>
                        ))}
                    </div>
                    <Button onPress={() => handleOpen(data)} className="w-full md:w-auto  bg-secondary-base hover:bg-secondary-600 duration-200">Selengkapnya</Button>
                </Card.Footer>
           </div>
        </Card>
    )
}