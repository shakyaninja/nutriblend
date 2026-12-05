import { Layout } from "@/components/dom/Layout";
import type { AppProps } from "next/app";
import { CartProvider } from "@/context/CartContext";
import './global.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </CartProvider>
  )
}
