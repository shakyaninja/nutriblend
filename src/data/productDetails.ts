import type { ProductDetailData } from '@/components/ui/ProductDetailTemplate'
import { getProductByHandle } from '@/lib/shopify'

function parseJsonMetafield<T>(value: string | undefined): T[] {
    if (!value) return []

    try {
        const parsed = JSON.parse(value)
        return Array.isArray(parsed) ? parsed as T[] : []
    } catch {
        return []
    }
}

export async function getShopifyProductDetails(slug: string): Promise<ProductDetailData | undefined> {
    let shopifyProduct

    try {
        shopifyProduct = await getProductByHandle(slug)
    } catch (error) {
        console.error(`Unable to fetch Shopify product "${slug}":`, error)
        return undefined
    }

    if (!shopifyProduct) return undefined

    const shopifyImages = shopifyProduct.images.edges.map(({ node }) => node.url)
    const getMetafield = (key: string) => shopifyProduct.metafields?.find((metafield) => metafield?.key === key)?.value
    const tagline = getMetafield('tagline')
    const category = getMetafield('category')
    const accent = getMetafield('accent')
    const benefits = parseJsonMetafield<string>(getMetafield('benefits'))
    const details = parseJsonMetafield<{ label: string; value: string }>(getMetafield('details'))
    const directions = getMetafield('directions')
    const variants = shopifyProduct.variants.edges.map(({ node }) => ({
        id: node.id,
        title: node.title,
        price: Number(node.price.amount),
        compareAtPrice: node.compareAtPrice ? Number(node.compareAtPrice.amount) : null,
        currency: node.price.currencyCode,
        availableForSale: node.availableForSale,
    }))
    const selectedVariant = variants.find((variant) => variant.availableForSale) || variants[0]
    const collectionTitle = (shopifyProduct as typeof shopifyProduct & {
        collections?: { edges: Array<{ node: { title: string } }> }
    }).collections?.edges?.[0]?.node.title

    return {
        slug: shopifyProduct.handle,
        name: shopifyProduct.title,
        tagline: tagline || shopifyProduct.description,
        description: shopifyProduct.description,
        image: shopifyProduct.featuredImage?.url || shopifyImages[0] || '',
        ...(shopifyImages.length > 0 ? { images: shopifyImages } : {}),
        category: category || collectionTitle || '',
        accent: accent || '#166534',
        benefits,
        details,
        variants,
        ...(directions ? { directions } : {}),
        ...(selectedVariant ? { shopifyVariantId: selectedVariant.id } : {}),
        ...(selectedVariant ? { price: selectedVariant.price, currency: selectedVariant.currency } : {}),
    }
}
