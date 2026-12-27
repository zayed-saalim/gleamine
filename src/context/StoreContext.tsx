import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  Category,
  Coupon,
  Order,
  OrderCustomer,
  OrderStatus,
  Product,
  ProductShade,
  SiteContent,
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SITE_CONTENT,
} from '../data/seed';

const STORAGE_KEYS = {
  products: 'gleamine_products_v2',
  categories: 'gleamine_categories_v2',
  cart: 'gleamine_cart_v2',
  wishlist: 'gleamine_wishlist_v2',
  orders: 'gleamine_orders_v2',
  coupons: 'gleamine_coupons_v2',
  content: 'gleamine_site_content_v2',
  appliedCoupon: 'gleamine_coupon_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

interface ToastState {
  id: number;
  message: string;
}

interface StoreContextValue {
  products: Product[];
  categories: Category[];
  coupons: Coupon[];
  orders: Order[];
  siteContent: SiteContent;
  cart: CartItem[];
  wishlist: string[];
  appliedCouponCode: string | null;

  // Derived cart totals
  bagCount: number;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  remainingForFreeDelivery: number;
  freeDeliveryProgress: number;

  // UI Overlay state
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toast: ToastState | null;
  showToast: (message: string) => void;

  // Cart actions
  addToBag: (product: Product, quantity?: number, shade?: ProductShade, openDrawer?: boolean) => void;
  updateCartQuantity: (itemKey: string, delta: number) => void;
  removeFromBag: (itemKey: string) => void;
  clearBag: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist actions
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Order actions
  placeOrder: (customer: OrderCustomer) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Admin CRUD actions
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (category: Category) => void;
  deleteCategory: (categoryId: string) => void;
  addCoupon: (coupon: Coupon) => void;
  toggleCoupon: (couponId: string) => void;
  deleteCoupon: (couponId: string) => void;
  updateSiteContent: (patch: Partial<SiteContent>) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    readStorage(STORAGE_KEYS.categories, INITIAL_CATEGORIES)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    readStorage(STORAGE_KEYS.coupons, INITIAL_COUPONS)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    readStorage(STORAGE_KEYS.content, INITIAL_SITE_CONTENT)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, ['prod-radiance-serum'])
  );
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.appliedCoupon, null)
  );

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => writeStorage(STORAGE_KEYS.products, products), [products]);
  useEffect(() => writeStorage(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => writeStorage(STORAGE_KEYS.coupons, coupons), [coupons]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.content, siteContent), [siteContent]);
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.appliedCoupon, appliedCouponCode), [appliedCouponCode]);

  // Keep document title & meta description synced with editable SEO settings
  useEffect(() => {
    document.title = siteContent.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', siteContent.seoDescription);
    }
  }, [siteContent.seoTitle, siteContent.seoDescription]);

  const showToast = (message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2800);
  };

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const activeCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = coupons.find(
      (c) => c.active && c.code.toUpperCase() === appliedCouponCode.toUpperCase()
    );
    if (!found || subtotal < found.minOrder) return null;
    return found;
  }, [appliedCouponCode, coupons, subtotal]);

  const discount = useMemo(() => {
    if (!activeCoupon) return 0;
    if (activeCoupon.type === 'percent') {
      return Math.round((subtotal * activeCoupon.value) / 100);
    }
    return Math.min(subtotal, activeCoupon.value);
  }, [activeCoupon, subtotal]);

  const afterDiscount = Math.max(0, subtotal - discount);
  const threshold = siteContent.freeDeliveryThreshold || 2500;
  const remainingForFreeDelivery = Math.max(0, threshold - subtotal);
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / threshold) * 100));
  const deliveryCharge =
    cart.length === 0 || subtotal >= threshold ? 0 : siteContent.standardDeliveryFee || 120;
  const total = afterDiscount + deliveryCharge;

  const addToBag = (
    product: Product,
    quantity = 1,
    shade?: ProductShade,
    openDrawer = true
  ) => {
    const chosenShade = shade || product.shades?.find((s) => s.inStock);
    const key = `${product.id}::${chosenShade?.id ?? 'default'}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? { ...i, quantity: Math.min(product.stock || 99, i.quantity + quantity) }
            : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          slug: product.slug,
          image: product.image,
          artworkVariant: product.artworkVariant,
          accentHex: chosenShade?.hex || product.accentHex,
          price: product.price,
          size: product.size,
          shadeId: chosenShade?.id,
          shadeName: chosenShade?.name,
          shadeHex: chosenShade?.hex,
          quantity,
        },
      ];
    });

    if (openDrawer) {
      setIsBagOpen(true);
    } else {
      showToast(`${product.name} added to your bag`);
    }
  };

  const updateCartQuantity = (itemKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBag = (itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const clearBag = () => {
    setCart([]);
    setAppliedCouponCode(null);
  };

  const applyCoupon = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return { ok: false, message: 'Enter a promo code to apply.' };
    const found = coupons.find((c) => c.code.toUpperCase() === trimmed && c.active);
    if (!found) {
      return { ok: false, message: 'That promo code is inactive or invalid.' };
    }
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        message: `Requires a minimum order of ৳${found.minOrder.toLocaleString('en-US')}.`,
      };
    }
    setAppliedCouponCode(found.code.toUpperCase());
    return { ok: true, message: `Code ${found.code.toUpperCase()} applied.` };
  };

  const removeCoupon = () => setAppliedCouponCode(null);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const placeOrder = (customer: OrderCustomer): Order => {
    const randomSuffix = Math.floor(1100 + Math.random() * 8800);
    const reference = `GLM-2026-${randomSuffix}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      reference,
      createdAt: new Date().toISOString(),
      customer,
      items: [...cart],
      subtotal,
      discount,
      couponCode: activeCoupon?.code,
      deliveryCharge,
      total,
      paymentMethod: 'Cash on Delivery',
      status: 'Pending Confirmation',
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update stock levels in prototype catalog
    setProducts((prev) =>
      prev.map((p) => {
        const orderedQty = cart
          .filter((i) => i.productId === p.id)
          .reduce((sum, i) => sum + i.quantity, 0);
        if (!orderedQty) return p;
        return { ...p, stock: Math.max(0, p.stock - orderedQty) };
      })
    );

    clearBag();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Order status updated to ${status}`);
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast(`Added ${product.name}`);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    showToast(`Updated ${product.name}`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setWishlist((prev) => prev.filter((id) => id !== productId));
    showToast('Product removed');
  };

  const addCategory = (category: Category) => {
    setCategories((prev) => [...prev, category]);
    showToast(`Category "${category.name}" added`);
  };

  const deleteCategory = (categoryId: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    showToast('Category removed');
  };

  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [coupon, ...prev]);
    showToast(`Coupon ${coupon.code} created`);
  };

  const toggleCoupon = (couponId: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, active: !c.active } : c))
    );
  };

  const deleteCoupon = (couponId: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== couponId));
  };

  const updateSiteContent = (patch: Partial<SiteContent>) => {
    setSiteContent((prev) => ({ ...prev, ...patch }));
    showToast('Site content saved');
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    setCoupons(INITIAL_COUPONS);
    setOrders(INITIAL_ORDERS);
    setSiteContent(INITIAL_SITE_CONTENT);
    clearBag();
    showToast('Prototype reset to default seed data');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        coupons,
        orders,
        siteContent,
        cart,
        wishlist,
        appliedCouponCode: activeCoupon?.code ?? null,
        bagCount,
        subtotal,
        discount,
        deliveryCharge,
        total,
        remainingForFreeDelivery,
        freeDeliveryProgress,
        isBagOpen,
        setIsBagOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAccountOpen,
        setIsAccountOpen,
        quickViewProduct,
        setQuickViewProduct,
        toast,
        showToast,
        addToBag,
        updateCartQuantity,
        removeFromBag,
        clearBag,
        applyCoupon,
        removeCoupon,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        deleteCategory,
        addCoupon,
        toggleCoupon,
        deleteCoupon,
        updateSiteContent,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
