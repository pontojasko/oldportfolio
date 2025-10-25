import { data } from "@/app/data/data";
import { useState } from "react";

export const Navegacao = () => {
  const [estadoatual, setEstadoatual] = useState(data);
  const [historico, setHistorico] = useState([]);

  const clicar = (lugar) => {
    if (lugar.children && lugar.children.length > 0) {
      setEstadoatual(lugar);
      setHistorico([...historico, estadoatual]);
    } else {
      window.location.assign(lugar.link);
    }
  };

  const voltar = (lugar) => {
    const ultimovisto = historico[historico.length - 1];
    setHistorico(historico.slice(0, -1));
    setEstadoatual(ultimovisto);
  };

  const fds = estadoatual.children || [];

  return (
    <div className="flex flex-col justify-center h-svh items-center">
      <div className="flex justify-center items-center min-h-svh ">
        <div
          className="bg-off-white w-screen h-svh rounded-none flex flex-col

                  md:h-svh md:w-svw md:max-h-svh md:max-w-svw
                  lg:h-svh lg:w-svw lg:max-h-[80svh] lg:max-w-2xl
                  xl:h-svh xl:w-svw xl:max-h-[80svh] xl:max-w-[35svw]

                         sm:rounded-lg"
        >
          <header className="  h-40 flex flex-col justify-center items-center sm:rounded-lg">
            <h1 className="text-gray-900 text-7xl block transform transition duration-600 hover:scale-102">
              olá!
            </h1>
            <h2 className="text-gray-900 text-2xl block transform transition duration-600 hover:scale-102">
              seja bem-vindo :)
            </h2>
          </header>

          <div className="flex-grow flex items-start ">
            <div className="w-1/12"></div>

            <div className="flex flex-col">
              <h1 className="text-6xl transform transition duration-600 hover:scale-102 mb-8">
                {estadoatual.nome}
              </h1>

              <ul className="triangulo text-4xl">
                {fds.map((lugar) => {
                  return (
                    <li key={lugar.id} onClick={() => clicar(lugar)}>
                      {lugar.id}
                    </li>
                  );
                })}
              </ul>
              {historico.length > 0 && (
                <ul className="triangulosair p-2">
                  <li className="text-3xl font-semibold" onClick={voltar}>
                    voltar
                  </li>
                </ul>
              )}
            </div>
          </div>

          <footer className="h-24 w-full gap-10 flex justify-center items-center">
            <p>
              <a href="https://github.com/pontojasko">github</a>
            </p>
            <p>
              <a href="https://instagram.com/heitorjasko">instagram</a>
            </p>
            <p>
              <a href="https://linkedin.com/in/heitorjasko">linkedin</a>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};
