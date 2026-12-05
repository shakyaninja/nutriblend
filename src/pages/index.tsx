import { GetStaticProps } from "next";
import { getAllProducts, type Product } from "@/lib/shopify";
import ParallaxSection from "@/components/ui/ParalaxSection";

interface HomePageProps {
  products: Product[];
}

export default function HomePage({ products }: HomePageProps) {
  return (
    <main className="flex w-full flex-col">
      <ParallaxSection products={products} />
    </main>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  try {
    return { props: { products: await getAllProducts() } };
  } catch (error) {
    console.error("Error fetching products for home page:", error);
    return { props: { products: [] } };
  }
};
