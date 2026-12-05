import { useState } from 'react';
import type { GetStaticProps } from 'next';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { ShoppingCart, Loader2 } from 'lucide-react';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import toast from 'react-hot-toast';
import StickyBar from '@/components/ui/Stickybar';
import { Footer } from '@/components/ui/Footer';
import { PROMO_CONFIG } from '@/config/promoConfig';
import ShopifyPromotions from '@/components/cart/ShopifyPromotions';
import RelatedProductOffers from '@/components/cart/RelatedProductOffers';
import { getAllProducts, type Product } from '@/lib/shopify';

interface CartPageProps {
  promotionalProducts: Product[];
}

export default function CartPage({ promotionalProducts }: CartPageProps) {
  const { items, removeItem, updateQuantity, cost, checkoutUrl } = useCart();
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleCheckout = () => {
    if (!checkoutUrl) {
      toast.error("Checkout URL not available. Please try refreshing.");
      return;
    }
    setIsRedirecting(true);
    window.location.href = checkoutUrl;
  };

  if (items.length === 0) {
    return (
      <>
        <main className="min-h-screen bg-[#f2eee5] text-stone-950">
          <StickyBar isHome={false} variant="light" />
          <section className="px-6 pb-24 pt-12 sm:px-10 sm:pt-20">
            <div className="mx-auto max-w-7xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">Your selection</p>
              <h1 className="mt-5 max-w-3xl text-[clamp(3.5rem,9vw,8rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em]">Your cart is waiting.</h1>
              <div className="mt-12 max-w-2xl rounded-[2rem] border border-stone-900/10 bg-white/40 p-8 text-center sm:p-14">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-stone-950 text-white">
                  <ShoppingCart className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mt-6 text-2xl font-bold">Your cart is empty.</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">Take a look through our collection and find something that fits your daily ritual.</p>
                <Link href="/product/" className="mt-8 inline-flex rounded-full bg-stone-950 px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-transform hover:-translate-y-1 hover:bg-emerald-900">Shop products</Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  // Delivery is free for every cart (display only).

  // Calculate total discount from Shopify compareAtPrice OR 5% Fallback
  const totalDiscount = items.reduce((sum, item) => {
    const hasNativeDiscount = !!(item.compareAtPrice && item.compareAtPrice > item.price);
    const hasShopifyDiscount = item.shopifyDiscounts.length > 0;
    const shownOriginal = hasNativeDiscount ? item.compareAtPrice! : item.price;
    const hasFallbackPromo = PROMO_CONFIG.ENABLE_SITEWIDE_PROMO && !hasNativeDiscount && !hasShopifyDiscount;
    const actualSalePrice = hasNativeDiscount
      ? item.discountedUnitPrice ?? item.price
      : hasShopifyDiscount
        ? item.discountedUnitPrice ?? item.price
        : hasFallbackPromo
        ? parseFloat((item.price * (1 - PROMO_CONFIG.PROMO_RATE)).toFixed(2))
        : item.price;

    return sum + (shownOriginal - actualSalePrice) * item.quantity;
  }, 0);

  // For display, we want the Original Subtotal (pre-all-discounts)
  const originalSubtotal = items.reduce((sum, item) => {
    const shownOriginal = (item.compareAtPrice && item.compareAtPrice > item.price)
      ? item.compareAtPrice
      : item.price;
    return sum + (shownOriginal * item.quantity);
  }, 0);

  // The actual subtotal after our unified discount logic
  const actualSubtotal = originalSubtotal - totalDiscount;

  const shippingCost = 0;
  const estimatedTotal = actualSubtotal + shippingCost;

  return (
    <>
      <main className="min-h-screen bg-[#f2eee5] text-stone-950">
        <StickyBar isHome={false} variant="light" />
        <section className="px-6 pb-24 pt-12 sm:px-10 sm:pt-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">Your selection</p>
            <div className="mt-5 flex flex-col justify-between gap-6 border-b border-stone-900/15 pb-10 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-[clamp(3.5rem,8vw,7rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em]">Your cart.</h1>
                <p className="mt-5 text-sm leading-relaxed text-stone-600">A considered selection for your everyday wellbeing.</p>
              </div>
              <p className="text-sm text-stone-500">{items.reduce((total, item) => total + item.quantity, 0)} items</p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,0.7fr)]">
              <div className="rounded-[2rem] border border-stone-900/10 bg-white/40 p-5 sm:p-8">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
              </div>

              <div>
                <RelatedProductOffers products={promotionalProducts} cartItems={items} />
                <ShopifyPromotions items={items} />
                <CartSummary
                  subtotal={originalSubtotal}
                  vat={cost.tax}
                  shipping={shippingCost}
                  total={estimatedTotal}
                  discount={totalDiscount}
                  currency="£"
                />

                <Link href="/returns-and-refunds/" className="mt-4 block text-center text-xs font-semibold text-stone-600 underline underline-offset-4 hover:text-emerald-800">
                  Returns and Refund Policy
                </Link>

                <button
                  onClick={handleCheckout}
                  disabled={isRedirecting}
                  className="mt-4 flex w-full items-center justify-center rounded-full bg-stone-950 px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-transform hover:-translate-y-1 hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60"
                >
                  {isRedirecting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Redirecting...</> : 'Proceed to checkout'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps<CartPageProps> = async () => {
  try {
    return {
      props: { promotionalProducts: await getAllProducts() },
    };
  } catch (error) {
    console.error('Unable to load Shopify products for cart offers:', error);
    return { props: { promotionalProducts: [] } };
  }
};