'use client';
import { motion } from "motion/react"
import { Link } from 'react-router-dom';

export default function Home() {
    return (



        <div className="bg-amber-950">

            <motion.div className="bg-amber-950" initial="pageInitial" animate="pageAnimate" variants={{
                pageInitial: {
                    opacity: 0
                },
                pageAnimate: {
                    opacity: 1,
                    transition: {duration: 0.5},

                },
            }}>

                {/**/}



                <div className="flex flex-col justify-center h-screen items-center">

                    <div className="flex justify-center items-center min-h-screen">
                        <div className="bg-off-white w-screen h-screen rounded-none flex flex-col sm:w-2xl sm:h-[50rem] sm:rounded-lg">

                            <header className=" h-40 flex flex-col justify-center items-center sm:rounded-lg">
                                <h1 className="text-gray-900 text-7xl block transform transition duration-600 hover:scale-102">olá!</h1>
                                <h2 className="text-gray-900 text-2xl block transform transition duration-600 hover:scale-102">seja bem-vindo :)</h2>
                            </header>

                            <div className="flex-grow flex items-center">
                                <div className="w-1/12"></div>
                                <div className="flex flex-col">
                                    <h1 className="text-6xl transform transition duration-600 hover:scale-102"
                                        style={{ marginBottom: '2rem'}}>projetos</h1>
                                    <ul className="custom-list-triangle text-4xl">
                                        <li><a href="https://picasclub.app">picasclub</a></li>
                                        <li><a href="https://github.com/pontojasko/geradordeestudos">geradordeestudos</a></li>
                                        <li><a href="https://github.com/pontojasko/jasko480paixador">480paixador</a></li>
                                        <li><a href="https://heitorjasko.itch.io/belzeboobs">belzeboobs</a></li>
                                    </ul>
                                </div>
                            </div>

                            <footer className="h-24 w-full gap-10 flex justify-center items-center">
                                <p><a href="https://github.com/pontojasko">github</a></p>
                                <p><a href="https://instagram.com/heitorjasko">instagram</a></p>
                                <p><a href="https://x.com/heitorjasko">twitter</a></p>
                            </footer>
                        </div>
                    </div>


                </div>




            </motion.div>

        </div>


    );
}