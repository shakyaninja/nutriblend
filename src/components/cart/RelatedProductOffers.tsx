import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Loader2, Tag } from 'lucide-react'
import type { Product } from '@/lib/shopify'
import { useCart } from '@/context/CartContext'

interface CartProduct {
    handle: string
    collectionHandles: string[]
}

function formatMoney(amount: number, currency: string) {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

function getSaleVariant(product: Product) {
    return product.variants.edges
        .map(({ node }) => node)
        .filter((variant) => {
            const compareAtPrice = Number(variant.compareAtPrice?.amount)
            return variant.availableForSale && compareAtPrice > Number(variant.price.amount)
        })
        .sort((a, b) => {
            const aSaving = Number(a.compareAtPrice?.amount) - Number(a.price.amount)
            const bSaving = Number(b.compareAtPrice?.amount) - Number(b.price.amount)
            return bSaving - aSaving
        })[0]
}

export default function RelatedProductOffers({
    products,
    cartItems,
}: {
    products: Product[]
    cartItems: CartProduct[]
}) {
    const { addItem } = useCart()
    const [addingVariantId, setAddingVariantId] = useState<string | null>(null)
    const [addedVariantIds, setAddedVariantIds] = useState<string[]>([])
    const cartHandles = new Set(cartItems.map((item) => item.handle))
    const cartCollections = new Set(cartItems.flatMap((item) => item.collectionHandles))

    const discountedProducts = products
        .filter((product) => !cartHandles.has(product.handle))
        .map((product) => ({ product, variant: getSaleVariant(product) }))
        .filter((entry): entry is { product: Product; variant: NonNullable<ReturnType<typeof getSaleVariant>> } => Boolean(entry.variant))
    const relatedProducts = discountedProducts.filter(({ product }) =>
        product.collections?.edges.some(({ node }) => cartCollections.has(node.handle)),
    )
    const offers = (relatedProducts.length > 0 ? relatedProducts : discountedProducts).slice(0, 3)

    if (offers.length === 0) return null

    const handleAdd = async (variantId: string) => {
        setAddingVariantId(variantId)
        const added = await addItem(variantId, 1)
        if (added) setAddedVariantIds((current) => [...current, variantId])
        setAddingVariantId(null)
    }

    return (
        <aside aria-label="Related product offers" className="mb-6 overflow-hidden rounded-[1.75rem] border border-amber-900/15 bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-white">
                    <Tag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-emerald-800">A little more for less</p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-950">Offers related to your selection</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">Shopify sale offers on related products. Add one to your cart while the offer is available.</p>
                </div>
            </div>

            <div className="mt-5 grid gap-3">
                {offers.map(({ product, variant }) => {
                    const compareAtPrice = Number(variant.compareAtPrice?.amount)
                    const price = Number(variant.price.amount)
                    const savings = Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
                    const isAdding = addingVariantId === variant.id
                    const isAdded = addedVariantIds.includes(variant.id)

                    return (
                        <article key={product.id} className="flex items-center gap-3 rounded-2xl border border-stone-900/10 bg-white/80 p-3 sm:gap-4 sm:p-4">
                            <Link href={`/product/${product.handle}/`} className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-stone-100 p-2 sm:h-20 sm:w-20">
                                {(variant.image || product.featuredImage) && (
                                    <img src={(variant.image || product.featuredImage)?.url} alt="" className="h-full w-full object-contain" />
                                )}
                            </Link>
                            <div className="min-w-0 flex-1">
                                <Link href={`/product/${product.handle}/`} className="line-clamp-2 text-sm font-bold text-stone-950 hover:text-emerald-800">
                                    {product.title}
                                </Link>
                                <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                    <span className="text-sm font-bold text-emerald-900">{formatMoney(price, variant.price.currencyCode)}</span>
                                    <span className="text-xs text-stone-500 line-through">{formatMoney(compareAtPrice, variant.price.currencyCode)}</span>
                                    <span className="rounded-full bg-emerald-900/10 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-emerald-900">Save {savings}%</span>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => void handleAdd(variant.id)}
                                disabled={isAdding || isAdded}
                                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-stone-950 px-3 py-2.5 text-[0.65rem] font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-900 disabled:cursor-default disabled:opacity-70 sm:px-4"
                                aria-label={`${isAdded ? 'Added' : 'Add'} ${product.title} to cart`}
                            >
                                {isAdding ? <Loader2 className="h-4 w-4 animate-spin" /> : isAdded ? <Check className="h-4 w-4" /> : <><span className="hidden sm:inline">Add</span><ArrowRight className="h-4 w-4" /></>}
                            </button>
                        </article>
                    )
                })}
            </div>
        </aside>
    )
}
