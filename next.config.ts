import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // !! ATENÇÃO !!
    // Perigosamente permite que builds de produção sejam concluídos
    // com sucesso, mesmo que o projeto tenha erros de tipo.
    // !! ATENÇÃO !!
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
