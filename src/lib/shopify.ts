
const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

// ---------------------------------------------------------------------------
// TYPES
// ---------------------------------------------------------------------------

export type Money = {
  amount: string;
  currencyCode: string;
};

export type Image = {
  url: string;
  altText?: string;
  width?: number;
  height?: number;
};

export type ProductMetafield = {
  namespace: string;
  key: string;
  value: string;
  type: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  price: Money;
  compareAtPrice?: Money | null;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  image?: Image;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  category: string;
  description: string;
  descriptionHtml: string;
  options: { name: string; values: string[] }[];
  priceRange: {
    minVariantPrice: Money;
  };
  featuredImage?: Image;
  images: { edges: { node: Image }[] };
  metafields?: Array<ProductMetafield | null>;
  collections?: { edges: Array<{ node: { handle: string; title: string } }> };
  variants: { edges: { node: ProductVariant }[] };
};

export type CartLine = {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      title: string;
      handle: string;
      featuredImage?: Image;
      collections?: { edges: Array<{ node: { handle: string } }> };
    };
    image?: Image;
    price: Money;
    compareAtPrice?: Money | null;
  };
  cost: {
    totalAmount: Money;
  };
  discountAllocations?: Array<{
    discountedAmount: Money;
    code?: string;
    title?: string;
  }>;
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
    totalTaxAmount: Money;
  };
  lines: {
    edges: {
      node: CartLine;
    }[];
  };
  totalQuantity: number;
};

// ---------------------------------------------------------------------------
// CORE FETCH
// ---------------------------------------------------------------------------

async function ShopifyData(query: string, variables: any = {}) {
  // Silent return/log if creds missing to prevent crash during dev
  if (!domain || !storefrontAccessToken) {
    console.warn("Shopify Credentials missing in .env");
    throw new Error("Missing Shopify Credentials");
  }

  const URL = `https://${domain}/api/2024-01/graphql.json`;

  const options = {
    method: "POST",
    headers: {
      "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
  };

  try {
    const data = await fetch(URL, options).then((response) => response.json());

    if (data.errors) {
      console.error("Shopify GraphQL Error:", data.errors);
      throw new Error(data.errors[0].message);
    }

    return data.data;
  } catch (error) {
    console.error("Shopify Fetch Error:", error);
    throw error;
  }
}

// ---------------------------------------------------------------------------
// CART OPERATIONS
// ---------------------------------------------------------------------------

const CartFragment = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
    totalTaxAmount { amount currencyCode }
  }
  lines(first: 100) {
    edges {
      node {
        id
        quantity
        cost {
          totalAmount { amount currencyCode }
        }
        discountAllocations {
          discountedAmount { amount currencyCode }
          ... on CartCodeDiscountAllocation {
            code
          }
          ... on CartAutomaticDiscountAllocation {
            title
          }
          ... on CartCustomDiscountAllocation {
            title
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            compareAtPrice { amount currencyCode }
            image { url altText width height }
            product {
              title
              handle
              featuredImage { url altText width height }
              collections(first: 10) {
                edges {
                  node { handle }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export async function createCart(): Promise<Cart> {
  const query = `
    mutation cartCreate {
      cartCreate {
        cart {
          ${CartFragment}
        }
      }
    }
  `;
  const response = await ShopifyData(query);
  return response.cartCreate.cart;
}

export async function addToCart(cartId: string, lines: { merchandiseId: string; quantity: number }[]): Promise<Cart> {
  const query = `
    mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ${CartFragment}
        }
      }
    }
  `;
  const response = await ShopifyData(query, { cartId, lines });
  return response.cartLinesAdd.cart;
}

export async function updateCartLines(cartId: string, lines: { id: string; quantity: number }[]): Promise<Cart> {
  const query = `
    mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ${CartFragment}
        }
      }
    }
  `;
  const response = await ShopifyData(query, { cartId, lines });
  return response.cartLinesUpdate.cart;
}

export async function removeCartLines(cartId: string, lineIds: string[]): Promise<Cart> {
  const query = `
    mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ${CartFragment}
        }
      }
    }
  `;
  const response = await ShopifyData(query, { cartId, lineIds });
  return response.cartLinesRemove.cart;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const query = `
    query getCart($cartId: ID!) {
      cart(id: $cartId) {
        ${CartFragment}
      }
    }
  `;
  try {
    const response = await ShopifyData(query, { cartId });
    return response.cart;
  } catch (e) {
    return null;
  }
}

// ---------------------------------------------------------------------------
// PRODUCT OPERATIONS
// ---------------------------------------------------------------------------

const ProductFragment = `
  id
  handle
  title
  description
  descriptionHtml
  options {
    name
    values
  }
  priceRange {
    minVariantPrice { amount currencyCode }
  }
  featuredImage { url altText width height }
  images(first: 20) {
    edges {
      node { url altText width height }
    }
  }
  metafields(identifiers: [
    { namespace: "nutriblend", key: "tagline" }
    { namespace: "nutriblend", key: "category" }
    { namespace: "nutriblend", key: "accent" }
    { namespace: "nutriblend", key: "benefits" }
    { namespace: "nutriblend", key: "details" }
    { namespace: "nutriblend", key: "directions" }
  ]) {
    namespace
    key
    value
    type
  }
  collections(first: 10) {
    edges {
      node {
        id
        title
        handle
      }
    }
  }
  variants(first: 250) {
    edges {
      node {
        id
        title
        availableForSale
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        image { url altText width height }
        selectedOptions { name value }
      }
    }
  }
`;

export async function getAllProducts(): Promise<Product[]> {
  const query = `
    query getProducts {
      products(first: 250) {
        edges {
          node {
            ${ProductFragment}
          }
        }
      }
    }
  `;
  const response = await ShopifyData(query);
  return response.products.edges.map((edge: any) => edge.node);
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const query = `
    query getProductByHandle($handle: String!) {
      productByHandle(handle: $handle) {
        ${ProductFragment}
      }
    }
  `;
  const response = await ShopifyData(query, { handle });
  return response.productByHandle;
}

export async function getCollections(): Promise<{ id: string; title: string; handle: string }[]> {
  const query = `
    query getCollections {
      collections(first: 250) {
        edges {
          node {
            id
            title
            handle
          }
        }
      }
    }
  `;
  const response = await ShopifyData(query);
  return response.collections.edges.map((edge: any) => edge.node);
}
