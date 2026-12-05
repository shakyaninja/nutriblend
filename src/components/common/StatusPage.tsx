import Link from 'next/link'
import StickyBar from '@/components/ui/Stickybar'
import { Footer } from '@/components/ui/Footer'
import { ArrowIcon } from '@/components/common/ArrowIcon'

interface StatusPageProps {
    code: string
    eyebrow: string
    title: string
    message: string
}

export function StatusPage({ code, eyebrow, title, message }: StatusPageProps) {
    return (
        <>
            <main className="min-h-screen bg-[#f2eee5] text-stone-950">
                <StickyBar isHome={false} variant="light" />
                <section className="flex min-h-[calc(100vh-4.25rem)] items-center px-6 py-20 sm:px-10 sm:py-28">
                    <div className="mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <p className="text-[clamp(8rem,24vw,20rem)] font-bold leading-[0.7] tracking-[-0.08em] text-emerald-900/15" aria-hidden="true">{code}</p>
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">{eyebrow}</p>
                            <h1 className="mt-5 text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em]">{title}</h1>
                            <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone-600">{message}</p>
                            <div className="mt-9 flex flex-wrap gap-3">
                                <Link href="/" className="group inline-flex items-center gap-4 rounded-full bg-stone-950 px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-transform hover:-translate-y-1 hover:bg-emerald-900">
                                    Back home <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                                </Link>
                                <Link href="/product" className="inline-flex items-center rounded-full border border-stone-900/20 px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-stone-700 transition-colors hover:border-stone-950 hover:bg-white/50 hover:text-stone-950">
                                    Browse products
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
