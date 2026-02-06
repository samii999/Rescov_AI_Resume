// src/pages/_app.tsx
import "../styles/globals.css";
import type { AppProps } from "next/app";
import { ResumeProvider } from "../context/ResumeContext";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ResumeProvider>
      <Component {...pageProps} />
    </ResumeProvider>
  );
}

export default MyApp;
