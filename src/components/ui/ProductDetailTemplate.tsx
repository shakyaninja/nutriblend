'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, Loader2, ShoppingCart } from 'lucide-react'
import { RegisteredText } from '@/components/common/RegisteredText'
import { ArrowIcon } from '@/components/common/ArrowIcon'
import StickyBar from '@/components/ui/Stickybar'
import { useCart } from '@/context/CartContext'
import { getPriceDisplay } from '@/utils/promoUtils'

export interface ProductDetailData {
    slug: string
    name: string
    tagline: string
    description: string
    image: string
    images?: string[]
    category: string
    accent: string
    benefits: string[]
    details: Array<{ label: string; value: string }>
    directions?: string
    variants?: Array<{
        id: string
        title: string
        price: number
        compareAtPrice?: number | null
        currency: string
        availableForSale: boolean
    }>
    shopifyVariantId?: string
    price?: number
    currency?: string
}

interface ProductDetailTemplateProps {
    product: ProductDetailData
    relatedProducts: Array<Pick<ProductDetailData, 'slug' | 'name' | 'image'>>
}

export function ProductDetailTemplate({ product, relatedProducts }: ProductDetailTemplateProps) {
    const [activeSlide, setActiveSlide] = useState(0)
    const [isAdding, setIsAdding] = useState(false)
    const [isAdded, setIsAdded] = useState(false)
    const [selectedVariantId, setSelectedVariantId] = useState(product.shopifyVariantId)
    const { addItem } = useCart()
    const productImages = product.images?.length ? product.images : [product.image]
    const selectedVariant = product.variants?.find((variant) => variant.id === selectedVariantId) || product.variants?.find((variant) => variant.availableForSale) || product.variants?.[0]
    const priceInfo = getPriceDisplay(product, selectedVariant ? {
        ...selectedVariant,
        originalPrice: selectedVariant.compareAtPrice ?? undefined,
    } : null)
    const displayCurrency = selectedVariant?.currency ?? product.currency ?? 'GBP'
    const slides = productImages.map((image, index) => ({
        label: index === 0 ? 'The product' : `Product view ${index + 1}`,
        caption: product.tagline,
        image,
    }))

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length)
        }, 5000)

        return () => window.clearInterval(timer)
    }, [slides.length])

    const showPrevious = () => setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
    const showNext = () => setActiveSlide((current) => (current + 1) % slides.length)
    const handleBuyNow = async () => {
        if (!selectedVariant || isAdding) return

        setIsAdding(true)
        await addItem(selectedVariant.id, 1)
        setIsAdding(false)
        setIsAdded(true)
        window.setTimeout(() => setIsAdded(false), 2000)
    }

    return (
        <main className="min-h-screen bg-[#f2eee5] text-stone-950">
            <StickyBar isHome={false} variant="light" />

            <section className="px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                    <div className="relative overflow-hidden rounded-[2rem] bg-stone-900 p-6 shadow-[0_30px_80px_rgba(45,38,25,0.18)] sm:p-10" style={{ backgroundColor: product.accent }}>
                        <div className="relative aspect-square overflow-hidden rounded-[1.5rem] border border-white/25 bg-white/20">
                            {slides.map((slide, index) => (
                                <div key={slide.label} className={`absolute inset-0 flex items-center justify-center p-8 transition-all duration-700 sm:p-14 ${index === activeSlide ? 'translate-x-0 opacity-100' : index < activeSlide ? '-translate-x-8 opacity-0' : 'translate-x-8 opacity-0'}`} aria-hidden={index !== activeSlide}>
                                    <img src={slide.image} alt={index === activeSlide ? slide.label : ''} className="max-h-full max-w-full object-contain drop-shadow-[0_22px_24px_rgba(0,0,0,0.3)]" />
                                </div>
                            ))}
                            {/* <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-full border border-white/20 bg-stone-950/30 px-4 py-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                                <span>{slides[activeSlide].label}</span>
                                <span>{String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
                            </div> */}
                        </div>
                        <div className="mt-5 flex items-center justify-between">
                            <button type="button" onClick={showPrevious} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15" aria-label="Previous product view"><ArrowIcon className="h-4 w-4 -rotate-180" /></button>
                            <div className="flex gap-2" aria-label="Product views">
                                {slides.map((slide, index) => (
                                    <button key={slide.label} type="button" onClick={() => setActiveSlide(index)} className={`h-1.5 rounded-full transition-all ${index === activeSlide ? 'w-8 bg-white' : 'w-2 bg-white/40'}`} aria-label={`Show ${slide.label}`} aria-pressed={index === activeSlide} />
                                ))}
                            </div>
                            <button type="button" onClick={showNext} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15" aria-label="Next product view"><ArrowIcon className="h-4 w-4" /></button>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">{product.category}</p>
                        <h1 className="mt-5 max-w-3xl text-[clamp(2.7rem,6vw,6.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]"><RegisteredText>{product.name}</RegisteredText></h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600"><RegisteredText>{product.tagline}</RegisteredText></p>
                        <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base"><RegisteredText>{product.description}</RegisteredText></p>
                        {product.variants && product.variants.length > 1 && (
                            <div className="mt-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Choose an option</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {product.variants.map((variant) => (
                                        <button
                                            key={variant.id}
                                            type="button"
                                            onClick={() => setSelectedVariantId(variant.id)}
                                            disabled={!variant.availableForSale}
                                            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${selectedVariant?.id === variant.id
                                                ? 'border-stone-950 bg-stone-950 text-white'
                                                : 'border-stone-900/20 bg-white/50 text-stone-700 hover:border-stone-950'} disabled:cursor-not-allowed disabled:opacity-40`}
                                        >
                                            {variant.title}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {selectedVariant && <p className="mt-7 text-2xl font-bold text-stone-950">{displayCurrency === 'GBP' ? '£' : `${displayCurrency} `}{priceInfo.price.toFixed(2)}{priceInfo.hasDiscount && <span className="ml-3 text-base font-medium text-stone-500 line-through">{displayCurrency === 'GBP' ? '£' : `${displayCurrency} `}{priceInfo.originalPrice.toFixed(2)}</span>}</p>}
                        <button type="button" onClick={handleBuyNow} disabled={!selectedVariant || isAdding} className="mt-7 inline-flex items-center gap-4 rounded-full bg-stone-950 px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-transform hover:-translate-y-1 hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60">
                            {isAdding ? <Loader2 className="h-4 w-4 animate-spin" /> : isAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                            {isAdding ? 'Adding...' : isAdded ? 'Added to cart' : 'Buy now'}
                            {!isAdding && !isAdded && <ArrowIcon />}
                        </button>
                    </div>
                </div>
            </section>

            <section className="border-y border-stone-900/10 bg-white/35 px-6 py-12 sm:px-10 sm:py-20">
                <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
                    <details className="group border-t border-stone-900/20 py-5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold">Key benefits <span className="text-2xl font-normal transition-transform group-open:rotate-45">+</span></summary>
                        <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-stone-600 sm:grid-cols-2">
                            {product.benefits.map((benefit) => <li key={benefit} className="flex gap-3"><span className="text-emerald-800">+</span><RegisteredText>{benefit}</RegisteredText></li>)}
                        </ul>
                    </details>
                    <details className="group border-t border-stone-900/20 py-5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold">More info <span className="text-2xl font-normal transition-transform group-open:rotate-45">+</span></summary>
                        <dl className="mt-6 divide-y divide-stone-900/10 text-sm text-stone-600">
                            {product.details.map((detail) => <div key={detail.label} className="grid gap-2 py-3 sm:grid-cols-[0.8fr_1.2fr]"><dt className="font-bold text-stone-950">{detail.label}</dt><dd>{detail.value}</dd></div>)}
                            {product.directions && <div className="grid gap-2 py-3 sm:grid-cols-[0.8fr_1.2fr]"><dt className="font-bold text-stone-950">Directions</dt><dd>{product.directions}</dd></div>}
                        </dl>
                    </details>
                </div>
            </section>

            <section className="px-6 py-16 sm:px-10 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">Keep exploring</p>
                    <div className="mt-7 grid gap-4 md:grid-cols-2">
                        {relatedProducts.map((related) => (
                            <Link key={related.slug} href={`/product/${related.slug}/`} className="group flex items-center gap-5 rounded-[1.5rem] border border-stone-900/10 bg-white/40 p-4 transition-colors hover:bg-white/80">
                                <img src={related.image} alt="" className="h-20 w-20 rounded-xl bg-stone-900/10 object-contain p-2" />
                                <span className="text-lg font-bold"><RegisteredText>{related.name}</RegisteredText></span>
                                <ArrowIcon className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}