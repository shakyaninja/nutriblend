import type { GetStaticPaths, GetStaticProps } from 'next'
import { Footer } from '@/components/ui/Footer'
import { ProductDetailTemplate, type ProductDetailData } from '@/components/ui/ProductDetailTemplate'
import { getShopifyProductDetails } from '@/data/productDetails'
import { getAllProducts, type Product } from '@/lib/shopify'

interface ProductPageProps {
    product: ProductDetailData
    relatedProducts: Array<Pick<ProductDetailData, 'slug' | 'name' | 'image'>>
}

const PRODUCT_ROUTE_ALIASES: Record<string, { handle?: string; title?: string }> = {
    magnesium: { title: 'Magnesium Complex with Vitamin B6' },
    'vitamin-d25': { handle: 'vitamin-d3' },
    multivitamin: { handle: 'vegan-multivitamin' },
}

export default function ShopifyProductPage({ product, relatedProducts }: ProductPageProps) {
    return <><ProductDetailTemplate product={product} relatedProducts={relatedProducts} /><Footer /></>
}

export const getStaticPaths: GetStaticPaths = async () => {
    let slugs: string[]

    try {
        slugs = (await getAllProducts()).map((product) => product.handle)
    } catch (error) {
        console.error('Unable to load Shopify product paths:', error)
        slugs = []
    }

    return {
        paths: Array.from(new Set([...slugs, ...Object.keys(PRODUCT_ROUTE_ALIASES)])).map((productSlug) => ({
            params: { productSlug },
        })),
        fallback: false,
    }
}

export const getStaticProps: GetStaticProps<ProductPageProps> = async ({ params }) => {
    const productSlug = typeof params?.productSlug === 'string' ? params.productSlug : undefined

    if (!productSlug) return { notFound: true }

    const alias = PRODUCT_ROUTE_ALIASES[productSlug]
    let shopifyProducts: Product[] | undefined
    if (alias) {
        try {
            shopifyProducts = await getAllProducts()
        } catch (error) {
            console.error('Unable to resolve aliased Shopify product:', error)
            return { notFound: true }
        }
    }

    const shopifyHandle = alias
        ? shopifyProducts?.find((candidate) => candidate.handle === alias.handle || candidate.title === alias.title)?.handle
        : productSlug
    if (!shopifyHandle) return { notFound: true }

    const product = await getShopifyProductDetails(shopifyHandle)
    if (!product) return { notFound: true }

    let relatedProducts: Array<Pick<ProductDetailData, 'slug' | 'name' | 'image'>> = []
    try {
        const products = shopifyProducts || await getAllProducts()
        const liveRelatedProducts = products
            .filter((related) => related.handle !== shopifyHandle)
            .map((related) => ({
                slug: related.handle,
                name: related.title,
                image: related.featuredImage?.url || related.images.edges[0]?.node.url || '',
            }))
            .filter((related) => related.image)

        if (liveRelatedProducts.length > 0) relatedProducts = liveRelatedProducts
    } catch (error) {
        console.error('Unable to load related Shopify products:', error)
    }

    return {
        props: {
            product,
            relatedProducts,
        },
    }
}
