import { Separator, Accordion } from "@heroui/react";

export default function About() {
    const techStack = [
        "https://cdn.simpleicons.org/python",
        "https://cdn.simpleicons.org/django",
        "https://cdn.simpleicons.org/php",
        "https://cdn.simpleicons.org/laravel",
        "https://cdn.simpleicons.org/html5",
        "https://cdn.simpleicons.org/css/2d5ee4",
        "https://cdn.simpleicons.org/javascript",
        "https://cdn.simpleicons.org/tailwindcss",
        "https://cdn.simpleicons.org/react",
    ];
    
    const faqs = [
        {
            ques : "Sejak kapan belajar coding ?",
            ans : "Saya belajar coding dari SMP kelas 9 belajarnya juga otodidak melalui youtube dan internet"
        },
        {
            ques : "Apa bahasa pertama yang dipelajari ?",
            ans : "bahasa pertama yang saya pelajar ini adalah HTML diikuti dengan CSS dan javascript"
        },
        {
            ques : "Bagaimana cara menghadapi kesulitan saat coding?",
            ans : "cara saya menghadapinya yaitu berani bertanya dan meminta masukan dari programmer-programmer di internet atau media sosial"
        },
        {
            ques : "Apa kesalahan terbesar dari awal belajar sampai sekarang?",
            ans : "Kesalaha terbesar saya ialah ketika saya mulai masuk backend saya tidak belajar database terlebih dahulu, justru malah mengandalkan ORM untuk melakukan query tanapa tahu dibalik ORM itu seperti apa"
        },
        {
            ques : "Teknologi atau bidang apa yang ingin dipelajari selanjutnya?",
            ans : "karena dulu saya suka matematika jadi saya ingin belajar machine learning untuk kedepannya, saya ingin menggabungkan konsep metematika dan programming"
        },
        {
            ques : "Apakah terbuka untuk berkolaborasi dalam project?",
            ans : "sangat terbuka, karena bisa menjadi pengalaman yang berharga bagi saya olehnya sejak awal sampai sekarang saya selalu mengerjakan project sendirian"
        },
    ]


    return (
            <div className="max-w-5xl w-full max-lg:px-5 mx-auto scroll-m-20 mt-20" id="about">
                <h1 className="text-3xl md:text-4xl font-bold mb-5">About Me</h1>
                <p className="text-lg  mb-3">saya adalah mahasiswa Teknik Elektro yang memiliki ketertarikan  terhadap perkembangan teknologi, khususnya di bidang pengembangan perangkat lunak (software development). Saya memiliki minat dalam Full Stack Development, mulai dari perancangan antarmuka hingga pengembangan sisi backend. Dalam proses pengembangan, saya terbiasa menggunakan berbagai teknologi seperti JavaScript, React, Python, dan Django untuk membangun aplikasi web yang fungsional, dan responsif.</p>
                <div>
                    <Accordion hideSeparator  allowsMultipleExpanded={false} className="w-full grid grid-cols-1 lg:grid-cols-2 gap-2">
                        {faqs.map((faq, i) => (
                            <Accordion.Item key={i}>
                                <Accordion.Heading>
                                    <Accordion.Trigger>
                                        {faq.ques}
                                        <Accordion.Indicator />
                                    </Accordion.Trigger>
                                </Accordion.Heading>
                                <Accordion.Panel>
                                    <Accordion.Body>
                                       {faq.ans}
                                    </Accordion.Body>
                                </Accordion.Panel>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </div>
                <h2 className="text-2xl font-semibold mb-5 mt-5">Tech Stack</h2>
                <div className="flex gap-5 flex-wrap ">
                    {techStack.map((tech, i) => (
                        <img src={tech} key={i} data-aos="zoom-in" data-aos-once="true"  data-aos-delay={`${i * 100}`}  alt="framework&bahasa" className="size-20 grayscale-100 hover:grayscale-0 duration-200"/>
                    ))}
                </div>
                <h2 className="text-2xl font-semibold mb-5 mt-5">Let's Connect</h2>
                <div className="flex gap-10 w-fit">
                    
                    <a data-aos="zoom-in" data-aos-delay="50" data-aos-once="true" href="https://www.instagram.com/_ravvly?hvrq=a2RkaGF2ODdtODY5" target="_blank" rel="noopener noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-6 grayscale-100 hover:grayscale-0 duration-200" viewBox="0 0 24 24">
                            <defs>
                            <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
                                <stop stopColor="#FFB900" />
                                <stop offset=".5" stopColor="#FF0069" />
                                <stop offset="1" stopColor="#7638FA" />
                            </linearGradient>
                            </defs>
                            <path fill="url(#ig)" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
                        </svg>
                    </a>

                    <a  data-aos="zoom-in" data-aos-delay="100" data-aos-once="true"  href="https://www.facebook.com/share/156iC6LSR48/" target="_blank" rel="noopener noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-6 grayscale-100 hover:grayscale-0 duration-200" viewBox="0 0 24 24" fill="#0866FF">
                            <path d="M24 12a12 12 0 1 0-13.88 11.86v-8.4H7.08V12h3.04V9.36c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.33l-.53 3.46h-2.8v8.4A12 12 0 0 0 24 12Z" />
                        </svg>
                    </a>

                    <a data-aos="zoom-in" data-aos-delay="150" data-aos-once="true"  href="https://www.linkedin.com/in/rafli-juliansyah-f-82b845313?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-6 grayscale-100 hover:grayscale-0 duration-200" viewBox="0 0 24 24" fill="#0A66C2">
                            <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3v10ZM6.5 7.63a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.57V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.85-1.57c3.04 0 3.72 2 3.72 4.6V19Z" />
                        </svg>
                    </a>

                    <a data-aos="zoom-in" data-aos-delay="200" data-aos-once="true"  href="https://github.com/raflijf" target="_blank" rel="noopener noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-6 grayscale-100 hover:grayscale-0 duration-200" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/>
                        </svg>
                    </a>

                    <a data-aos="zoom-in" data-aos-delay="250" data-aos-once="true"  href="https://www.linkedin.com/in/rafli-juliansyah-f-82b845313?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-6 grayscale-100 hover:grayscale-0 duration-200" fill="#ffffff">
                            <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-8.04L5.02 22H1.9l7.25-8.29L.8 2h6.4l4.43 7.36L18.9 2Zm-1.1 18h1.73L6.28 3.9H4.42L17.8 20Z" />
                        </svg>
                    </a>

                    <a data-aos="zoom-in" data-aos-delay="300" data-aos-once="true"  href="mailto:raflijf7@example.com">
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-6 grayscale-100 hover:grayscale-0 duration-200" viewBox="0 0 24 24" fill="#EA4335">
                            <path d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm9 9L3.5 6h17L12 13Zm0 2.5L3 9v9h18V9l-9 6.5Z" />
                        </svg>
                    </a>
                </div>
                <Separator className="my-20"/>
            </div>
        
    )
}