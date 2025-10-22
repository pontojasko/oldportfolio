'use client';
import { motion } from "motion/react"
import { useRouter } from 'next/navigation'
import { useState } from 'react';



export default function Home() {

    const router = useRouter()
    const [isAnimating, setIsAnimating] = useState(false);

    const handleNavigate = () => {
        setIsAnimating(true);
        setTimeout(() => {
            router.push('/aneios');
        }, 1000);
    };

    // Variantes do Wipe Vertical (O SEU NOVO EFEITO!)
    const wipeVariants = {
        hide: {
            y: "100%" // Começa escondido, 100% abaixo da tela
        },
        show: {
            y: "-20%", // Termina cobrindo a tela (posição 0)
            transition: {
                // A duração precisa ser a mesma ou menor que o setTimeout!
                duration: 1.0,
                ease: [0.42, 0, 0.58, 1]
            }
        }
    } as const;




    return (



          <motion.div initial="pageInitial" animate="pageAnimate" variants={{
              pageInitial: {
                  opacity: 0
              },
              pageAnimate: {
                  opacity: 1,
                  transition: {duration: 1}
              },

          }}>


          <section>

              <div className=" flex justify-center h-screen items-center no-underline text-current     user-select: none">
                  <motion.div   whileHover={{
                      scale: 1.1,
                      transition: { duration: 0.5 },
                  }}
                              whileTap={{ scale: 1.2, transition: { duration: 0.1 },
                              }}
                              onClick={handleNavigate} >



                  <h1 className="text-9xl sm:text-tenis sm:max-2xl:">
                      jasko
                  </h1>


                  </motion.div>
              </div>
              <div>
              <div className='air air1'></div>
              <div className='air air2'></div>
              <div className='air air3'></div>
              <div className='air air4'></div>
              </div>
          </section>






              <motion.div
                  variants={wipeVariants}
                  // DECISÃO: Se isAnimating for true, aplica a variant "show". Se não, aplica "hide".
                  animate={isAnimating ? "show" : "hide"}

                  // CSS para cobrir a tela toda e ficar no topo (Z-INDEX ALTO!)
                  className="fixed top-0 left-0 w-[150vw] h-[150vh] bg-amber-950 z-[9999] flex items-center justify-center"


                  // Aqui você pode estilizar para incluir seu PNG
                  style={{
                      backgroundImage: 'url(/images/transition.png)',
                      backgroundSize: 'cover',
                      backgroundAttachment: 'fixed',
                      backgroundColor: "transparent"
                  }}
              >

                  {/* Se você quiser o PNG como um <img> dentro do div: */}
                  {/* <img src="/seu-png.png" alt="Transition Wipe" className="w-full h-full object-cover" /> */}

              </motion.div>

          </motion.div>





  );
}
