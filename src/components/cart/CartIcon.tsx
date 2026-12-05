'use client'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { MdShoppingCart } from 'react-icons/md'
import { useEffect, useState } from 'react'

function CartIcon({ variant = 'default' }: { variant?: 'default' | 'light' | 'dark' }) {
  const { totalQuantity } = useCart();
  const [isPulsing, setIsPulsing] = useState(false);
  const iconColor = variant === 'light'
    ? 'text-stone-600 hover:text-stone-950'
    : variant === 'dark'
      ? 'text-white/90 hover:text-white'
      : 'text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400';

  // Trigger pulse animation when quantity changes
  useEffect(() => {
    if (totalQuantity > 0) {
      setIsPulsing(true);
      const timer = setTimeout(() => setIsPulsing(false), 600);
      return () => clearTimeout(timer);
    }
  }, [totalQuantity]);

  return (
    <Link href="/cart" aria-label="Open shopping cart" title="Shopping cart" className="relative inline-flex items-center cursor-pointer group focus:outline-none">
      <MdShoppingCart className={`text-xl transition-colors sm:text-2xl ${iconColor}`} aria-hidden="true" />
      {totalQuantity > 0 && (
        <span
          className={`absolute -right-2 -top-1 bg-emerald-800 text-white rounded-full text-[9px] font-bold px-1.5 py-0.5 min-w-[17px] text-center shadow-sm transition-all ${isPulsing ? 'animate-pulse-scale' : ''
            }`}
        >
          {totalQuantity}
        </span>
      )}

      <style jsx>{`
        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.3);
          }
        }

        .animate-pulse-scale {
          animation: pulse-scale 0.6s ease-in-out;
        }
      `}</style>
    </Link>
  )
}

export default CartIcon


