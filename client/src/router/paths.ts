export const paths = {
  home: "/",

  shop: {
    root: "/shop",
    newArrivals: "/shop?new=true&sort=newest",
    sneakers: "/shop?category=sneakers",
    clothing: "/shop?category=clothing",
    accessories: "/shop?category=accessories",
  },

  product: {
    details: (slug: string) => `/products/${encodeURIComponent(slug)}`,
  },

  wishlist: "/wishlist",
  cart: "/cart",
  checkout: "/checkout",

  auth: {
    login: "/login",
    register: "/register",
  },

  account: {
    root: "/account",
    orders: "/account/orders",
    orderDetails: (orderId: string) =>
      `/account/orders/${encodeURIComponent(orderId)}`,
  },
  info: {
    delivery: "/delivery",
    returns: "/returns",
    sizeGuide: "/size-guide",
    contact: "/contact",
    privacy: "/privacy",
    terms: "/terms",
    cookies: "/cookies",
  },
} as const;

export const routePaths = {
  shop: "shop",
  product: "products/:slug",

  wishlist: "wishlist",
  cart: "cart",
  checkout: "checkout",

  login: "login",
  register: "register",

  account: "account",
  orders: "account/orders",
  orderDetails: "account/orders/:orderId",
  delivery: "delivery",
  returns: "returns",
  sizeGuide: "size-guide",
  contact: "contact",
  privacy: "privacy",
  terms: "terms",
  cookies: "cookies",

  notFound: "*",
} as const;
