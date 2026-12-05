import Link from 'next/link'
import { Tag } from 'lucide-react'

interface PromotionalCartItem {
    title: string
    productTitle: string
    handle: string
    price: number
    compareAtPrice?: number | null
    quantity: number
    currency: string
    shopifyDiscounts?: Array<{ label: string; amount: number; currency: string }>
}

function formatMoney(amount: number, currency: string) {
    return new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency,
    }).format(amount)
}

export default function ShopifyPromotions({ items }: { items: PromotionalCartItem[] }) {
    const promotions = items.flatMap((item) => {
        const saleSaving = item.compareAtPrice && item.compareAtPrice > item.price
            ? (item.compareAtPrice - item.price) * item.quantity
            : 0
        const salePromotion = saleSaving > 0
            ? [{
                key: `${item.handle}-sale`,
                label: `${item.productTitle} sale price`,
                amount: saleSaving,
                currency: item.currency,
                handle: item.handle,
            }]
            : []
        const cartPromotions = (item.shopifyDiscounts || []).map((discount, index) => ({
            key: `${item.handle}-${discount.label}-${index}`,
            label: `${discount.label} · ${item.productTitle}`,
            amount: discount.amount,
            currency: discount.currency,
            handle: item.handle,
        }))

        return [...salePromotion, ...cartPromotions]
    })

    if (promotions.length === 0) return null

    return (
        <section aria-label="Active Shopify promotions" className="mb-6 rounded-[1.5rem] border border-emerald-900/15 bg-emerald-900/[0.06] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-emerald-900">
                <Tag className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-[0.16em]">Shopify offers in your cart</h2>
            </div>
            <ul className="mt-4 space-y-3">
                {promotions.map((promotion) => (
                    <li key={promotion.key} className="flex items-center justify-between gap-4 text-sm">
                        <Link href={`/product/${promotion.handle}/`} className="font-medium text-stone-700 underline decoration-stone-400 underline-offset-2 hover:text-emerald-900">
                            {promotion.label}
                        </Link>
                        <span className="shrink-0 font-bold text-emerald-900">
                            Save {formatMoney(promotion.amount, promotion.currency)}
                        </span>
                    </li>
                ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-stone-600">
                These offers come from Shopify product pricing and discounts applied to your cart. Final eligibility and totals are confirmed at secure checkout.
            </p>
        </section>
    )
}
