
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
                  transition: {duration: 5},

              },
          }}>

{/**/}

          <section>

                <div className="flex justify-center h-screen items-center">

                    <h1 className=" text-7xl text-white" >pega a transição epica</h1>
                </div>

          </section>

          </motion.div>

      </div>


  );
}
