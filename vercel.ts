const backendOrigin = process.env.DEALHAVEN_API_URL?.trim();

if (!backendOrigin) {
  throw new Error("Set DEALHAVEN_API_URL to the deployed Dealhaven API origin before building on Vercel.");
}

let apiOrigin: string;
try {
  const parsed = new URL(backendOrigin);
  if ((parsed.protocol !== "https:" && parsed.protocol !== "http:") || parsed.pathname !== "/" || parsed.search || parsed.hash) {
    throw new Error();
  }
  if (process.env.VERCEL_ENV === "production" && parsed.protocol !== "https:") {
    throw new Error();
  }
  apiOrigin = parsed.origin;
} catch {
  throw new Error("DEALHAVEN_API_URL must be an API origin, such as https://dealhaven-api.example.com.");
}

export const config = {
  framework: "vite",
  buildCommand: "npm run build --prefix client",
  outputDirectory: "client/dist",
  rewrites: [
    { source: "/api/:path*", destination: `${apiOrigin}/api/:path*` },
    { source: "/(.*)", destination: "/index.html" },
  ],
};
