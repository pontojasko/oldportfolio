"use client";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Ondas } from "@/app/components/ondas";

export default function Home() {
  const router = useRouter();
  const [animando, EstaAnimando] = useState(false);

  // animando eh so pra vc ler o valor do esta animando, que retorna o use state.
  // EstaAnimando eh o valor do use state, ele sim podemos retornar e setar como true. ai vai ser renderizado dnv.

  // a funcao jaskoaction =(parametros como destino, tempo de delay etc (ou seja, outra variavel))
  // ai na hora de chamar o jaskoaction teria que por jaskoaction("5000") por ex
  // e lá no router push delay seria o parametro
  // nao tem nenhum parametro entao fica em branco
  // ai tem a seta que é pra mostrar o que a funcao faz

  const jaskoaction = () => {
    EstaAnimando(true); // bota o usestate como true

    setTimeout(() => {
      router.push("/aneios");
    }, 800);
  };

  return (
    <section className=" bg-off-white-500 relative overflow-hidden">
      <motion.div
        initial="pageInitial"
        animate="pageAnimate"
        variants={{
          pageInitial: {
            opacity: 0,
          },
          pageAnimate: {
            opacity: 1,
            transition: { duration: 1 },
          },
        }}
      >
        <div className=" flex justify-center h-svh items-center no-underline text-current     user-select: none">
          <motion.div
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.5 },
            }}
            whileTap={{ scale: 1.2, transition: { duration: 0.1 } }}
            onClick={jaskoaction}
          >
            <h1 className="text-9xl sm:text-tenis sm:max-2xl:">jasko</h1>
          </motion.div>
        </div>

        <Ondas />

        <motion.div
          variants={{
            hide: {
              y: "100%",
            },
            show: {
              y: "-20%",

              transition: {
                duration: 1.0,
                ease: [0.2, 0.5, 0.5, 1],
              },
            },
          }}
          /* animate é a variavel do frame motion que faz a animaçao comecar ou nao
           * se a variavel animando do user state retornar true vai dar show, se retornar falso, vai dar hide.*/

          animate={animando ? "show" : "hide"}
          className="fixed top-0 left-0 w-[150vw] h-[150vh] bg-amber-950 z-[9999] flex items-center justify-center"
          style={{
            backgroundImage: "url(/images/transition.png)",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
            backgroundColor: "transparent",
          }}
        ></motion.div>
      </motion.div>
    </section>
  );
}
