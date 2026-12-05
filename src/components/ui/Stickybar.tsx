import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import logo from '@/assets/branding/logo.png'
import CartIcon from '@/components/cart/CartIcon'
import { Search } from 'lucide-react'

interface StickyBarProps {
    isHome?: boolean
    variant?: 'dark' | 'light'
    overlay?: boolean
}

export default function StickyBar({ isHome = true, variant = 'dark', overlay = false }: StickyBarProps) {
    const barRef = useRef<HTMLDivElement>(null)
    const pathname = usePathname()
    const [isDocked, setIsDocked] = useState(false)
    const [isPastHero, setIsPastHero] = useState(false)
    const [isNearFooter, setIsNearFooter] = useState(false)
    const [activeHash, setActiveHash] = useState('')

    useEffect(() => {
        let frame = 0

        const updateDockState = () => {
            frame = 0
            const bar = barRef.current
            if (!bar) return

            setIsDocked(overlay ? window.scrollY > 24 : bar.getBoundingClientRect().top <= 0)
            setIsPastHero(overlay && window.scrollY >= window.innerHeight)
            const footer = document.getElementById('contact')
            setIsNearFooter(Boolean(footer && footer.getBoundingClientRect().top <= window.innerHeight - 24))
        }

        const requestUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updateDockState)
        }

        requestUpdate()
        window.addEventListener('scroll', requestUpdate, { passive: true })
        window.addEventListener('resize', requestUpdate)

        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', requestUpdate)
            window.removeEventListener('resize', requestUpdate)
        }
    }, [])

    useEffect(() => {
        const updateHash = () => setActiveHash(window.location.hash)

        updateHash()
        window.addEventListener('hashchange', updateHash)

        return () => window.removeEventListener('hashchange', updateHash)
    }, [pathname])

    const homeHref = isHome ? '#top' : '/'
    const productsHref = '/#products'
    const contactHref = isHome ? '#contact' : '/#contact'
    const isLight = variant === 'light'
    const productsActive = (pathname === '/product' || pathname.startsWith('/product/')) || activeHash === '#products'
    const contactActive = activeHash === '#contact'

    const isLandingIntro = overlay && !isDocked
    const usesDarkText = isLight || (overlay && isPastHero)

    const navLinkClass = (isActive: boolean) => `${isActive ? 'font-bold' : ''} px-2.5 py-1.5 transition-colors sm:px-3 ${usesDarkText ? 'hover:text-stone-950' : 'hover:text-white'} ${isDocked ? `rounded-full ${isActive ? (usesDarkText ? 'bg-stone-900/10' : 'bg-white/15') : usesDarkText ? 'hover:bg-stone-900/10' : 'hover:bg-white/15'}` : ''}`

    return (
        <div
            ref={barRef}
            className={`${overlay ? 'relative -mb-[4.25rem]' : ''} sticky top-0 z-[100] min-h-[4.25rem] w-full transition-colors duration-500 ease-out ${isDocked ? 'bg-transparent px-3 sm:px-6' : isLandingIntro ? 'bg-transparent px-0' : isLight ? 'border-b border-stone-900/10 bg-[#f2eee5]/90 px-0' : 'border-b border-white/10 bg-stone-950/90 px-0'}`}
        >
            <div
                className={`relative mx-auto flex min-h-[4.25rem] items-center gap-3 transition-[max-width,border-radius,background-color,border-color,box-shadow,backdrop-filter,padding,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isLandingIntro ? 'max-w-6xl justify-end px-4 py-3 sm:px-6 sm:py-4' : 'justify-between'} ${usesDarkText ? 'text-stone-950' : 'text-white'} ${isNearFooter ? 'pointer-events-none scale-75 opacity-0' : ''} ${isDocked
                    ? `top-2 max-w-xl -translate-y-0 rounded-full border px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl backdrop-saturate-150 sm:px-4 sm:py-2.5 ${isLight ? 'border-stone-900/15 bg-white/65' : 'border-white/25 bg-white/10'}`
                    : isLandingIntro ? 'top-0 rounded-none border border-transparent bg-transparent shadow-none' : 'top-0 max-w-6xl rounded-none border border-transparent bg-transparent px-4 py-3 shadow-none sm:px-6 sm:py-4'
                    }`}
            >
                <a href={homeHref} aria-label="NutriBlend Health home" className={`${isLandingIntro ? 'hidden' : 'block'} shrink-0 rounded-full p-1 transition-opacity hover:opacity-80`}>
                    <img src={logo.src} alt="NutriBlend Health Logo" className="h-7 w-auto sm:h-8" />
                </a>

                <div className="flex min-w-0 items-center gap-2 sm:gap-4">
                    <nav aria-label="Primary navigation" className="flex min-w-0 items-center gap-1 text-[0.65rem] font-medium sm:gap-2 sm:text-xs">
                        <a href={productsHref} className={navLinkClass(productsActive)}>
                            Products
                        </a>
                        <a href={contactHref} className={navLinkClass(contactActive)}>
                            Contact
                        </a>
                    </nav>
                    <a
                        href="/product/#product-search"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-amber-200/80"
                        aria-label="Search products"
                        title="Search products"
                    >
                        <Search className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <CartIcon variant={usesDarkText ? 'light' : 'dark'} />
                </div>
            </div>
        </div>
    )
}