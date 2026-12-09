import React, { useState, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import {
  IoAdd,
  IoCreateOutline,
  IoTrashOutline,
  IoWarningOutline,
  IoMailOpenOutline,
  IoMailOutline,
} from "react-icons/io5";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import PT1 from "/src/assets/tree1.webp";
import PT2 from "/src/assets/tree2.webp";
import PT3 from "/src/assets/pt3.webp";
import PT4 from "/src/assets/pt4.webp";
import PT5 from "/src/assets/pt5.webp";
import PT6 from "/src/assets/pt6.webp";

const IMAGE_PRESETS = [
  { label: "Calathea (Tree 1)", src: PT1 },
  { label: "Areca Palm (Tree 2)", src: PT2 },
  { label: "Barrel Cactus (PT3)", src: PT3 },
  { label: "Monstera (PT4)", src: PT4 },
  { label: "Bird of Paradise (PT5)", src: PT5 },
  { label: "Haworthia Aloe (PT6)", src: PT6 },
];

const LOW_STOCK_THRESHOLD = 10;

const EMPTY_PRODUCT_FORM = {
  name: "",
  price: "",
  category: "Indoor",
  plantType: "Foliage",
  stock: "",
  image: PT1,
  description: "",
  light: "Indirect bright light",
  water: "Once a week",
  humidity: "Moderate",
};

const AdminDashboard = () => {
  const outletContext = useOutletContext();
  const activeTab = outletContext?.activeTab || "overview";
  const setActiveTab = outletContext?.setActiveTab;

  const { allOrders, updateOrderStatus } = useAuth();
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    renameCategory,
    deleteCategory,
    messages,
    toggleMessageRead,
    deleteMessage,
  } = useStore();

  // Product CRUD state
  const [editingId, setEditingId] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);

  // Category CRUD state
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingCategoryValue, setEditingCategoryValue] = useState("");

  // Order filter state
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");

  // Overview analytics
  const totalSales = useMemo(
    () => allOrders.reduce((sum, o) => sum + Number(o.total || 0), 0),
    [allOrders]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => Number(p.stock) <= LOW_STOCK_THRESHOLD),
    [products]
  );

  const categoryStats = useMemo(() => {
    return categories.map((cat) => {
      const catProducts = products.filter((p) => p.category === cat);
      const totalStock = catProducts.reduce(
        (s, p) => s + Number(p.stock || 0),
        0
      );
      return {
        name: cat,
        count: catProducts.length,
        stock: totalStock,
      };
    });
  }, [categories, products]);

  const maxCatCount = Math.max(1, ...categoryStats.map((c) => c.count));

  const orderStatusCounts = useMemo(() => {
    const counts = { Pending: 0, Shipped: 0, Delivered: 0 };
    allOrders.forEach((o) => {
      const st = o.status || "Pending";
      counts[st] = (counts[st] || 0) + 1;
    });
    return counts;
  }, [allOrders]);

  // Product Form Handlers
  const openAddProduct = () => {
    setEditingId(null);
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      category: categories[0] || "Indoor",
    });
    setShowProductForm(true);
  };

  const openEditProduct = (item) => {
    setEditingId(item.id);
    setProductForm({
      name: item.name || "",
      price: String(item.price ?? ""),
      category: item.category || categories[0] || "Indoor",
      plantType: item.plantType || "Foliage",
      stock: String(item.stock ?? ""),
      image: item.image || PT1,
      description: item.description || "",
      light: item.careInfo?.light || "Indirect bright light",
      water: item.careInfo?.water || "Once a week",
      humidity: item.careInfo?.humidity || "Moderate",
    });
    setShowProductForm(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.price) return;

    const payload = {
      name: productForm.name.trim(),
      price: Number(productForm.price),
      category: productForm.category,
      plantType: productForm.plantType.trim() || "Foliage",
      stock: Number(productForm.stock) || 0,
      image: productForm.image.trim() || PT1,
      description: productForm.description.trim(),
      careInfo: {
        light: productForm.light.trim(),
        water: productForm.water.trim(),
        humidity: productForm.humidity.trim(),
      },
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setShowProductForm(false);
    setEditingId(null);
  };

  // Category Handlers
  const handleAddCategory = (e) => {
    e.preventDefault();
    if (addCategory(newCategoryName)) {
      setNewCategoryName("");
    }
  };

  const handleSaveCategoryRename = (oldName) => {
    if (renameCategory(oldName, editingCategoryValue)) {
      setEditingCategory(null);
      setEditingCategoryValue("");
    }
  };

  const filteredOrders =
    orderStatusFilter === "All"
      ? allOrders
      : allOrders.filter((o) => (o.status || "Pending") === orderStatusFilter);

  return (
    <div className="space-y-8">
      {/* ── OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
              <p className="text-sm text-white/60">Total Sales</p>
              <p className="text-3xl font-bold mt-2">Rs. {totalSales}/-</p>
              <p className="text-xs text-emerald-300 mt-2">
                From {allOrders.length} total order(s)
              </p>
            </div>

            <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
              <p className="text-sm text-white/60">Total Orders</p>
              <p className="text-3xl font-bold mt-2">{allOrders.length}</p>
              <p className="text-xs text-white/55 mt-2">
                {orderStatusCounts.Pending} pending · {orderStatusCounts.Delivered} delivered
              </p>
            </div>

            <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
              <p className="text-sm text-white/60">Catalog Plants</p>
              <p className="text-3xl font-bold mt-2">{products.length}</p>
              <p className="text-xs text-white/55 mt-2">
                Across {categories.length} categories
              </p>
            </div>

            <div className="border border-amber-400/30 rounded-3xl bg-amber-500/10 p-6">
              <p className="text-sm text-amber-200/80 flex items-center gap-1.5">
                <IoWarningOutline /> Stock Alerts (≤ {LOW_STOCK_THRESHOLD})
              </p>
              <p className="text-3xl font-bold mt-2 text-amber-300">
                {lowStockProducts.length}
              </p>
              <p className="text-xs text-amber-200/70 mt-2">
                Plants needing restock
              </p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Inventory & Products by Category Bar Chart */}
            <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
              <h3 className="text-lg font-semibold mb-5">
                Plants & Stock by Category
              </h3>
              <div className="space-y-4">
                {categoryStats.map((cat) => {
                  const pct = Math.round((cat.count / maxCatCount) * 100);
                  return (
                    <div key={cat.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium">{cat.name}</span>
                        <span className="text-white/65">
                          {cat.count} plants ({cat.stock} in stock)
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Status Distribution Chart */}
            <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
              <h3 className="text-lg font-semibold mb-5">
                Order Status Breakdown
              </h3>
              <div className="grid grid-cols-3 gap-4 items-end h-44 pt-4">
                {["Pending", "Shipped", "Delivered"].map((st) => {
                  const count = orderStatusCounts[st] || 0;
                  const maxOrders = Math.max(1, allOrders.length);
                  const heightPct = Math.max(12, Math.round((count / maxOrders) * 100));
                  const barColor =
                    st === "Delivered"
                      ? "bg-emerald-400"
                      : st === "Shipped"
                      ? "bg-sky-400"
                      : "bg-amber-400";
                  return (
                    <div
                      key={st}
                      className="flex flex-col items-center justify-end h-full gap-2"
                    >
                      <span className="text-sm font-semibold">{count}</span>
                      <div className="w-full max-w-[64px] flex-1 flex items-end bg-white/5 rounded-xl p-1">
                        <div
                          className={`w-full rounded-lg ${barColor} transition-all duration-500`}
                          style={{ height: `${count === 0 ? 8 : heightPct}%` }}
                        />
                      </div>
                      <span className="text-xs text-white/70">{st}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stock Alert List */}
          <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Low Stock Alerts</h3>
              {setActiveTab && (
                <button
                  type="button"
                  onClick={() => setActiveTab("products")}
                  className="text-sm text-emerald-300 hover:underline cursor-pointer"
                >
                  Manage Inventory →
                </button>
              )}
            </div>

            {lowStockProducts.length === 0 ? (
              <p className="text-white/60 text-sm">
                All plants are well stocked.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {lowStockProducts.map((item) => (
                  <div
                    key={item.id}
                    className="border border-amber-400/25 bg-amber-500/5 rounded-2xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium truncate">{item.name}</p>
                        <p className="text-xs text-amber-300">
                          Only {item.stock} left
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateProduct(item.id, { stock: Number(item.stock) + 5 })
                      }
                      className="text-xs border border-white/30 px-3 py-1.5 rounded-xl hover:bg-white/10 shrink-0 cursor-pointer"
                    >
                      +5 Stock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* ── PRODUCTS & CATEGORIES TAB ── */}
      {activeTab === "products" && (
        <>
          {/* Category CRUD */}
          <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <form
              onSubmit={handleAddCategory}
              className="flex flex-wrap gap-3 mb-5"
            >
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New category name..."
                className="bg-white/10 border border-white/15 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/45 outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-white text-black font-semibold text-sm px-4 py-2 rounded-xl hover:bg-white/90 cursor-pointer"
              >
                <IoAdd /> Add Category
              </button>
            </form>

            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className="flex items-center gap-2 border border-white/20 rounded-xl px-3.5 py-2 bg-white/5 text-sm"
                >
                  {editingCategory === cat ? (
                    <>
                      <input
                        type="text"
                        value={editingCategoryValue}
                        onChange={(e) => setEditingCategoryValue(e.target.value)}
                        className="bg-white/10 border border-white/25 rounded-lg px-2 py-0.5 text-white outline-none w-28"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveCategoryRename(cat)}
                        className="text-emerald-300 text-xs font-semibold cursor-pointer"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span>{cat}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCategory(cat);
                          setEditingCategoryValue(cat);
                        }}
                        aria-label={`Rename ${cat}`}
                        className="text-white/60 hover:text-white cursor-pointer"
                      >
                        <IoCreateOutline />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(cat)}
                        aria-label={`Delete ${cat}`}
                        className="text-white/60 hover:text-red-400 cursor-pointer"
                      >
                        <IoTrashOutline />
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Product CRUD */}
          <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="text-lg font-semibold">
                Products ({products.length})
              </h3>
              <button
                type="button"
                onClick={openAddProduct}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <IoAdd className="text-lg" /> Add Plant
              </button>
            </div>

            {showProductForm && (
              <form
                onSubmit={handleProductSubmit}
                className="mb-8 border border-white/20 rounded-2xl bg-[#131b11] p-5 space-y-4"
              >
                <h4 className="text-base font-semibold">
                  {editingId ? "Edit Plant" : "Add New Plant"}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Plant Name *"
                    required
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, price: e.target.value }))
                    }
                    placeholder="Price (Rs.) *"
                    required
                    min="0"
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, stock: e.target.value }))
                    }
                    placeholder="Stock Quantity *"
                    required
                    min="0"
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, category: e.target.value }))
                    }
                    className="bg-[#1b2316] border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={productForm.plantType}
                    onChange={(e) =>
                      setProductForm((p) => ({
                        ...p,
                        plantType: e.target.value,
                      }))
                    }
                    placeholder="Plant Type (e.g. Foliage)"
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none"
                  />
                  <select
                    value={productForm.image}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, image: e.target.value }))
                    }
                    className="bg-[#1b2316] border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none"
                  >
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img.label} value={img.src}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm((p) => ({
                      ...p,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Plant Description"
                  rows="2"
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm outline-none resize-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={productForm.light}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, light: e.target.value }))
                    }
                    placeholder="Care: Light"
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2 text-sm outline-none"
                  />
                  <input
                    type="text"
                    value={productForm.water}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, water: e.target.value }))
                    }
                    placeholder="Care: Water"
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2 text-sm outline-none"
                  />
                  <input
                    type="text"
                    value={productForm.humidity}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, humidity: e.target.value }))
                    }
                    placeholder="Care: Humidity"
                    className="bg-white/10 border border-white/15 rounded-xl px-4 py-2 text-sm outline-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-white text-black font-semibold text-sm px-6 py-2.5 rounded-xl hover:bg-white/90 cursor-pointer"
                  >
                    {editingId ? "Update Plant" : "Save Plant"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProductForm(false);
                      setEditingId(null);
                    }}
                    className="border border-white/30 text-sm px-5 py-2.5 rounded-xl hover:bg-white/10 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase text-white/55">
                    <th className="py-3 pr-4">Plant</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {products.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3.5 pr-4 flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-11 h-11 object-contain rounded-xl bg-white/5 p-1 shrink-0"
                        />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-xs text-white/55">{item.plantType}</p>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-white/80">
                        {item.category}
                      </td>
                      <td className="py-3.5 px-4 font-medium">
                        Rs. {item.price}/-
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs ${
                            item.stock <= LOW_STOCK_THRESHOLD
                              ? "bg-amber-500/20 text-amber-300"
                              : "bg-emerald-500/20 text-emerald-300"
                          }`}
                        >
                          {item.stock}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditProduct(item)}
                            aria-label={`Edit ${item.name}`}
                            className="p-2 rounded-xl border border-white/20 hover:bg-white/10 cursor-pointer"
                          >
                            <IoCreateOutline />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="p-2 rounded-xl border border-white/20 text-red-300 hover:bg-red-500/15 cursor-pointer"
                          >
                            <IoTrashOutline />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ── ORDERS TAB ── */}
      {activeTab === "orders" && (
        <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="text-lg font-semibold">
              Orders ({filteredOrders.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {["All", "Pending", "Shipped", "Delivered"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setOrderStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-xl text-sm border cursor-pointer ${
                    orderStatusFilter === st
                      ? "bg-white text-black border-white font-semibold"
                      : "border-white/25 text-white/75 hover:bg-white/10"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <p className="text-white/60 text-center py-10">
              No orders found. Orders placed during Checkout will appear here.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="border border-white/15 rounded-2xl bg-white/5 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3 mb-3">
                    <div>
                      <p className="font-semibold">Order #{order.id}</p>
                      <p className="text-xs text-white/60">
                        {order.shippingAddress?.fullName} ({order.userEmail}) ·{" "}
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Rs. {order.total}/-</span>
                      <select
                        value={order.status || "Pending"}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value)
                        }
                        aria-label={`Status for order ${order.id}`}
                        className="bg-[#1b2316] border border-white/30 rounded-xl px-3 py-1.5 text-sm outline-none cursor-pointer"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>
                  <div className="text-sm text-white/75 space-y-1">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex justify-between">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span>Rs. {item.price * item.quantity}/-</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-white/55 mt-3">
                    Payment: {order.paymentMethod} · Address:{" "}
                    {order.shippingAddress?.street}, {order.shippingAddress?.city} (
                    {order.shippingAddress?.phone})
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── MESSAGES TAB ── */}
      {activeTab === "messages" && (
        <div className="border border-white/15 rounded-3xl bg-white/5 p-6">
          <h3 className="text-lg font-semibold mb-6">
            Contact Messages ({messages.length})
          </h3>
          {messages.length === 0 ? (
            <p className="text-white/60 text-center py-10">
              No contact messages yet.
            </p>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`border rounded-2xl p-5 transition-colors ${
                    msg.read
                      ? "border-white/10 bg-white/[0.03]"
                      : "border-emerald-400/35 bg-emerald-500/5"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="font-semibold flex items-center gap-2">
                        {msg.name}
                        {!msg.read && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500 text-black font-semibold">
                            New
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-white/60">
                        {msg.email} · {new Date(msg.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleMessageRead(msg.id)}
                        className="flex items-center gap-1.5 text-xs border border-white/25 px-3 py-1.5 rounded-xl hover:bg-white/10 cursor-pointer"
                      >
                        {msg.read ? <IoMailOutline /> : <IoMailOpenOutline />}
                        {msg.read ? "Mark Unread" : "Mark Read"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMessage(msg.id)}
                        aria-label="Delete message"
                        className="p-2 rounded-xl border border-white/20 text-red-300 hover:bg-red-500/15 cursor-pointer"
                      >
                        <IoTrashOutline />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
