import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Automatic memoization (React Compiler, stable in Next 16) — no manual
  // useMemo/useCallback needed. Needs `babel-plugin-react-compiler`.
  reactCompiler: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
}

export default nextConfig
