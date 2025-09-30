'use client';
import Link from 'next/link';
import { motion } from "motion/react"




export default function Home() {
  return (
      <div>


          <section>

              <div className=" flex justify-center h-screen items-center ">
                  <motion.div whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 1.1 }}>

                  <Link href="/mais" className="no-underline text-current     user-select: none;  ">

                  <h1 className="text-9xl">
                      jasko
                  </h1>

                  </Link>
                  </motion.div>
              </div>
              <div className='air air1'></div>
              <div className='air air2'></div>
              <div className='air air3'></div>
              <div className='air air4'></div>

          </section>


      </div>
  );
}
