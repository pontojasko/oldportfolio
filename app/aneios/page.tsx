
'use client';
import { motion } from "motion/react"

export default function Home() {
  return (

      <motion.div initial="pageInitial" animate="pageAnimate" variants={{
          pageInitial: {
              opacity: 0
          },
          pageAnimate: {
              opacity: 1,
              transition: {duration: 0.7},

          },
      }}>

      <div className="bg-amber-950">
{/**/}

          <section>

                <div className="flex justify-center h-screen items-center">
                    <h1 className=" text-3xl text-white" >to fazendo ainda calma la po</h1>
                </div>

          </section>



      </div>

      </motion.div>
  );
}
