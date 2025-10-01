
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

                          <header className="bg-off-white-500 h-40 flex flex-col justify-center items-center sm:rounded-lg">
                              <h1 className="text-gray-900 text-6xl block transform transition duration-600 hover:scale-102">bem-vindo!</h1>
                              <h2 className="text-gray-900 text-2xl block transform transition duration-600 hover:scale-102">ao jasko.dev</h2>
                          </header>

                          <div className="flex-grow flex items-center">
                              <div className="w-1/12"></div>
                              <ul className="custom-list-triangle text-4xl">
                                  <li><a href="https://picasclub.app">Picasclub</a></li>
                                  <li><a href="https://github.com/pontojasko/geradordeestudos">Geradordeestudos</a></li>
                                  <li><a href="https://github.com/pontojasko/jasko480paixador">480Paixador</a></li>
                                  <li><a href="https://heitorjasko.itch.io/belzeboobs">Belzeboobs</a></li>
                              </ul>
                          </div>

                          <footer className="h-24 w-full gap-10 flex justify-center items-center">
                              <p><a href="https://github.com/pontojasko">Github</a></p>
                              <p><a href="https://instagram.com/heitorjasko">Instagram</a></p>
                              <p><a href="https://x.com/heitorjasko">Twitter</a></p>
                          </footer>
                      </div>
                  </div>


          </div>




          </motion.div>

      </div>


  );
}
