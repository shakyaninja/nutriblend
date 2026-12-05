'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import logo from '@/assets/branding/logo_transparent_small.png'
import StickyBar from './Stickybar'
import { Footer } from './Footer'
import type { Product } from '@/lib/shopify'

gsap.registerPlugin(ScrollTrigger)

const openingDate = new Date('2026-12-15T00:00:00Z').getTime()

function getCountdown() {
    const remaining = Math.max(0, openingDate - Date.now())

    return {
        days: Math.floor(remaining / 86_400_000),
        hours: Math.floor((remaining / 3_600_000) % 24),
        minutes: Math.floor((remaining / 60_000) % 60),
        seconds: Math.floor((remaining / 1_000) % 60),
    }
}

function getProductCategory(product: Product) {
    return product.metafields?.find((field) => field?.namespace === 'nutriblend' && field.key === 'category')?.value?.trim().toLowerCase()
}

function getProductPromotion(product: Product) {
    const saleVariants = product.variants.edges
        .map(({ node }) => node)
        .filter((variant) => {
            const compareAtPrice = Number(variant.compareAtPrice?.amount)
            return variant.availableForSale && compareAtPrice > Number(variant.price.amount)
        })
        .map((variant) => {
            const price = Number(variant.price.amount)
            const compareAtPrice = Number(variant.compareAtPrice?.amount)
            return {
                variant,
                price,
                compareAtPrice,
                savingsPercent: Math.round(((compareAtPrice - price) / compareAtPrice) * 100),
            }
        })
        .sort((a, b) => b.savingsPercent - a.savingsPercent)

    return saleVariants[0]
}

function formatMoney(amount: number, currency: string) {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

function ProductSummary({ product }: { product: Product }) {
    const image = product.images.edges[0]?.node
    const promotion = getProductPromotion(product)

    return (
        <Link href={`/product/${product.handle}/`} className="group block">
            <article className="h-full overflow-hidden rounded-[1.5rem] border border-stone-900/10 bg-white/60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    {image ? <img src={image.url} alt={image.altText || product.title} className="h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-stone-400">Product image coming soon</div>}
                    {promotion && <span className="absolute ml-4 mt-4 rounded-full bg-emerald-800 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-white">Save {promotion.savingsPercent}%</span>}
                </div>
                <div className="p-5 sm:p-6">
                    <h3 className="break-words text-balance text-xl font-bold tracking-tight text-stone-950 group-hover:text-emerald-800">{product.title}</h3>
                    <p className="mt-3 line-clamp-3 text-justify text-sm leading-relaxed text-stone-600">{product.description}</p>
                    {promotion && (
                        <p className="mt-4 flex items-baseline gap-2 text-sm">
                            <span className="font-bold text-emerald-900">{formatMoney(promotion.price, promotion.variant.price.currencyCode)}</span>
                            <span className="text-stone-500 line-through">{formatMoney(promotion.compareAtPrice, promotion.variant.price.currencyCode)}</span>
                        </p>
                    )}
                    <span className="mt-5 inline-block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-800">View full details</span>
                </div>
            </article>
        </Link>
    )
}

function ProductSection({ eyebrow, title, products }: { eyebrow?: string; title: string; products: Product[] }) {
    if (products.length === 0) return null

    return (
        <section className="border-y border-stone-900/10 px-6 py-12 sm:px-10 sm:py-16">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 max-w-2xl">
                    {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">{eyebrow}</p>}
                    <h2 className="mt-3 break-words text-balance text-[clamp(0.75rem,3vw,1.8rem)] font-bold uppercase tracking-tight lg:whitespace-nowrap">{title}</h2>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => <ProductSummary key={product.id} product={product} />)}
                </div>
            </div>
        </section>
    )
}

