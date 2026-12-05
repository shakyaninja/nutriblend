import React from 'react';
import { Tag } from 'lucide-react';

interface CartSummaryProps {
    subtotal: number;
    vat: number;
    shipping: number | string;
    total: number;
    discount?: number;
    currency?: string;
}

const CartSummary: React.FC<CartSummaryProps> = ({
    subtotal,
    vat,
    shipping,
    total,
    discount = 0,
    currency = '£',
}) => {
    return (
        <div className="space-y-5 rounded-[2rem] border border-stone-900/10 bg-white/55 p-6 sm:p-8">
            {/* Subtotal */}
            <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">Sub total</span>
                <span className="font-bold text-stone-950">
                    {currency}{subtotal.toFixed(2)}
                </span>
            </div>

            {/* Discount */}
            {discount > 0 && (
                <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 font-bold text-emerald-800">
                        <Tag size={14} />
                        Discount
                    </span>
                    <span className="font-bold text-emerald-800">
                        -{currency}{discount.toFixed(2)}
                    </span>
                </div>
            )}

            {/* VAT */}
            <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">VAT (included)</span>
                <span className="font-bold text-stone-950">
                    {currency}{vat.toFixed(2)}
                </span>
            </div>

            {/* Delivery charge */}
            <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">Delivery charge</span>
                <span className="font-bold text-stone-950">
                    {typeof shipping === 'number'
                        ? (shipping === 0 ? 'FREE' : `${currency}${shipping.toFixed(2)}`)
                        : shipping
                    }
                </span>
            </div>

            {/* Divider + Total */}
            <div className="border-t border-stone-900/15 pt-5">
                <div className="flex items-center justify-between text-xl">
                    <span className="font-bold text-stone-950">Total</span>
                    <span className="font-bold text-stone-950">
                        {currency}{total.toFixed(2)}
                    </span>
                </div>
                {discount > 0 && (
                    <p className="mt-2 text-right text-xs text-emerald-800">
                        You&apos;re saving {currency}{discount.toFixed(2)} on this order!
                    </p>
                )}
            </div>
        </div>
    );
};

export default CartSummary;
