import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Внутренние пакеты монорепо поставляются исходниками на TS — Next компилирует их сам.
  transpilePackages: ['@bouquet/ui', '@bouquet/tokens', '@bouquet/types', '@bouquet/data'],
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
