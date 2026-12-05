import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { createCart, addToCart, updateCartLines, removeCartLines, getCart, Cart } from '@/lib/shopify'

type CartItem = {
  id: string // CartLine ID (Shopify)
  merchandiseId: string // Variant ID
  title: string
  productTitle: string
  handle: string
  collectionHandles: string[]
  price: number
  compareAtPrice?: number | null // Original price before discount
  discountedUnitPrice?: number
  shopifyDiscounts: Array<{ label: string; amount: number; currency: string }>
  currency: string
  image?: string
  quantity: number
}

type CartContextType = {
  items: CartItem[]
  addItem: (variantId: string, quantity: number) => Promise<boolean>
  removeItem: (lineId: string) => Promise<void>
  updateQuantity: (lineId: string, quantity: number) => Promise<void>
  cartId: string | null
  checkoutUrl: string | null
  totalQuantity: number
  totalAmount: number
  cost: {
    subtotal: number
    tax: number
    total: number
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const STORAGE_KEY_CART_ID = 'nb_shopify_cart_id'
const STORAGE_KEY_CHECKOUT_URL = 'nb_shopify_checkout_url'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [cartId, setCartId] = useState<string | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)
  const [cost, setCost] = useState({ subtotal: 0, tax: 0, total: 0 })

  // Initialize cart from localStorage
  useEffect(() => {
    const initCart = async () => {
      if (typeof window === 'undefined') return
      const storedCartId = localStorage.getItem(STORAGE_KEY_CART_ID)
      if (storedCartId) {
        setCartId(storedCartId)
        const cart = await getCart(storedCartId)
        if (cart) {
          updateCartState(cart)
        } else {
          // Cart expired or not found
          localStorage.removeItem(STORAGE_KEY_CART_ID)
          localStorage.removeItem(STORAGE_KEY_CHECKOUT_URL)
          setCartId(null)
        }
      }
    }
    initCart()
  }, [])

  const updateCartState = (cart: Cart) => {
    if (!cart) return

    setCartId(cart.id)
    setCheckoutUrl(cart.checkoutUrl)

    // safe storage
    localStorage.setItem(STORAGE_KEY_CART_ID, cart.id)
    localStorage.setItem(STORAGE_KEY_CHECKOUT_URL, cart.checkoutUrl)

    // Map lines
    const mappedItems: CartItem[] = cart.lines.edges.map(edge => {
      const compareAtAmount = edge.node.merchandise.compareAtPrice?.amount
      const compareAtPrice = compareAtAmount ? parseFloat(compareAtAmount) : null
      const price = parseFloat(edge.node.merchandise.price.amount)
      return {
        id: edge.node.id,
        merchandiseId: edge.node.merchandise.id,
        title: edge.node.merchandise.title, // Variant Title (e.g. "Small")
        productTitle: edge.node.merchandise.product.title,
        handle: edge.node.merchandise.product.handle,
        collectionHandles: edge.node.merchandise.product.collections?.edges.map(({ node }) => node.handle) || [],
        price,
        compareAtPrice: compareAtPrice && compareAtPrice > price ? compareAtPrice : null,
        discountedUnitPrice: parseFloat(edge.node.cost.totalAmount.amount) / edge.node.quantity,
        shopifyDiscounts: (edge.node.discountAllocations || [])
          .filter(allocation => Number(allocation.discountedAmount.amount) > 0)
          .map(allocation => ({
            label: allocation.title || allocation.code || 'Shopify discount',
            amount: Number(allocation.discountedAmount.amount),
            currency: allocation.discountedAmount.currencyCode,
          })),
        currency: edge.node.merchandise.price.currencyCode,
        image: edge.node.merchandise.image?.url || edge.node.merchandise.product.featuredImage?.url,
        quantity: edge.node.quantity
      }
    })

    setItems(mappedItems)
    setCost({
      subtotal: parseFloat(cart.cost.subtotalAmount.amount),
      tax: parseFloat(cart.cost.totalTaxAmount?.amount || '0'),
      total: parseFloat(cart.cost.totalAmount.amount)
    })
  }

  const addItem = async (variantId: string, quantity: number): Promise<boolean> => {
    try {
      let cart: Cart;
      if (!cartId) {
        cart = await createCart()
        cart = await addToCart(cart.id, [{ merchandiseId: variantId, quantity }])
      } else {
        cart = await addToCart(cartId, [{ merchandiseId: variantId, quantity }])
      }
      updateCartState(cart)
      toast.success("Added to cart")
      return true
    } catch (error) {
      console.error("Error adding to cart", error)
      toast.error("Failed to add to cart")
      return false
    }
  }

  const removeItem = async (lineId: string) => {
    if (!cartId) return
    try {
      const cart = await removeCartLines(cartId, [lineId])
      updateCartState(cart)
      toast.success("Removed from cart")
    } catch (error) {
      console.error("Error removing item", error)
      toast.error("Failed to remove item")
    }
  }

  const updateQuantity = async (lineId: string, quantity: number) => {
    if (!cartId) return
    try {
      const cart = await updateCartLines(cartId, [{ id: lineId, quantity }])
      updateCartState(cart)
    } catch (error) {
      console.error("Error updating quantity", error)
      toast.error("Failed to update quantity")
    }
  }

  const totalQuantity = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const totalAmount = cost.total

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    cartId,
    checkoutUrl,
    totalQuantity,
    totalAmount,
    cost
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) throw new Error('useCart must be used within a CartProvider')
  return context
}