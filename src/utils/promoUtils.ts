import { PROMO_CONFIG } from '@/config/promoConfig';

export interface PriceDisplay {
    price: number;
    originalPrice: number;
    hasDiscount: boolean;
    isPromo: boolean;
    isRange: boolean;
    savings: number;
    preferredVariation: any;
}

/**
 * Calculates price display information for a product or variation.
 */
export const getPriceDisplay = (product: any, selectedVariation: any = null): PriceDisplay => {
    const { ENABLE_SITEWIDE_PROMO, PROMO_RATE } = PROMO_CONFIG;

    if (selectedVariation) {
        const hasNativeDiscount = !!(selectedVariation.originalPrice && selectedVariation.originalPrice > selectedVariation.price);

        if (hasNativeDiscount) {
            return {
                price: selectedVariation.price,
                originalPrice: selectedVariation.originalPrice!,
                hasDiscount: true,
                isPromo: false,
                isRange: false,
                savings: Math.round(((selectedVariation.originalPrice! - selectedVariation.price) / selectedVariation.originalPrice!) * 100),
                preferredVariation: selectedVariation
            };
        } else if (ENABLE_SITEWIDE_PROMO) {
            // Apply 5% Fallback
            const reducedPrice = parseFloat((selectedVariation.price * (1 - PROMO_RATE)).toFixed(2));
            return {
                price: reducedPrice,
                originalPrice: selectedVariation.price,
                hasDiscount: true,
                isPromo: true,
                isRange: false,
                savings: Math.round(PROMO_RATE * 100),
                preferredVariation: selectedVariation
            };
        } else {
            // No promo, no native discount
            return {
                price: selectedVariation.price,
                originalPrice: selectedVariation.price,
                hasDiscount: false,
                isPromo: false,
                isRange: false,
                savings: 0,
                preferredVariation: selectedVariation
            };
        }
    }

    if (product.variations && product.variations.length > 0) {
        const sorted = [...product.variations].sort((a: any, b: any) => a.price - b.price);
        const lowest = sorted[0];
        const hasNativeDiscount = !!(lowest.originalPrice && lowest.originalPrice > lowest.price);

        if (hasNativeDiscount) {
            return {
                price: lowest.price,
                originalPrice: lowest.originalPrice!,
                hasDiscount: true,
                isPromo: false,
                isRange: product.variations.length > 1,
                savings: Math.round(((lowest.originalPrice! - lowest.price) / lowest.originalPrice!) * 100),
                preferredVariation: lowest
            };
        } else if (ENABLE_SITEWIDE_PROMO) {
            // Apply 5% Fallback
            const reducedPrice = parseFloat((lowest.price * (1 - PROMO_RATE)).toFixed(2));
            return {
                price: reducedPrice,
                originalPrice: lowest.price,
                hasDiscount: true,
                isPromo: true,
                isRange: product.variations.length > 1,
                savings: Math.round(PROMO_RATE * 100),
                preferredVariation: lowest
            };
        } else {
            // No promo, no native discount
            return {
                price: lowest.price,
                originalPrice: lowest.price,
                hasDiscount: false,
                isPromo: false,
                isRange: product.variations.length > 1,
                savings: 0,
                preferredVariation: lowest
            };
        }
    }

    // Fallback for product without variations
    if (ENABLE_SITEWIDE_PROMO) {
        const reducedPrice = parseFloat((product.price * (1 - PROMO_RATE)).toFixed(2));
        return {
            price: reducedPrice,
            originalPrice: product.price,
            hasDiscount: true,
            isPromo: true,
            isRange: false,
            savings: Math.round(PROMO_RATE * 100),
            preferredVariation: null
        };
    }

    return {
        price: product.price,
        originalPrice: product.price,
        hasDiscount: false,
        isPromo: false,
        isRange: false,
        savings: 0,
        preferredVariation: null
    };
};