export default function ParallaxSection({ products }: { products: Product[] }) {
    const heroRef = useRef<HTMLElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const [isMuted, setIsMuted] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [countdown, setCountdown] = useState<ReturnType<typeof getCountdown> | null>(null)
    const normalizedSearch = searchTerm.trim().toLowerCase()
    const visibleProducts = products.filter((product) => !normalizedSearch || `${product.title} ${product.description}`.toLowerCase().includes(normalizedSearch))
    const launchProducts = visibleProducts.filter((product) => getProductCategory(product) === 'multivitamins supplements').slice(0, 3)
    const herbalProducts = visibleProducts.filter((product) => getProductCategory(product) === 'herbal supplements').slice(0, 2)
    const promotionalProducts = visibleProducts
        .map((product) => ({ product, promotion: getProductPromotion(product) }))
        .filter((entry): entry is { product: Product; promotion: NonNullable<ReturnType<typeof getProductPromotion>> } => Boolean(entry.promotion))
        .sort((a, b) => b.promotion.savingsPercent - a.promotion.savingsPercent)
        .slice(0, 3)

    const toggleAudio = () => {
        const video = videoRef.current
        if (!video) return

        const nextMuted = !isMuted
        video.muted = nextMuted
        setIsMuted(nextMuted)

        if (!nextMuted && video.paused) {
            void video.play().catch(() => undefined)
        }
    }

    useEffect(() => {
        setCountdown(getCountdown())
        const timer = window.setInterval(() => setCountdown(getCountdown()), 1000)
        return () => window.clearInterval(timer)
    }, [])

    useEffect(() => {
        const mobileMedia = window.matchMedia('(max-width: 767px)')

        const syncResponsiveVideo = () => {
            const video = videoRef.current
            if (!video) return

            const nextSource = mobileMedia.matches
                ? '/landingVideoMobile.mp4'
                : '/landingVideoNew.mp4'

            if (video.dataset.source === nextSource) return

            video.pause()
            video.src = nextSource
            video.dataset.source = nextSource
            video.load()
            void video.play().catch(() => undefined)
        }

        syncResponsiveVideo()
        window.addEventListener('load', syncResponsiveVideo)
        window.addEventListener('pageshow', syncResponsiveVideo)
        mobileMedia.addEventListener('change', syncResponsiveVideo)

        return () => {
            window.removeEventListener('load', syncResponsiveVideo)
            window.removeEventListener('pageshow', syncResponsiveVideo)
            mobileMedia.removeEventListener('change', syncResponsiveVideo)
        }
    }, [])

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        })

        const raf = (time: number) => lenis.raf(time * 1000)

        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        const hero = heroRef.current
        const video = videoRef.current
        const visibilityObserver = hero && video
            ? new IntersectionObserver(([entry]) => {
                if (entry.intersectionRatio === 0) {
                    video.pause()
                    video.currentTime = 0
                } else if (video.paused) {
                    void video.play().catch(() => undefined)
                }
            }, { threshold: [0] })
            : null

        if (visibilityObserver && hero) visibilityObserver.observe(hero)

        return () => {
            visibilityObserver?.disconnect()
            lenis.off('scroll', ScrollTrigger.update)
            gsap.ticker.remove(raf)
            lenis.destroy()
        }
    }, [])

    return (
        <div id="top" className="min-h-screen w-full overflow-x-clip bg-zinc-950 text-white">
            {/* hero section starts */}
            <StickyBar overlay />
            <section ref={heroRef} className="relative flex h-[100svh] min-h-[28rem] w-full items-center justify-center overflow-hidden sm:h-screen">
                <video
                    ref={videoRef}
                    className="absolute z-[1] min-h-full w-auto min-w-full object-cover"
                    src="/landingVideoNew.mp4"
                    data-source="/landingVideoNew.mp4"
                    preload="auto"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                />
                <div className="absolute inset-0 z-10 bg-black/40" />
                <div className="pointer-events-none absolute left-0 top-0 z-[15] h-full w-full bg-gradient-to-br from-black/20 via-black/5 to-transparent" aria-hidden="true" />
                <div className="absolute left-4 top-5 z-20 flex flex-col items-start sm:left-8 sm:top-8">
                    <button
                        type="button"
                        onClick={toggleAudio}
                        className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-amber-200/80"
                        aria-label={isMuted ? 'Play video audio' : 'Mute video audio'}
                        aria-pressed={!isMuted}
                        title={isMuted ? 'Play audio' : 'Mute audio'}
                    >
                        {isMuted ? (
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                                <path d="m19 9-6 6m0-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                        ) : (
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                        )}
                    </button>
                    <div className="w-24 sm:w-32 md:w-36 lg:w-40">
                        <img src={logo.src} alt="NutriBlend Health" className="h-auto w-full object-contain" />
                    </div>
                </div>
                {promotionalProducts.length > 0 && (
                    <aside aria-label="Featured Shopify offers" className="absolute left-4 right-4 top-1/2 z-20 max-w-md -translate-y-1/2 rounded-2xl border border-white/20 bg-stone-950/75 p-4 text-white shadow-2xl backdrop-blur-md sm:left-8 sm:right-auto sm:p-5">
                        <p className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-emerald-200">Shopify offers · Featured</p>
                        <h2 className="mt-2 text-xl font-bold leading-tight sm:text-2xl">
                            Save up to {promotionalProducts[0].promotion.savingsPercent}% on {promotionalProducts[0].product.title}
                        </h2>
                        <p className="mt-2 text-sm text-white/85">
                            {formatMoney(promotionalProducts[0].promotion.price, promotionalProducts[0].promotion.variant.price.currencyCode)}
                            <span className="ml-2 text-white/60 line-through">
                                {formatMoney(promotionalProducts[0].promotion.compareAtPrice, promotionalProducts[0].promotion.variant.price.currencyCode)}
                            </span>
                        </p>
                        <div className="mt-4 space-y-2 border-t border-white/15 pt-3 text-xs leading-relaxed text-white/80">
                            <p><span className="font-bold text-white">How to use:</span> Choose an available option marked “Save” and add it to your basket. This listed sale price is applied automatically; no code is needed.</p>
                            <p><span className="font-bold text-white">When eligible:</span> While an eligible, discounted variant is available. Stock and final pricing are confirmed by Shopify at checkout; other discounts may have separate terms.</p>
                        </div>
                        <Link href="#featured-promotions" className="mt-4 inline-flex items-center rounded-full bg-emerald-300 px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-stone-950 transition-colors hover:bg-white">
                            View featured offers
                        </Link>
                    </aside>
                )}
                <div className="absolute bottom-8 right-4 z-20 flex items-center justify-end px-0 sm:bottom-10 sm:right-8">
                    <img
                        src="/scroll-down-icon.png"
                        alt=""
                        aria-hidden="true"
                        className="h-14 w-14 animate-bounce opacity-80 brightness-0 invert"
                    />
                </div>
            </section>
            <section className="relative z-20 flex w-full items-center justify-center overflow-hidden bg-[#f4f7ef] px-5 py-10 sm:px-8 sm:py-14 h-[100vh]">
                <div
                    aria-hidden="true"
                    className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-[#dce8ce]/80 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="absolute -bottom-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-[#e9dcb9]/60 blur-3xl"
                />

                <aside
                    aria-label="New website launch announcement"
                    className="relative w-full max-w-3xl rounded-[2rem] border border-white/80 bg-white/75 px-6 py-8 text-center shadow-[0_24px_80px_rgba(52,78,43,0.12)] backdrop-blur-xl sm:px-12 sm:py-10"
                >
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#71895d] sm:text-sm">
                        Coming soon
                    </p>
                    <h2 className="mx-auto mt-3 max-w-xl text-3xl font-bold leading-tight text-[#253727] sm:text-5xl">
                        We&apos;re opening something new
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#63705f] sm:text-base">
                        NutriBlend is growing with new features and a refreshed experience.
                        Discover what&apos;s next on 15 December 2026.
                    </p>

                    <div className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-2 sm:gap-4">
                        {[
                            ['Days', countdown?.days ?? '--'],
                            ['Hours', countdown?.hours ?? '--'],
                            ['Minutes', countdown?.minutes ?? '--'],
                            ['Seconds', countdown?.seconds ?? '--'],
                        ].map(([label, value]) => (
                            <div
                                key={String(label)}
                                className="flex min-w-0 flex-1 flex-col items-center rounded-2xl border border-[#dde6d4] bg-[#f8faf5] px-2 py-4 sm:px-5 sm:py-5"
                            >
                                <span className="text-2xl font-bold tabular-nums text-[#344b2f] sm:text-4xl">
                                    {String(value).padStart(2, '0')}
                                </span>
                                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#87937f] sm:text-xs">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#344b2f] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(52,75,47,0.18)] sm:text-base">
                        <span className="h-2 w-2 rounded-full bg-[#b9d395]" />
                        Opening 15 December 2026
                    </div>
                </aside>
            </section>
            <section className="flex min-h-screen items-center border-y border-white/10 bg-[#fff1eb] px-6 py-16 text-stone-950 sm:px-10 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 max-w-xl xl:max-w-none">
                        <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-emerald-800">Why NutriBlend</p>
                        <h2 className="mt-3 break-words text-balance text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl xl:whitespace-nowrap">Clear choices for everyday wellbeing.</h2>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3 md:gap-10">
                        <div className="border-t border-stone-950/20 pt-4">
                            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-800">01 / Guided by evidence</p>
                            <h3 className="mt-3 text-xl font-bold tracking-tight">Evidence-led insight. Everyday confidence.</h3>
                            <p className="mt-2 max-w-sm text-justify text-sm leading-relaxed text-stone-700">Thoughtfully researched information, grounded in scientific evidence, to help you make informed choices about your health and wellbeing.</p>
                        </div>
                        <div className="border-t border-stone-950/20 pt-4">
                            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-800">02 / Powered by AI</p>
                            <h3 className="mt-3 text-xl font-bold tracking-tight">Intelligent support. Human judgement.</h3>
                            <p className="mt-2 max-w-sm text-justify text-sm leading-relaxed text-stone-700">Wellbeing should feel clearer, not more confusing. Our clinical perspective brings thoughtful scrutiny of the evidence and plain-speaking information, helping you make informed choices for your everyday wellbeing.</p>
                        </div>
                        <div className="border-t border-stone-950/20 pt-4">
                            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-800">03 / Backed by care</p>
                            <h3 className="mt-3 text-xl font-bold tracking-tight">Support that listens.</h3>
                            <p className="mt-2 max-w-sm text-justify text-sm leading-relaxed text-stone-700">We listen to your needs, set clear response times, and follow through on your concerns. Your satisfaction is our responsibility.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#f2eee5] text-stone-950" id="products">
                <div className="px-6 pb-12 pt-12 sm:px-10 sm:pb-16 sm:pt-20">
                    <div className="mx-auto max-w-7xl">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">The NutriBlend collection</p>
                        <h2 className="mt-4 break-words text-balance text-[clamp(1.65rem,3.6vw,3.3rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] sm:whitespace-nowrap">Find your daily ritual.</h2>
                        {/* <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600">Thoughtfully selected nutritional and herbal products, made to bring more intention to the way you feel every day.</p> */}
                        <label className="mt-8 flex max-w-md items-center gap-3 border-b border-stone-900/25 pb-3 text-sm text-stone-500">
                            <span className="sr-only">Search products</span>
                            <input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search products" className="w-full bg-transparent outline-none placeholder:text-stone-400" />
                        </label>
                    </div>
                </div>
                {promotionalProducts.length > 0 && (
                <section id="featured-promotions" aria-label="Active Shopify promotions" className="mx-auto max-w-7xl px-6 pb-12 sm:px-10">
                    <div className="rounded-[2rem] bg-stone-950 p-6 text-white sm:p-8">
                        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-300">Shopify offers</p>
                                <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight sm:text-3xl">Featured promotions</h3>
                            </div>
                            <span className="text-xs text-stone-300">Live sale pricing from Shopify</span>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {promotionalProducts.map(({ product, promotion }) => (
                                <Link key={product.id} href={`/product/${product.handle}/`} className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.12]">
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/10 p-2">
                                        {(promotion.variant.image || product.featuredImage) && (
                                            <img src={(promotion.variant.image || product.featuredImage)?.url} alt="" className="h-full w-full object-contain" />
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <span className="inline-flex rounded-full bg-emerald-400/15 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-emerald-200">Save {promotion.savingsPercent}%</span>
                                        <h4 className="mt-2 truncate font-bold group-hover:text-emerald-200">{product.title}</h4>
                                        <p className="mt-1 text-sm">
                                            <span className="font-bold">{formatMoney(promotion.price, promotion.variant.price.currencyCode)}</span>
                                            <span className="ml-2 text-stone-400 line-through">{formatMoney(promotion.compareAtPrice, promotion.variant.price.currencyCode)}</span>
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
                )}
                <ProductSection  title="Multivitamins, minerals & supplements" products={launchProducts} />
                <ProductSection  title="Herbal products" products={herbalProducts} />
                {normalizedSearch && launchProducts.length === 0 && herbalProducts.length === 0 && <p className="px-6 py-16 text-center text-sm text-stone-500 sm:px-10">No products found. Try another search.</p>}
            </section>

            <Footer />
        </div>
    )
}
