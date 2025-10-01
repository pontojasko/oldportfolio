
'use client';
import { motion } from "motion/react"

export default function Home() {
  return (



      <div className="bg-amber-950">

          <motion.div initial="pageInitial" animate="pageAnimate" variants={{
              pageInitial: {
                  opacity: 0
              },
              pageAnimate: {
                  opacity: 1,
                  transition: {duration: 0.5},

              },
          }}>

{/**/}

          <section>

                <div className="flex justify-center h-screen items-center">

                    <div className="bg-off-white w-screen h-screen rounded-none sm:w-2xl sm:h-[50rem] sm:rounded-lg">
                        <header className=" h-40 flex justify-center items-center " >
                        <h1 className="text-gray-900 text-6xl text-center transform transition duration-600 hover:scale-102">bem-vindo ! </h1>

                        </header>
                        <div className="bg-off-white h-8/12 flex px-40 items-center">

                            <ul className="text-gray-800 text-2xl">
                                <li>Picasclub</li>

                                <li>Ronaldo</li>
                                <li>Clona-cartão.com.br</li>
                                <li>QUE QUE ELE DISSE?</li>
                            </ul>
                        </div>
                        <footer className=" h-2/10 flex justify-center items-center" >

                        </footer>
                    </div>




                </div>

          </section>

          </motion.div>

      </div>


  );
}
