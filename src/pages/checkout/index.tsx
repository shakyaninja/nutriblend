import { useEffect } from 'react';
import type { GetStaticProps } from 'next';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/router';
import { ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import ShopifyPromotions from '@/components/cart/ShopifyPromotions';
import RelatedProductOffers from '@/components/cart/RelatedProductOffers';
import { getAllProducts, type Product } from '@/lib/shopify';

interface CheckoutPageProps {
    promotionalProducts: Product[];
}

export default function CheckoutPage({ promotionalProducts }: CheckoutPageProps) {
    const { checkoutUrl, items } = useCart();
    const router = useRouter();

    useEffect(() => {
        if (items.length === 0) {
            router.replace('/cart');
        }
    }, [items.length, router]);

    return (
        <main className="min-h-screen bg-[#f2eee5] px-6 py-12 text-stone-950 sm:px-10 sm:py-20">
            <div className="mx-auto max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">Secure checkout</p>
                <h1 className="mt-4 text-4xl font-bold uppercase tracking-tight sm:text-5xl">Review your offers.</h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600">
                    These Shopify promotions are associated with your cart. Shopify confirms final eligibility and pricing at checkout.
                </p>

                <div className="mt-8 rounded-[2rem] border border-stone-900/10 bg-white/50 p-5 sm:p-8">
                    <RelatedProductOffers products={promotionalProducts} cartItems={items} />
                    <ShopifyPromotions items={items} />
                    <h2 className="text-lg font-bold">Your items</h2>
                    <ul className="mt-4 divide-y divide-stone-900/10">
                        {items.map((item) => (
                            <li key={item.id} className="flex items-center justify-between gap-4 py-4">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">{item.productTitle}{item.title !== 'Default Title' ? ` · ${item.title}` : ''}</p>
                                    <p className="mt-1 text-xs text-stone-500">Quantity: {item.quantity}</p>
                                </div>
                                <p className="shrink-0 text-sm font-bold">
                                    {new Intl.NumberFormat('en-GB', { style: 'currency', currency: item.currency }).format((item.discountedUnitPrice ?? item.price) * item.quantity)}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        onClick={() => {
                            if (checkoutUrl) window.location.href = checkoutUrl;
                        }}
                        disabled={!checkoutUrl || items.length === 0}
                        className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-stone-950 px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60"
                    >
                        {!checkoutUrl ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                        {checkoutUrl ? 'Continue to secure Shopify checkout' : 'Preparing secure checkout'}
                        {checkoutUrl && <ArrowRight className="h-4 w-4" />}
                    </button>
                </div>
                <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
                    <Link href="/cart/" className="font-semibold text-stone-600 underline underline-offset-4 hover:text-stone-950">Back to cart</Link>
                    <Link href="/returns-and-refunds/" className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900">Returns and Refund Policy</Link>
                </div>
            </div>
        </main>
    );
}

export const getStaticProps: GetStaticProps<CheckoutPageProps> = async () => {
    try {
        return {
            props: { promotionalProducts: await getAllProducts() },
        };
    } catch (error) {
        console.error('Unable to load Shopify products for checkout offers:', error);
        return { props: { promotionalProducts: [] } };
    }
};
