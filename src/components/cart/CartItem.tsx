import React from 'react';
import Image from 'next/image';
import { Minus, Plus, Tag, X } from 'lucide-react';
import { PROMO_CONFIG } from '@/config/promoConfig';

interface CartItemProps {
    item: {
        id: string;
        title: string;
        productTitle: string;
        sku?: string;
        price: number;
        compareAtPrice?: number | null;
        discountedUnitPrice?: number;
        shopifyDiscounts?: Array<{ label: string; amount: number; currency: string }>;
        currency: string;
        quantity: number;
        image?: string;
    };
    onUpdateQuantity: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
    const handleIncrement = () => {
        onUpdateQuantity(item.id, item.quantity + 1);
    };

    const handleDecrement = () => {
        if (item.quantity > 1) {
            onUpdateQuantity(item.id, item.quantity - 1);
        } else {
            onRemove(item.id);
        }
    };

    // --- Unified Discount Logic ---
    const hasNativeDiscount = !!(item.compareAtPrice && item.compareAtPrice > item.price);
    const hasShopifyDiscount = Boolean(item.shopifyDiscounts?.length);
    const hasFallbackPromo = PROMO_CONFIG.ENABLE_SITEWIDE_PROMO && !hasNativeDiscount && !hasShopifyDiscount;

    // The "original" price to show as strikethrough
    const shownOriginalPrice = hasNativeDiscount ? item.compareAtPrice! : item.price;

    // The "actual" sale price for this item
    const discountedPrice = hasNativeDiscount
        ? item.discountedUnitPrice ?? item.price
        : hasShopifyDiscount
            ? item.discountedUnitPrice ?? item.price
            : hasFallbackPromo
            ? parseFloat((item.price * (1 - PROMO_CONFIG.PROMO_RATE)).toFixed(2))
            : item.price;

    const savingsPerUnit = shownOriginalPrice - discountedPrice;
    const savingsPct = Math.round((savingsPerUnit / shownOriginalPrice) * 100);

    const discountedLineTotal = discountedPrice * item.quantity;
    const originalLineTotal = shownOriginalPrice * item.quantity;

    const displayTitle = item.title === 'Default Title'
        ? item.productTitle
        : `${item.productTitle} - ${item.title}`;

    return (
        <div className="grid grid-cols-[auto_4.5rem_minmax(0,1fr)] items-center gap-4 border-b border-stone-900/10 py-6 last:border-b-0 sm:grid-cols-[auto_5rem_minmax(0,1fr)_auto_auto]">
            {/* Remove Button */}
            <button
                onClick={() => onRemove(item.id)}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-stone-900/15 text-stone-500 transition-colors hover:border-stone-950 hover:text-stone-950"
                aria-label={`Remove ${displayTitle} from cart`}
                title="Remove item"
            >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Product Image */}
            <div className="relative h-[4.5rem] w-[4.5rem] flex-shrink-0 overflow-hidden rounded-2xl bg-stone-900/10 p-2 sm:h-20 sm:w-20">
                {item.image ? (
                    <Image src={item.image} alt={displayTitle} fill className="object-cover" />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <span className="text-xs text-stone-400">No Image</span>
                    </div>
                )}
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
                <h3 className="truncate text-sm font-bold text-stone-950 sm:text-base" title={displayTitle}>
                    {displayTitle}
                </h3>
                {savingsPct > 0 && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-900/10 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-emerald-800">
                        <Tag size={10} />
                        {hasNativeDiscount ? 'SAVE' : 'OFF'} {savingsPct}%&nbsp;·&nbsp;£{(savingsPerUnit * item.quantity).toFixed(2)} off
                    </span>
                )}
            </div>

            {/* Quantity Controls */}
            <div className="col-span-2 flex items-center gap-3 justify-self-end sm:col-span-1 sm:justify-self-auto">
                <button
                    onClick={handleDecrement}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-900/20 transition-colors hover:bg-stone-950 hover:text-white"
                    aria-label={`Decrease ${displayTitle} quantity`}
                >
                    <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center text-sm font-bold text-stone-950">
                    {item.quantity}
                </span>
                <button
                    onClick={handleIncrement}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-900/20 transition-colors hover:bg-stone-950 hover:text-white"
                    aria-label={`Increase ${displayTitle} quantity`}
                >
                    <Plus className="w-3 h-3" />
                </button>
            </div>

            {/* Price Column */}
            <div className="col-start-3 row-start-1 min-w-[6.5rem] text-right sm:col-start-auto sm:row-start-auto">
                <div className="flex flex-col items-end gap-0.5">
                    <div className="text-xs">
                        {savingsPerUnit > 0 && (
                            <span className="mr-1 text-stone-400 line-through">
                                £{shownOriginalPrice.toFixed(2)}
                            </span>
                        )}
                        <span className={`font-bold ${savingsPerUnit > 0 ? 'text-emerald-800' : 'text-stone-950'}`}>
                            £{discountedPrice.toFixed(2)}
                        </span>
                    </div>
                    <div className="text-base font-bold text-stone-950 sm:text-lg">
                        £{discountedLineTotal.toFixed(2)}
                    </div>
                    {savingsPerUnit > 0 && (
                        <div className="text-xs text-stone-400 line-through">
                            was £{originalLineTotal.toFixed(2)}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartItem;
