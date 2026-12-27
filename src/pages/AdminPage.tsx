import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Boxes,
  FileText,
  Globe,
  LayoutDashboard,
  Megaphone,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Tag,
  Trash2,
  Upload,
  UserCheck,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/assets';
import { formatBDT } from '../data/seed';
import {
  OrderStatus,
  Product,
  ProductArtworkVariant,
  ProductBadge,
  ProductDepartment,
  ProductShade,
} from '../types';
import { ProductArtwork } from '../components/ProductArtwork';

type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'inventory'
  | 'orders'
  | 'customers'
  | 'coupons'
  | 'banners'
  | 'homepage'
  | 'founder'
  | 'seo'
  | 'settings';

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FileText },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'coupons', label: 'Coupons', icon: Tag },
  { id: 'banners', label: 'Announcements', icon: Megaphone },
  { id: 'homepage', label: 'Homepage', icon: LayoutDashboard },
  { id: 'founder', label: 'Founder Page', icon: UserCheck },
  { id: 'seo', label: 'SEO', icon: Globe },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const ORDER_STATUSES: OrderStatus[] = [
  'Pending Confirmation',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const ARTWORK_OPTIONS: Array<{ value: ProductArtworkVariant; label: string }> = [
  { value: 'photo-serum', label: 'Studio Photo: Serum' },
  { value: 'photo-cream', label: 'Studio Photo: Cream' },
  { value: 'photo-cosmetics', label: 'Studio Photo: Cosmetics' },
  { value: 'studio-pump', label: 'Vessel: Cleanser Pump' },
  { value: 'studio-essence', label: 'Vessel: Essence Dropper' },
  { value: 'studio-tube', label: 'Vessel: Sunscreen Tube' },
  { value: 'studio-jar', label: 'Vessel: Frosted Jar' },
  { value: 'studio-blush', label: 'Vessel: Blush Compact' },
  { value: 'studio-foundation', label: 'Vessel: Glow Foundation' },
  { value: 'studio-oil', label: 'Vessel: Lip Oil' },
  { value: 'studio-toner', label: 'Vessel: Gentle Toner' },
  { value: 'studio-gel', label: 'Vessel: Moisture Gel' },
];

export const AdminPage: React.FC = () => {
  const {
    products,
    categories,
    orders,
    coupons,
    siteContent,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    updateOrderStatus,
    addCoupon,
    toggleCoupon,
    deleteCoupon,
    updateSiteContent,
    resetDemoData,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);

  // New shade input inside product modal/form
  const [shadeName, setShadeName] = useState('');
  const [shadeHex, setShadeHex] = useState('#B66B7A');

  // Category creation state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  // Coupon creation state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percent' | 'fixed'>('percent');
  const [newCouponValue, setNewCouponValue] = useState(15);
  const [newCouponMin, setNewCouponMin] = useState(1500);

  // Editable announcements draft
  const [announcementDraft, setAnnouncementDraft] = useState(
    siteContent.announcementMessages.join('\n')
  );
  const [founderBioDraft, setFounderBioDraft] = useState(siteContent.founderBio.join('\n\n'));

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const lowStockCount = useMemo(
    () => products.filter((p) => p.stock <= 25).length,
    [products]
  );

  const customers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; phone: string; district: string; orders: number; spent: number }
    >();
    orders.forEach((o) => {
      const key = o.customer.phone;
      const existing = map.get(key);
      if (existing) {
        existing.orders += 1;
        existing.spent += o.total;
      } else {
        map.set(key, {
          name: o.customer.fullName,
          phone: o.customer.phone,
          district: o.customer.district,
          orders: 1,
          spent: o.total,
        });
      }
    });
    return Array.from(map.values());
  }, [orders]);

  const startNewProduct = () => {
    setIsCreatingProduct(true);
    setEditingProduct({
      id: `prod-${Date.now()}`,
      slug: `gleamine-new-${Date.now().toString().slice(-4)}`,
      name: 'New Gleamine Formula',
      department: 'Skincare',
      category: 'Serums',
      price: 1500,
      badge: 'New',
      size: '30 ml',
      stock: 25,
      shortDescription: 'Thoughtfully crafted luxury beauty essential.',
      description:
        'A refined addition to the Gleamine collection designed for calm, comfortable daily wear.',
      image: ASSETS.serumProduct,
      secondaryImage: ASSETS.scienceTextures,
      artworkVariant: 'studio-essence',
      accentHex: '#8064F5',
      shades: [],
      skinTypes: ['Normal', 'Dry', 'Combination'],
      goals: ['Hydration', 'Radiance'],
      benefits: ['Lightweight everyday texture', 'Smooth layering beneath SPF'],
      keyIngredients: [{ name: 'Niacinamide', role: 'Supports balanced skin luminosity' }],
      howToUse: 'Apply gently to clean skin morning and evening.',
      faqs: [{ q: 'Is it suitable for daily wear?', a: 'Yes, formulated for everyday rituals.' }],
    });
  };

  const handleImageUpload = (file: File | undefined) => {
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        setEditingProduct({ ...editingProduct, image: result });
        showToast('Custom image loaded for preview');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const slug = editingProduct.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const normalized = { ...editingProduct, slug: slug || editingProduct.slug };
    if (isCreatingProduct) {
      addProduct(normalized);
    } else {
      updateProduct(normalized);
    }
    setEditingProduct(null);
    setIsCreatingProduct(false);
  };

  const addShadeToEditing = () => {
    if (!editingProduct || !shadeName.trim()) return;
    const newShade: ProductShade = {
      id: shadeName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: shadeName.trim(),
      hex: shadeHex,
      inStock: true,
    };
    setEditingProduct({
      ...editingProduct,
      shades: [...(editingProduct.shades || []), newShade],
    });
    setShadeName('');
  };

  return (
    <div className="min-h-screen bg-[#F8F7F5] text-[#111111]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E8E7E5] bg-white">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-[12px] font-medium text-[#111111]/70 transition-colors hover:text-[#8064F5]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              Storefront
            </Link>
            <span className="text-[#E8E7E5]">|</span>
            <h1 className="font-serif text-[24px] leading-none text-[#111111]">
              gleam<span className="italic text-[#8064F5]">i</span>ne Admin
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-[11px] font-medium tracking-[0.08em] text-[#111111]/55 uppercase md:inline">
              Local Storage Prototype (Not Production Backend)
            </span>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 border border-[#E8E7E5] bg-white px-3 py-1.5 text-[11px] font-medium text-[#111111]/75 hover:border-[#111111] hover:text-[#111111]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              Reset Data
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="border-b border-[#E8E7E5] bg-white lg:col-span-2 lg:min-h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r">
          <nav className="no-scrollbar flex overflow-x-auto p-3 lg:flex-col lg:gap-0.5 lg:p-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap px-3.5 py-2.5 text-left text-[12px] font-medium transition-colors ${
                    active
                      ? 'bg-[#EAE5FF] text-[#111111]'
                      : 'text-[#111111]/65 hover:bg-[#F8F7F5] hover:text-[#111111]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="p-6 sm:p-8 lg:col-span-10 lg:p-10">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-[34px] text-[#111111]">Dashboard Overview</h2>
                <p className="mt-1 text-[13px] text-[#111111]/60">
                  Live summary derived strictly from this browser’s demo store data.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: 'Demo Order Volume', value: formatBDT(totalRevenue) },
                  { label: 'Total Orders', value: String(orders.length) },
                  { label: 'Active Products', value: String(products.length) },
                  { label: 'Low Stock Items', value: String(lowStockCount) },
                ].map((stat) => (
                  <div key={stat.label} className="border border-[#E8E7E5] bg-white p-6">
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#111111]/50 uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-3 font-serif text-[38px] leading-none tabular-nums text-[#111111]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border border-[#E8E7E5] bg-white p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-serif text-[24px] text-[#111111]">Recent Orders</h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-[12px] font-medium text-[#8064F5] hover:underline"
                  >
                    Manage All Orders →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13px]">
                    <thead className="border-b border-[#E8E7E5] text-[11px] tracking-[0.1em] text-[#111111]/50 uppercase">
                      <tr>
                        <th className="py-3 pr-4">Reference</th>
                        <th className="py-3 pr-4">Customer</th>
                        <th className="py-3 pr-4">District</th>
                        <th className="py-3 pr-4">Total</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EFEC] tabular-nums">
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o.id}>
                          <td className="py-3.5 pr-4 font-medium">{o.reference}</td>
                          <td className="py-3.5 pr-4">{o.customer.fullName}</td>
                          <td className="py-3.5 pr-4 text-[#111111]/65">{o.customer.district}</td>
                          <td className="py-3.5 pr-4 font-medium">{formatBDT(o.total)}</td>
                          <td className="py-3.5 text-[#8064F5]">{o.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-[34px] text-[#111111]">Product Management</h2>
                  <p className="text-[13px] text-[#111111]/60">
                    Changes update the storefront instantly via local storage.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewProduct}
                  className="inline-flex h-11 items-center gap-2 bg-[#111111] px-5 text-[11px] font-medium tracking-[0.14em] text-white uppercase hover:bg-[#8064F5]"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                  Add Product
                </button>
              </div>

              {editingProduct && (
                <form
                  onSubmit={handleSaveProduct}
                  className="border border-[#8064F5] bg-white p-6 sm:p-8"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="font-serif text-[26px] text-[#111111]">
                      {isCreatingProduct ? 'Create Demo Product' : `Edit ${editingProduct.name}`}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsCreatingProduct(false);
                      }}
                      className="text-[12px] text-[#111111]/55 hover:text-[#111111]"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div className="md:col-span-2">
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Product Name
                      </label>
                      <input
                        required
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, name: e.target.value })
                        }
                        className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Department
                      </label>
                      <select
                        value={editingProduct.department}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            department: e.target.value as ProductDepartment,
                          })
                        }
                        className="h-11 w-full border border-[#DCDAD6] bg-white px-3 text-[14px]"
                      >
                        <option value="Skincare">Skincare</option>
                        <option value="Cosmetics">Cosmetics</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Category
                      </label>
                      <input
                        type="text"
                        value={editingProduct.category}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, category: e.target.value })
                        }
                        className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Price (BDT ৳)
                      </label>
                      <input
                        required
                        type="number"
                        min={0}
                        value={editingProduct.price}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            price: Number(e.target.value) || 0,
                          })
                        }
                        className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px] tabular-nums"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Stock Quantity
                      </label>
                      <input
                        required
                        type="number"
                        min={0}
                        value={editingProduct.stock}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            stock: Number(e.target.value) || 0,
                          })
                        }
                        className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px] tabular-nums"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Badge
                      </label>
                      <select
                        value={editingProduct.badge || ''}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            badge: (e.target.value || null) as ProductBadge,
                          })
                        }
                        className="h-11 w-full border border-[#DCDAD6] bg-white px-3 text-[14px]"
                      >
                        <option value="">None</option>
                        <option value="New">New</option>
                        <option value="Bestseller">Bestseller</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Studio Visual Style
                      </label>
                      <select
                        value={editingProduct.artworkVariant}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            artworkVariant: e.target.value as ProductArtworkVariant,
                          })
                        }
                        className="h-11 w-full border border-[#DCDAD6] bg-white px-3 text-[14px]"
                      >
                        {ARTWORK_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Upload Custom Photo
                      </label>
                      <label className="flex h-11 cursor-pointer items-center justify-center gap-2 border border-dashed border-[#8064F5] bg-[#F8F6FF] px-3 text-[12px] font-medium text-[#684CE0]">
                        <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Choose Image
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handleImageUpload(e.target.files?.[0])}
                        />
                      </label>
                    </div>

                    <div className="md:col-span-3">
                      <label className="mb-1.5 block text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Short Description
                      </label>
                      <input
                        type="text"
                        value={editingProduct.shortDescription}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            shortDescription: e.target.value,
                          })
                        }
                        className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                      />
                    </div>

                    {/* Shades Management */}
                    <div className="md:col-span-3 border-t border-[#E8E7E5] pt-4">
                      <p className="mb-3 text-[11px] font-medium tracking-[0.1em] text-[#111111]/60 uppercase">
                        Shades (Optional — for cosmetics)
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {(editingProduct.shades || []).map((s) => (
                          <span
                            key={s.id}
                            className="inline-flex items-center gap-2 border border-[#E8E7E5] px-2.5 py-1 text-[12px]"
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full"
                              style={{ backgroundColor: s.hex }}
                            />
                            {s.name}
                            <button
                              type="button"
                              onClick={() =>
                                setEditingProduct({
                                  ...editingProduct,
                                  shades: (editingProduct.shades || []).filter((x) => x.id !== s.id),
                                })
                              }
                              className="text-[#111111]/40 hover:text-[#111111]"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={shadeName}
                          onChange={(e) => setShadeName(e.target.value)}
                          placeholder="Shade name (e.g. Lilac Silk)"
                          className="h-9 border border-[#DCDAD6] px-3 text-[12px]"
                        />
                        <input
                          type="color"
                          value={shadeHex}
                          onChange={(e) => setShadeHex(e.target.value)}
                          className="h-9 w-11 border border-[#DCDAD6] p-0.5"
                        />
                        <button
                          type="button"
                          onClick={addShadeToEditing}
                          className="h-9 border border-[#111111] px-4 text-[11px] font-medium uppercase hover:bg-[#111111] hover:text-white"
                        >
                          Add Shade
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsCreatingProduct(false);
                      }}
                      className="h-11 border border-[#E8E7E5] px-6 text-[11px] font-medium uppercase"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-11 bg-[#8064F5] px-7 text-[11px] font-medium tracking-[0.14em] text-white uppercase hover:bg-[#684CE0]"
                    >
                      Save Product
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto border border-[#E8E7E5] bg-white">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-[#E8E7E5] text-[11px] tracking-[0.1em] text-[#111111]/50 uppercase">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3">Stock</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EFEC] tabular-nums">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-10 shrink-0 overflow-hidden bg-[#F8F7F5]">
                              <ProductArtwork
                                variant={p.artworkVariant}
                                name={p.name}
                                image={p.image}
                                accentHex={p.accentHex}
                              />
                            </div>
                            <div>
                              <p className="font-medium text-[#111111]">{p.name}</p>
                              <p className="text-[11px] text-[#111111]/50">{p.department}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#111111]/70">{p.category}</td>
                        <td className="px-4 py-3 font-medium">{formatBDT(p.price)}</td>
                        <td className="px-4 py-3">{p.stock}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setIsCreatingProduct(false);
                                setEditingProduct(p);
                              }}
                              className="text-[11px] font-medium tracking-[0.08em] text-[#8064F5] uppercase hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.id)}
                              aria-label={`Delete ${p.name}`}
                              className="text-[#111111]/40 hover:text-[#A63A3A]"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Category Management</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCatName.trim()) return;
                  addCategory({
                    id: `cat-${Date.now()}`,
                    slug: newCatName.trim().toLowerCase().replace(/\s+/g, '-'),
                    name: newCatName.trim(),
                    description: newCatDesc.trim() || 'Curated Gleamine edit.',
                    image: ASSETS.creamProduct,
                    department: 'All',
                    filterKey: newCatName.trim(),
                  });
                  setNewCatName('');
                  setNewCatDesc('');
                }}
                className="flex flex-wrap gap-3 border border-[#E8E7E5] bg-white p-5"
              >
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="New category name"
                  className="h-10 flex-1 min-w-[200px] border border-[#DCDAD6] px-3 text-[13px]"
                />
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Short description"
                  className="h-10 flex-1 min-w-[220px] border border-[#DCDAD6] px-3 text-[13px]"
                />
                <button
                  type="submit"
                  className="h-10 bg-[#111111] px-5 text-[11px] font-medium tracking-[0.12em] text-white uppercase hover:bg-[#8064F5]"
                >
                  Add Category
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-start justify-between border border-[#E8E7E5] bg-white p-5"
                  >
                    <div>
                      <p className="font-serif text-[22px] text-[#111111]">{cat.name}</p>
                      <p className="mt-1 text-[12px] text-[#111111]/60">{cat.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCategory(cat.id)}
                      aria-label={`Delete ${cat.name}`}
                      className="text-[#111111]/35 hover:text-[#A63A3A]"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INVENTORY */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Inventory Control</h2>
              <div className="overflow-x-auto border border-[#E8E7E5] bg-white">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-[#E8E7E5] text-[11px] tracking-[0.1em] text-[#111111]/50 uppercase">
                    <tr>
                      <th className="px-4 py-3">SKU / Name</th>
                      <th className="px-4 py-3">Unit Price</th>
                      <th className="px-4 py-3">Available Units</th>
                      <th className="px-4 py-3">Quick Adjust</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EFEC] tabular-nums">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="px-4 py-3 font-medium">{p.name}</td>
                        <td className="px-4 py-3">{formatBDT(p.price)}</td>
                        <td className="px-4 py-3">
                          <span className={p.stock <= 20 ? 'font-semibold text-[#A63A3A]' : ''}>
                            {p.stock}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateProduct({ ...p, stock: Math.max(0, p.stock - 5) })
                              }
                              className="border border-[#E8E7E5] px-2.5 py-1 text-[11px] hover:border-[#111111]"
                            >
                              -5
                            </button>
                            <button
                              type="button"
                              onClick={() => updateProduct({ ...p, stock: p.stock + 10 })}
                              className="border border-[#E8E7E5] px-2.5 py-1 text-[11px] hover:border-[#8064F5]"
                            >
                              +10
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Orders</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-[#E8E7E5] bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EFEC] pb-4">
                      <div>
                        <p className="text-[15px] font-semibold tabular-nums text-[#111111]">
                          {order.reference}
                        </p>
                        <p className="text-[12px] text-[#111111]/55">
                          {order.customer.fullName} · {order.customer.phone} ·{' '}
                          {order.customer.district}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[14px] font-semibold tabular-nums">
                          {formatBDT(order.total)}
                        </span>
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="border border-[#DCDAD6] bg-white px-3 py-1.5 text-[12px]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <p className="mt-3 text-[12px] text-[#111111]/65">
                      Address: {order.customer.address}
                    </p>
                    <p className="mt-1 text-[12px] text-[#111111]/75">
                      Items:{' '}
                      {order.items
                        .map((i) => `${i.quantity}× ${i.name}${i.shadeName ? ` (${i.shadeName})` : ''}`)
                        .join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Customers</h2>
              <div className="overflow-x-auto border border-[#E8E7E5] bg-white">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-[#E8E7E5] text-[11px] tracking-[0.1em] text-[#111111]/50 uppercase">
                    <tr>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Phone</th>
                      <th className="px-4 py-3">District</th>
                      <th className="px-4 py-3">Orders</th>
                      <th className="px-4 py-3">Total Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EFEC] tabular-nums">
                    {customers.map((c) => (
                      <tr key={c.phone}>
                        <td className="px-4 py-3 font-medium">{c.name}</td>
                        <td className="px-4 py-3">{c.phone}</td>
                        <td className="px-4 py-3">{c.district}</td>
                        <td className="px-4 py-3">{c.orders}</td>
                        <td className="px-4 py-3 font-medium">{formatBDT(c.spent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* COUPONS */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Discount Coupons</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCouponCode.trim()) return;
                  addCoupon({
                    id: `cpn-${Date.now()}`,
                    code: newCouponCode.trim().toUpperCase(),
                    type: newCouponType,
                    value: newCouponValue,
                    minOrder: newCouponMin,
                    active: true,
                    label:
                      newCouponType === 'percent'
                        ? `${newCouponValue}% off orders over ৳${newCouponMin}`
                        : `৳${newCouponValue} off orders over ৳${newCouponMin}`,
                  });
                  setNewCouponCode('');
                }}
                className="flex flex-wrap gap-3 border border-[#E8E7E5] bg-white p-5"
              >
                <input
                  required
                  type="text"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  placeholder="Code (e.g. EID15)"
                  className="h-10 border border-[#DCDAD6] px-3 text-[13px]"
                />
                <select
                  value={newCouponType}
                  onChange={(e) => setNewCouponType(e.target.value as 'percent' | 'fixed')}
                  className="h-10 border border-[#DCDAD6] bg-white px-3 text-[13px]"
                >
                  <option value="percent">Percent (%)</option>
                  <option value="fixed">Fixed (৳)</option>
                </select>
                <input
                  type="number"
                  min={1}
                  value={newCouponValue}
                  onChange={(e) => setNewCouponValue(Number(e.target.value) || 1)}
                  className="h-10 w-24 border border-[#DCDAD6] px-3 text-[13px] tabular-nums"
                />
                <input
                  type="number"
                  min={0}
                  value={newCouponMin}
                  onChange={(e) => setNewCouponMin(Number(e.target.value) || 0)}
                  placeholder="Min order"
                  className="h-10 w-28 border border-[#DCDAD6] px-3 text-[13px] tabular-nums"
                />
                <button
                  type="submit"
                  className="h-10 bg-[#111111] px-5 text-[11px] font-medium tracking-[0.12em] text-white uppercase hover:bg-[#8064F5]"
                >
                  Create Coupon
                </button>
              </form>

              <div className="divide-y divide-[#E8E7E5] border border-[#E8E7E5] bg-white">
                {coupons.map((c) => (
                  <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div>
                      <p className="text-[14px] font-semibold tracking-[0.06em]">{c.code}</p>
                      <p className="text-[12px] text-[#111111]/60">{c.label}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleCoupon(c.id)}
                        className={`text-[11px] font-medium uppercase ${
                          c.active ? 'text-[#8064F5]' : 'text-[#111111]/40'
                        }`}
                      >
                        {c.active ? 'Active' : 'Paused'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCoupon(c.id)}
                        aria-label={`Delete ${c.code}`}
                        className="text-[#111111]/35 hover:text-[#A63A3A]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ANNOUNCEMENTS / BANNERS */}
          {activeTab === 'banners' && (
            <div className="max-w-2xl space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Announcement Banner</h2>
              <div className="border border-[#E8E7E5] bg-white p-6 space-y-4">
                <label className="block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                  Rotating Messages (one per line)
                </label>
                <textarea
                  rows={4}
                  value={announcementDraft}
                  onChange={(e) => setAnnouncementDraft(e.target.value)}
                  className="w-full border border-[#DCDAD6] p-3 text-[13px]"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSiteContent({
                      announcementMessages: announcementDraft
                        .split('\n')
                        .map((l) => l.trim())
                        .filter(Boolean),
                    })
                  }
                  className="h-11 bg-[#111111] px-6 text-[11px] font-medium tracking-[0.14em] text-white uppercase hover:bg-[#8064F5]"
                >
                  Save Announcements
                </button>
              </div>
            </div>
          )}

          {/* HOMEPAGE CONTENT */}
          {activeTab === 'homepage' && (
            <div className="max-w-2xl space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Homepage Content</h2>
              <div className="border border-[#E8E7E5] bg-white p-6 space-y-5">
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Hero Eyebrow
                  </label>
                  <input
                    type="text"
                    value={siteContent.heroEyebrow}
                    onChange={(e) => updateSiteContent({ heroEyebrow: e.target.value })}
                    className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Hero Headline Line 1
                  </label>
                  <input
                    type="text"
                    value={siteContent.heroHeadlineLine1}
                    onChange={(e) => updateSiteContent({ heroHeadlineLine1: e.target.value })}
                    className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Hero Supporting Text
                  </label>
                  <textarea
                    rows={3}
                    value={siteContent.heroSubtitle}
                    onChange={(e) => updateSiteContent({ heroSubtitle: e.target.value })}
                    className="w-full border border-[#DCDAD6] p-3 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Brand Statement
                  </label>
                  <textarea
                    rows={3}
                    value={siteContent.brandStatement}
                    onChange={(e) => updateSiteContent({ brandStatement: e.target.value })}
                    className="w-full border border-[#DCDAD6] p-3 text-[14px]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* FOUNDER PAGE */}
          {activeTab === 'founder' && (
            <div className="max-w-2xl space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Founder Page Content</h2>
              <div className="border border-[#E8E7E5] bg-white p-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                      Founder Name
                    </label>
                    <input
                      type="text"
                      value={siteContent.founderName}
                      onChange={(e) => updateSiteContent({ founderName: e.target.value })}
                      className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                      Role
                    </label>
                    <input
                      type="text"
                      value={siteContent.founderRole}
                      onChange={(e) => updateSiteContent({ founderRole: e.target.value })}
                      className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Brand Vision
                  </label>
                  <textarea
                    rows={3}
                    value={siteContent.founderVision}
                    onChange={(e) => updateSiteContent({ founderVision: e.target.value })}
                    className="w-full border border-[#DCDAD6] p-3 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Biography Paragraphs (blank line between)
                  </label>
                  <textarea
                    rows={6}
                    value={founderBioDraft}
                    onChange={(e) => setFounderBioDraft(e.target.value)}
                    className="w-full border border-[#DCDAD6] p-3 text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateSiteContent({
                        founderBio: founderBioDraft
                          .split('\n\n')
                          .map((b) => b.trim())
                          .filter(Boolean),
                      })
                    }
                    className="mt-3 h-10 bg-[#111111] px-6 text-[11px] font-medium tracking-[0.14em] text-white uppercase hover:bg-[#8064F5]"
                  >
                    Save Biography
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SEO */}
          {activeTab === 'seo' && (
            <div className="max-w-2xl space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">SEO Settings</h2>
              <div className="border border-[#E8E7E5] bg-white p-6 space-y-5">
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Document Title
                  </label>
                  <input
                    type="text"
                    value={siteContent.seoTitle}
                    onChange={(e) => updateSiteContent({ seoTitle: e.target.value })}
                    className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={siteContent.seoDescription}
                    onChange={(e) => updateSiteContent({ seoDescription: e.target.value })}
                    className="w-full border border-[#DCDAD6] p-3 text-[14px]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-6">
              <h2 className="font-serif text-[34px] text-[#111111]">Storefront Settings</h2>
              <div className="border border-[#E8E7E5] bg-white p-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                      Free Delivery Threshold (৳)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={siteContent.freeDeliveryThreshold}
                      onChange={(e) =>
                        updateSiteContent({
                          freeDeliveryThreshold: Number(e.target.value) || 0,
                        })
                      }
                      className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                      Standard Delivery Fee (৳)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={siteContent.standardDeliveryFee}
                      onChange={(e) =>
                        updateSiteContent({
                          standardDeliveryFee: Number(e.target.value) || 0,
                        })
                      }
                      className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px] tabular-nums"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Concierge Email
                  </label>
                  <input
                    type="email"
                    value={siteContent.contactEmail}
                    onChange={(e) => updateSiteContent({ contactEmail: e.target.value })}
                    className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[#111111]/60 uppercase">
                    Studio Address
                  </label>
                  <input
                    type="text"
                    value={siteContent.contactAddress}
                    onChange={(e) => updateSiteContent({ contactAddress: e.target.value })}
                    className="h-11 w-full border border-[#DCDAD6] px-3 text-[14px]"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
