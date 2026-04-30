import { useState, useEffect, useCallback } from 'react';

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');`;

const PRODUCTS = [
  {
    id: 1,
    sku: 'ELEC-001',
    name: 'Wireless Earbuds Pro',
    category: 'Electronics',
    price: 29.99,
    stock: 45,
    threshold: 10,
    cost: 12.0,
  },
  {
    id: 2,
    sku: 'ELEC-002',
    name: 'USB-C Hub 7-Port',
    category: 'Electronics',
    price: 49.99,
    stock: 8,
    threshold: 10,
    cost: 18.0,
  },
  {
    id: 3,
    sku: 'ELEC-003',
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 89.99,
    stock: 3,
    threshold: 5,
    cost: 40.0,
  },
  {
    id: 4,
    sku: 'ELEC-004',
    name: 'Webcam 1080p',
    category: 'Electronics',
    price: 59.99,
    stock: 22,
    threshold: 8,
    cost: 25.0,
  },
  {
    id: 5,
    sku: 'FOOD-001',
    name: 'Cold Brew Coffee 500ml',
    category: 'Food & Beverage',
    price: 5.99,
    stock: 120,
    threshold: 30,
    cost: 2.0,
  },
  {
    id: 6,
    sku: 'FOOD-002',
    name: 'Protein Bar (Choco)',
    category: 'Food & Beverage',
    price: 3.49,
    stock: 200,
    threshold: 50,
    cost: 1.2,
  },
  {
    id: 7,
    sku: 'FOOD-003',
    name: 'Sparkling Water 1L',
    category: 'Food & Beverage',
    price: 2.99,
    stock: 6,
    threshold: 20,
    cost: 0.8,
  },
  {
    id: 8,
    sku: 'CLTH-001',
    name: 'Logo Hoodie (M)',
    category: 'Clothing',
    price: 39.99,
    stock: 15,
    threshold: 5,
    cost: 14.0,
  },
  {
    id: 9,
    sku: 'CLTH-002',
    name: 'Cap — Snapback',
    category: 'Clothing',
    price: 19.99,
    stock: 0,
    threshold: 5,
    cost: 7.0,
  },
  {
    id: 10,
    sku: 'CLTH-003',
    name: 'Tote Bag Canvas',
    category: 'Clothing',
    price: 14.99,
    stock: 40,
    threshold: 10,
    cost: 5.0,
  },
  {
    id: 11,
    sku: 'OFFC-001',
    name: 'Notebook A5 Hardcover',
    category: 'Office Supplies',
    price: 8.99,
    stock: 75,
    threshold: 20,
    cost: 3.0,
  },
  {
    id: 12,
    sku: 'OFFC-002',
    name: 'Ballpen Set (12pc)',
    category: 'Office Supplies',
    price: 4.49,
    stock: 2,
    threshold: 10,
    cost: 1.5,
  },
];

const ORDERS_INIT = [
  {
    id: 'ORD-1001',
    date: '2025-04-28',
    items: 3,
    total: 89.47,
    status: 'Completed',
  },
  {
    id: 'ORD-1002',
    date: '2025-04-28',
    items: 1,
    total: 5.99,
    status: 'Completed',
  },
  {
    id: 'ORD-1003',
    date: '2025-04-29',
    items: 5,
    total: 214.93,
    status: 'Completed',
  },
  {
    id: 'ORD-1004',
    date: '2025-04-30',
    items: 2,
    total: 53.48,
    status: 'Pending',
  },
];

const CATEGORIES = [
  'All',
  'Electronics',
  'Food & Beverage',
  'Clothing',
  'Office Supplies',
];

const TAX_RATE = 0.08;

const stockBadge = (stock, threshold) => {
  if (stock === 0)
    return {
      label: 'Out of Stock',
      cls: 'bg-red-500/20 text-red-400 border border-red-500/30',
    };
  if (stock <= threshold)
    return {
      label: 'Low Stock',
      cls: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    };
  return {
    label: 'In Stock',
    cls: 'bg-teal-500/20 text-teal-400 border border-teal-500/30',
  };
};

const statusBadge = (s) => {
  if (s === 'Completed')
    return 'bg-teal-500/20 text-teal-400 border border-teal-500/30';
  if (s === 'Pending')
    return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
  return 'bg-red-500/20 text-red-400';
};

const fmt = (n) => `₱${Number(n).toFixed(2)}`;

const NAV = [
  { id: 'dashboard', icon: '▦', label: 'Dashboard' },
  { id: 'pos', icon: '⊟', label: 'Point of Sale' },
  { id: 'inventory', icon: '⊞', label: 'Inventory' },
  { id: 'pricechecker', icon: '◎', label: 'Price Checker' },
  { id: 'products', icon: '⊕', label: 'Products' },
  { id: 'orders', icon: '≡', label: 'Orders' },
  { id: 'reports', icon: '↗', label: 'Reports' },
  { id: 'settings', icon: '⚙', label: 'Settings' },
];

function Toast({ toasts }) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: '#1e293b',
            border: '1px solid #334155',
            borderLeft: `3px solid ${t.color || '#14b8a6'}`,
            borderRadius: 8,
            padding: '10px 16px',
            fontSize: 13,
            color: '#e2e8f0',
            minWidth: 220,
            animation: 'slideIn 0.25s ease',
            fontFamily: 'Sora,sans-serif',
          }}
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}

function Dashboard({ products }) {
  const todaySales = 1247.83;
  const transactions = 34;
  const topProduct = 'Wireless Earbuds Pro';
  const lowStock = products.filter(
    (p) => p.stock > 0 && p.stock <= p.threshold
  ).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  const bars = [
    { label: 'Mon', val: 820 },
    { label: 'Tue', val: 1100 },
    { label: 'Wed', val: 950 },
    { label: 'Thu', val: 1247 },
    { label: 'Fri', val: 600 },
    { label: 'Sat', val: 400 },
    { label: 'Sun', val: 200 },
  ];
  const maxVal = 1300;

  const catSales = [
    { cat: 'Electronics', pct: 42, color: '#14b8a6' },
    { cat: 'Food & Bev', pct: 28, color: '#f59e0b' },
    { cat: 'Clothing', pct: 18, color: '#818cf8' },
    { cat: 'Office', pct: 12, color: '#f87171' },
  ];

  return (
    <div>
      <p
        style={{
          color: '#94a3b8',
          fontSize: 13,
          marginBottom: 20,
          fontFamily: 'Sora,sans-serif',
        }}
      >
        Thursday, April 30, 2025
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 12,
          marginBottom: 24,
        }}
      >
        {[
          {
            label: "Today's Revenue",
            value: fmt(todaySales),
            sub: '+12.4% vs yesterday',
            color: '#14b8a6',
          },
          {
            label: 'Transactions',
            value: transactions,
            sub: 'Today',
            color: '#818cf8',
          },
          {
            label: 'Low Stock Items',
            value: lowStock,
            sub: `${outOfStock} out of stock`,
            color: '#f59e0b',
          },
          {
            label: 'Top Product',
            value: topProduct,
            sub: '18 units sold',
            color: '#f87171',
            small: true,
          },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: 12,
              padding: '16px 18px',
            }}
          >
            <p
              style={{
                fontSize: 11,
                color: '#64748b',
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {c.label}
            </p>
            <p
              style={{
                fontSize: c.small ? 16 : 24,
                fontWeight: 600,
                color: c.color,
                fontFamily: c.small
                  ? 'Sora,sans-serif'
                  : 'JetBrains Mono,monospace',
                marginBottom: 4,
              }}
            >
              {c.value}
            </p>
            <p
              style={{
                fontSize: 11,
                color: '#475569',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {c.sub}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <div
          style={{
            background: '#0f172a',
            border: '1px solid #1e293b',
            borderRadius: 12,
            padding: '18px 20px',
          }}
        >
          <p
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: '#94a3b8',
              marginBottom: 16,
              fontFamily: 'Sora,sans-serif',
            }}
          >
            Revenue — this week
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 10,
              height: 120,
            }}
          >
            {bars.map((b, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    background: b.label === 'Thu' ? '#14b8a6' : '#1e3a5f',
                    height: `${Math.round((b.val / maxVal) * 100)}%`,
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.4s ease',
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    color: '#475569',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: '#0f172a',
            border: '1px solid #1e293b',
            borderRadius: 12,
            padding: '18px 20px',
          }}
        >
          <p
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: '#94a3b8',
              marginBottom: 16,
              fontFamily: 'Sora,sans-serif',
            }}
          >
            Sales by category
          </p>
          {catSales.map((c, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: '#94a3b8',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {c.cat}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: c.color,
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {c.pct}%
                </span>
              </div>
              <div
                style={{ background: '#1e293b', borderRadius: 4, height: 6 }}
              >
                <div
                  style={{
                    background: c.color,
                    width: `${c.pct}%`,
                    height: '100%',
                    borderRadius: 4,
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function POS({ products, setProducts, addToast }) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [cart, setCart] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    const matchQ =
      p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    const matchC = catFilter === 'All' || p.category === catFilter;
    return matchQ && matchC;
  });

  const addToCart = (p) => {
    if (p.stock === 0) {
      addToast('Out of stock!', '#f87171');
      return;
    }
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) {
        if (ex.qty >= p.stock) {
          addToast('Max stock reached', '#f59e0b');
          return prev;
        }
        return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...p, qty: 1 }];
    });
    addToast(`${p.name} added to cart`, '#14b8a6');
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discountAmt = subtotal * (discount / 100);
  const tax = (subtotal - discountAmt) * TAX_RATE;
  const total = subtotal - discountAmt + tax;

  const checkout = () => {
    const id = `ORD-${1004 + Math.floor(Math.random() * 100)}`;
    setLastOrder({ id, total, items: cart.length });
    setProducts((prev) =>
      prev.map((p) => {
        const ci = cart.find((c) => c.id === p.id);
        return ci ? { ...p, stock: p.stock - ci.qty } : p;
      })
    );
    setCart([]);
    setDiscount(0);
    setShowConfirm(false);
    addToast(`Order ${id} placed!`, '#14b8a6');
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: 16,
        height: 'calc(100vh - 120px)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product or SKU..."
            style={{
              flex: 1,
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: 8,
              padding: '9px 14px',
              color: '#e2e8f0',
              fontSize: 13,
              outline: 'none',
              fontFamily: 'Sora,sans-serif',
            }}
          />
          <div style={{ display: 'flex', gap: 4 }}>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid #1e293b',
                  fontSize: 11,
                  background: catFilter === c ? '#14b8a6' : '#0f172a',
                  color: catFilter === c ? '#0f172a' : '#64748b',
                  cursor: 'pointer',
                  fontFamily: 'Sora,sans-serif',
                  whiteSpace: 'nowrap',
                }}
              >
                {c === 'All' ? 'All' : c.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 8,
            alignContent: 'start',
          }}
        >
          {filtered.map((p) => {
            const b = stockBadge(p.stock, p.threshold);
            return (
              <div
                key={p.id}
                onClick={() => addToCart(p)}
                style={{
                  background: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: 10,
                  padding: '12px',
                  cursor: p.stock === 0 ? 'not-allowed' : 'pointer',
                  opacity: p.stock === 0 ? 0.5 : 1,
                  transition: 'border-color 0.15s',
                  userSelect: 'none',
                }}
                onMouseEnter={(e) =>
                  p.stock > 0 && (e.currentTarget.style.borderColor = '#14b8a6')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = '#1e293b')
                }
              >
                <div
                  style={{ fontSize: 20, marginBottom: 6, textAlign: 'center' }}
                >
                  {p.category === 'Electronics'
                    ? '⚡'
                    : p.category === 'Food & Beverage'
                    ? '☕'
                    : p.category === 'Clothing'
                    ? '👗'
                    : '📎'}
                </div>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: '#e2e8f0',
                    marginBottom: 2,
                    fontFamily: 'Sora,sans-serif',
                    lineHeight: 1.3,
                  }}
                >
                  {p.name}
                </p>
                <p
                  style={{
                    fontSize: 10,
                    color: '#475569',
                    marginBottom: 6,
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {p.sku}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: '#14b8a6',
                      fontFamily: 'JetBrains Mono,monospace',
                    }}
                  >
                    {fmt(p.price)}
                  </span>
                  <span
                    style={{
                      fontSize: 9,
                      padding: '2px 6px',
                      borderRadius: 4,
                      ...b.cls.split(' ').reduce(() => ({}), {}),
                    }}
                  >
                    <span
                      className={b.cls}
                      style={{
                        fontSize: 9,
                        padding: '2px 6px',
                        borderRadius: 4,
                      }}
                    >
                      {b.label}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 12,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{ padding: '14px 16px', borderBottom: '1px solid #1e293b' }}
        >
          <p
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: '#e2e8f0',
              fontFamily: 'Sora,sans-serif',
            }}
          >
            Cart
            <span
              style={{
                marginLeft: 8,
                fontSize: 11,
                background: '#14b8a6',
                color: '#0f172a',
                borderRadius: 10,
                padding: '1px 8px',
              }}
            >
              {cart.reduce((s, i) => s + i.qty, 0)}
            </span>
          </p>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
          {cart.length === 0 && (
            <p
              style={{
                textAlign: 'center',
                color: '#334155',
                fontSize: 13,
                marginTop: 40,
                fontFamily: 'Sora,sans-serif',
              }}
            >
              Cart is empty
            </p>
          )}
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                padding: '8px 16px',
                borderBottom: '1px solid #1e293b0a',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    color: '#cbd5e1',
                    fontFamily: 'Sora,sans-serif',
                    flex: 1,
                    marginRight: 8,
                    lineHeight: 1.3,
                  }}
                >
                  {item.name}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#475569',
                    cursor: 'pointer',
                    fontSize: 12,
                  }}
                >
                  ✕
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 4,
                      border: '1px solid #334155',
                      background: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      fontSize: 13,
                      lineHeight: 1,
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      fontSize: 12,
                      color: '#e2e8f0',
                      minWidth: 16,
                      textAlign: 'center',
                      fontFamily: 'JetBrains Mono,monospace',
                    }}
                  >
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 4,
                      border: '1px solid #334155',
                      background: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      fontSize: 13,
                      lineHeight: 1,
                    }}
                  >
                    +
                  </button>
                </div>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: '#14b8a6',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {fmt(item.price * item.qty)}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '14px 16px', borderTop: '1px solid #1e293b' }}>
          <div style={{ marginBottom: 10 }}>
            <label
              style={{
                fontSize: 11,
                color: '#64748b',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              Discount %
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              style={{
                width: '100%',
                marginTop: 4,
                background: '#070f1a',
                border: '1px solid #1e293b',
                borderRadius: 6,
                padding: '6px 10px',
                color: '#e2e8f0',
                fontSize: 13,
                outline: 'none',
                fontFamily: 'JetBrains Mono,monospace',
              }}
            />
          </div>
          {[
            ['Subtotal', fmt(subtotal)],
            [`Discount (${discount}%)`, `−${fmt(discountAmt)}`],
            [`Tax (${Math.round(TAX_RATE * 100)}%)`, fmt(tax)],
          ].map(([l, v]) => (
            <div
              key={l}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 4,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: '#475569',
                  fontFamily: 'Sora,sans-serif',
                }}
              >
                {l}
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: '#64748b',
                  fontFamily: 'JetBrains Mono,monospace',
                }}
              >
                {v}
              </span>
            </div>
          ))}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 8,
              paddingTop: 8,
              borderTop: '1px solid #1e293b',
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#e2e8f0',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              Total
            </span>
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: '#14b8a6',
                fontFamily: 'JetBrains Mono,monospace',
              }}
            >
              {fmt(total)}
            </span>
          </div>
          <button
            onClick={() => cart.length > 0 && setShowConfirm(true)}
            style={{
              width: '100%',
              marginTop: 12,
              padding: '11px',
              borderRadius: 8,
              background: cart.length > 0 ? '#14b8a6' : '#1e293b',
              border: 'none',
              color: cart.length > 0 ? '#0f172a' : '#334155',
              fontSize: 14,
              fontWeight: 600,
              cursor: cart.length > 0 ? 'pointer' : 'default',
              fontFamily: 'Sora,sans-serif',
              transition: 'background 0.2s',
            }}
          >
            {cart.length > 0 ? 'Checkout →' : 'Add items to cart'}
          </button>
        </div>
      </div>

      {showConfirm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: 16,
              padding: '28px 32px',
              minWidth: 320,
            }}
          >
            <p
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: '#e2e8f0',
                marginBottom: 8,
                fontFamily: 'Sora,sans-serif',
              }}
            >
              Confirm Order
            </p>
            <p
              style={{
                fontSize: 13,
                color: '#64748b',
                marginBottom: 20,
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {cart.reduce((s, i) => s + i.qty, 0)} items · Total {fmt(total)}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => setShowConfirm(false)}
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 8,
                  border: '1px solid #1e293b',
                  background: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  fontFamily: 'Sora,sans-serif',
                }}
              >
                Cancel
              </button>
              <button
                onClick={checkout}
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 8,
                  border: 'none',
                  background: '#14b8a6',
                  color: '#0f172a',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'Sora,sans-serif',
                }}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Inventory({ products, setProducts, addToast }) {
  const [editId, setEditId] = useState(null);
  const [editVal, setEditVal] = useState('');

  const save = (id) => {
    const v = parseInt(editVal);
    if (isNaN(v) || v < 0) return;
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: v } : p))
    );
    setEditId(null);
    addToast('Stock updated', '#14b8a6');
  };

  return (
    <div>
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '12px 20px',
            borderBottom: '1px solid #1e293b',
            display: 'flex',
            gap: 8,
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: '#64748b',
              fontFamily: 'Sora,sans-serif',
            }}
          >
            Click a stock value to edit inline
          </span>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b' }}>
              {[
                'SKU',
                'Product',
                'Category',
                'Stock',
                'Threshold',
                'Unit Cost',
                'Status',
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontSize: 11,
                    color: '#475569',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const b = stockBadge(p.stock, p.threshold);
              const isLow = p.stock <= p.threshold && p.stock > 0;
              const isOut = p.stock === 0;
              return (
                <tr
                  key={p.id}
                  style={{
                    borderBottom: '1px solid #1e293b',
                    background: isOut
                      ? 'rgba(239,68,68,0.04)'
                      : isLow
                      ? 'rgba(245,158,11,0.04)'
                      : 'transparent',
                  }}
                >
                  <td
                    style={{
                      padding: '10px 16px',
                      fontSize: 11,
                      color: '#475569',
                      fontFamily: 'JetBrains Mono,monospace',
                    }}
                  >
                    {p.sku}
                  </td>
                  <td
                    style={{
                      padding: '10px 16px',
                      fontSize: 13,
                      color: '#cbd5e1',
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    {p.name}
                  </td>
                  <td
                    style={{
                      padding: '10px 16px',
                      fontSize: 12,
                      color: '#64748b',
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    {p.category}
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    {editId === p.id ? (
                      <input
                        autoFocus
                        value={editVal}
                        onChange={(e) => setEditVal(e.target.value)}
                        onBlur={() => save(p.id)}
                        onKeyDown={(e) => e.key === 'Enter' && save(p.id)}
                        style={{
                          width: 60,
                          background: '#070f1a',
                          border: '1px solid #14b8a6',
                          borderRadius: 6,
                          padding: '3px 8px',
                          color: '#14b8a6',
                          fontSize: 13,
                          outline: 'none',
                          fontFamily: 'JetBrains Mono,monospace',
                        }}
                      />
                    ) : (
                      <span
                        onClick={() => {
                          setEditId(p.id);
                          setEditVal(String(p.stock));
                        }}
                        style={{
                          cursor: 'pointer',
                          fontSize: 13,
                          fontWeight: 500,
                          color: isOut
                            ? '#f87171'
                            : isLow
                            ? '#f59e0b'
                            : '#e2e8f0',
                          fontFamily: 'JetBrains Mono,monospace',
                          borderBottom: '1px dashed #334155',
                        }}
                      >
                        {p.stock}
                      </span>
                    )}
                  </td>
                  <td
                    style={{
                      padding: '10px 16px',
                      fontSize: 12,
                      color: '#475569',
                      fontFamily: 'JetBrains Mono,monospace',
                    }}
                  >
                    {p.threshold}
                  </td>
                  <td
                    style={{
                      padding: '10px 16px',
                      fontSize: 12,
                      color: '#64748b',
                      fontFamily: 'JetBrains Mono,monospace',
                    }}
                  >
                    {fmt(p.cost)}
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    <span
                      className={b.cls}
                      style={{
                        fontSize: 10,
                        padding: '3px 8px',
                        borderRadius: 6,
                        whiteSpace: 'nowrap',
                        fontFamily: 'Sora,sans-serif',
                      }}
                    >
                      {b.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PriceChecker({ products }) {
  const [query, setQuery] = useState('');
  const result =
    query.length > 1
      ? products.find(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.sku.toLowerCase().includes(query.toLowerCase())
        )
      : null;

  const b = result ? stockBadge(result.stock, result.threshold) : null;

  return (
    <div style={{ maxWidth: 520, margin: '0 auto', paddingTop: 24 }}>
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 14,
          padding: '28px 28px 20px',
        }}
      >
        <p
          style={{
            fontSize: 13,
            color: '#64748b',
            marginBottom: 12,
            fontFamily: 'Sora,sans-serif',
          }}
        >
          Enter product name or SKU
        </p>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          placeholder="e.g. USB-C Hub or ELEC-002"
          style={{
            width: '100%',
            background: '#070f1a',
            border: '2px solid #14b8a6',
            borderRadius: 10,
            padding: '14px 16px',
            color: '#e2e8f0',
            fontSize: 15,
            outline: 'none',
            fontFamily: 'JetBrains Mono,monospace',
            boxSizing: 'border-box',
          }}
        />

        {query.length > 1 && (
          <div style={{ marginTop: 20 }}>
            {result ? (
              <div
                style={{
                  background: '#070f1a',
                  border: '1px solid #1e293b',
                  borderRadius: 12,
                  padding: '20px 22px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        color: '#e2e8f0',
                        fontFamily: 'Sora,sans-serif',
                        marginBottom: 4,
                      }}
                    >
                      {result.name}
                    </p>
                    <p
                      style={{
                        fontSize: 11,
                        color: '#475569',
                        fontFamily: 'JetBrains Mono,monospace',
                      }}
                    >
                      {result.sku}
                    </p>
                  </div>
                  <span
                    style={{ fontSize: 9, padding: '3px 9px', borderRadius: 6 }}
                    className={b.cls}
                  >
                    {b.label}
                  </span>
                </div>
                <div
                  style={{ display: 'flex', gap: 24, alignItems: 'flex-end' }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: 11,
                        color: '#475569',
                        marginBottom: 2,
                        fontFamily: 'Sora,sans-serif',
                      }}
                    >
                      Retail Price
                    </p>
                    <p
                      style={{
                        fontSize: 32,
                        fontWeight: 700,
                        color: '#14b8a6',
                        fontFamily: 'JetBrains Mono,monospace',
                        lineHeight: 1,
                      }}
                    >
                      {fmt(result.price)}
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 11,
                        color: '#475569',
                        marginBottom: 2,
                        fontFamily: 'Sora,sans-serif',
                      }}
                    >
                      Category
                    </p>
                    <p
                      style={{
                        fontSize: 13,
                        color: '#94a3b8',
                        fontFamily: 'Sora,sans-serif',
                      }}
                    >
                      {result.category}
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 11,
                        color: '#475569',
                        marginBottom: 2,
                        fontFamily: 'Sora,sans-serif',
                      }}
                    >
                      Stock
                    </p>
                    <p
                      style={{
                        fontSize: 20,
                        fontWeight: 600,
                        color: '#e2e8f0',
                        fontFamily: 'JetBrains Mono,monospace',
                      }}
                    >
                      {result.stock}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '24px 0',
                  color: '#334155',
                  fontFamily: 'Sora,sans-serif',
                  fontSize: 13,
                }}
              >
                No product found for "
                <span style={{ color: '#64748b' }}>{query}</span>"
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Products({ products, setProducts, addToast }) {
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: 'Electronics',
    price: '',
    stock: '',
    threshold: '',
    cost: '',
  });

  const openAdd = () => {
    setEditProduct(null);
    setForm({
      name: '',
      sku: '',
      category: 'Electronics',
      price: '',
      stock: '',
      threshold: '5',
      cost: '',
    });
    setShowModal(true);
  };
  const openEdit = (p) => {
    setEditProduct(p);
    setForm({
      name: p.name,
      sku: p.sku,
      category: p.category,
      price: String(p.price),
      stock: String(p.stock),
      threshold: String(p.threshold),
      cost: String(p.cost),
    });
    setShowModal(true);
  };

  const save = () => {
    if (!form.name || !form.sku || !form.price) return;
    if (editProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editProduct.id
            ? {
                ...p,
                ...form,
                price: parseFloat(form.price),
                stock: parseInt(form.stock),
                threshold: parseInt(form.threshold),
                cost: parseFloat(form.cost),
              }
            : p
        )
      );
      addToast('Product updated', '#14b8a6');
    } else {
      setProducts((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...form,
          price: parseFloat(form.price),
          stock: parseInt(form.stock) || 0,
          threshold: parseInt(form.threshold) || 5,
          cost: parseFloat(form.cost) || 0,
        },
      ]);
      addToast('Product added', '#14b8a6');
    }
    setShowModal(false);
  };

  const del = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast('Product deleted', '#f87171');
  };

  const F = ({ label, field, type = 'text' }) => (
    <div>
      <label
        style={{
          fontSize: 11,
          color: '#64748b',
          display: 'block',
          marginBottom: 4,
          fontFamily: 'Sora,sans-serif',
        }}
      >
        {label}
      </label>
      {field === 'category' ? (
        <select
          value={form.category}
          onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          style={{
            width: '100%',
            background: '#070f1a',
            border: '1px solid #1e293b',
            borderRadius: 6,
            padding: '7px 10px',
            color: '#e2e8f0',
            fontSize: 13,
            fontFamily: 'Sora,sans-serif',
          }}
        >
          {CATEGORIES.filter((c) => c !== 'All').map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={form[field]}
          onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
          style={{
            width: '100%',
            background: '#070f1a',
            border: '1px solid #1e293b',
            borderRadius: 6,
            padding: '7px 10px',
            color: '#e2e8f0',
            fontSize: 13,
            outline: 'none',
            fontFamily: 'Sora,sans-serif',
            boxSizing: 'border-box',
          }}
        />
      )}
    </div>
  );

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: 12,
        }}
      >
        <button
          onClick={openAdd}
          style={{
            padding: '9px 18px',
            borderRadius: 8,
            border: 'none',
            background: '#14b8a6',
            color: '#0f172a',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: 13,
            fontFamily: 'Sora,sans-serif',
          }}
        >
          + Add Product
        </button>
      </div>
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b' }}>
              {['Name', 'SKU', 'Category', 'Price', 'Stock', 'Actions'].map(
                (h) => (
                  <th
                    key={h}
                    style={{
                      padding: '10px 16px',
                      textAlign: 'left',
                      fontSize: 11,
                      color: '#475569',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #1e293b' }}>
                <td
                  style={{
                    padding: '10px 16px',
                    fontSize: 13,
                    color: '#cbd5e1',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {p.name}
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    fontSize: 11,
                    color: '#475569',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {p.sku}
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    fontSize: 12,
                    color: '#64748b',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {p.category}
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    fontSize: 13,
                    color: '#14b8a6',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {fmt(p.price)}
                </td>
                <td
                  style={{
                    padding: '10px 16px',
                    fontSize: 13,
                    color:
                      p.stock === 0
                        ? '#f87171'
                        : p.stock <= p.threshold
                        ? '#f59e0b'
                        : '#94a3b8',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {p.stock}
                </td>
                <td style={{ padding: '10px 16px', display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => openEdit(p)}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 6,
                      border: '1px solid #334155',
                      background: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      fontSize: 11,
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => del(p.id)}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 6,
                      border: '1px solid #3a1a1a',
                      background: 'none',
                      color: '#f87171',
                      cursor: 'pointer',
                      fontSize: 11,
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: 16,
              padding: '28px',
              width: 400,
            }}
          >
            <p
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: '#e2e8f0',
                marginBottom: 20,
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {editProduct ? 'Edit Product' : 'Add Product'}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div style={{ gridColumn: '1/-1' }}>
                <F label="Product Name" field="name" />
              </div>
              <F label="SKU" field="sku" />
              <F label="Category" field="category" />
              <F label="Price (₱)" field="price" type="number" />
              <F label="Cost (₱)" field="cost" type="number" />
              <F label="Stock Qty" field="stock" type="number" />
              <F label="Low Stock Threshold" field="threshold" type="number" />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 8,
                  border: '1px solid #1e293b',
                  background: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  fontFamily: 'Sora,sans-serif',
                }}
              >
                Cancel
              </button>
              <button
                onClick={save}
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 8,
                  border: 'none',
                  background: '#14b8a6',
                  color: '#0f172a',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'Sora,sans-serif',
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Orders() {
  const [orders, setOrders] = useState(ORDERS_INIT);
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b' }}>
              {['Order ID', 'Date', 'Items', 'Total', 'Status', ''].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontSize: 11,
                    color: '#475569',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr
                key={o.id}
                style={{ borderBottom: '1px solid #1e293b', cursor: 'pointer' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 12,
                    color: '#14b8a6',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {o.id}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 12,
                    color: '#64748b',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {o.date}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 13,
                    color: '#94a3b8',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {o.items}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 13,
                    color: '#e2e8f0',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {fmt(o.total)}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span
                    className={statusBadge(o.status)}
                    style={{
                      fontSize: 10,
                      padding: '3px 8px',
                      borderRadius: 6,
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    {o.status}
                  </span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <button
                    onClick={() => setSelected(o)}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 6,
                      border: '1px solid #334155',
                      background: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      fontSize: 11,
                      fontFamily: 'Sora,sans-serif',
                    }}
                  >
                    Receipt
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: 16,
              padding: '28px',
              minWidth: 300,
            }}
          >
            <p
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: '#e2e8f0',
                marginBottom: 4,
                fontFamily: 'Sora,sans-serif',
              }}
            >
              Receipt
            </p>
            <p
              style={{
                fontSize: 11,
                color: '#475569',
                marginBottom: 20,
                fontFamily: 'JetBrains Mono,monospace',
              }}
            >
              {selected.id}
            </p>
            <div
              style={{
                borderTop: '1px dashed #1e293b',
                borderBottom: '1px dashed #1e293b',
                padding: '12px 0',
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    color: '#64748b',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  Date
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: '#94a3b8',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {selected.date}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    color: '#64748b',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  Items
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: '#94a3b8',
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  {selected.items}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontSize: 13,
                    color: '#64748b',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  Status
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color:
                      selected.status === 'Completed' ? '#14b8a6' : '#f59e0b',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {selected.status}
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#e2e8f0',
                  fontFamily: 'Sora,sans-serif',
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#14b8a6',
                  fontFamily: 'JetBrains Mono,monospace',
                }}
              >
                {fmt(selected.total)}
              </span>
            </div>
            <button
              onClick={() => setSelected(null)}
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 8,
                border: '1px solid #1e293b',
                background: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Reports({ products }) {
  const cats = CATEGORIES.filter((c) => c !== 'All');
  const catTotals = cats.map((cat) => ({
    cat,
    val: products
      .filter((p) => p.category === cat)
      .reduce((s, p) => s + p.price * p.stock, 0),
  }));
  const maxV = Math.max(...catTotals.map((c) => c.val), 1);

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          { label: 'Monthly Revenue', value: '₱38,492.00', sub: 'April 2025' },
          { label: 'Total Orders', value: '412', sub: 'This month' },
          { label: 'Avg Order Value', value: '₱93.42', sub: 'April 2025' },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              background: '#0f172a',
              border: '1px solid #1e293b',
              borderRadius: 12,
              padding: '16px 18px',
            }}
          >
            <p
              style={{
                fontSize: 11,
                color: '#64748b',
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {c.label}
            </p>
            <p
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: '#14b8a6',
                fontFamily: 'JetBrains Mono,monospace',
                marginBottom: 2,
              }}
            >
              {c.value}
            </p>
            <p
              style={{
                fontSize: 11,
                color: '#334155',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {c.sub}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 12,
          padding: '20px',
        }}
      >
        <p
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: '#94a3b8',
            marginBottom: 20,
            fontFamily: 'Sora,sans-serif',
          }}
        >
          Inventory value by category
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 20,
            height: 140,
          }}
        >
          {catTotals.map((c, i) => {
            const colors = ['#14b8a6', '#f59e0b', '#818cf8', '#f87171'];
            return (
              <div
                key={c.cat}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    color: colors[i],
                    fontFamily: 'JetBrains Mono,monospace',
                  }}
                >
                  ₱{Math.round(c.val)}
                </span>
                <div
                  style={{
                    width: '100%',
                    background: colors[i],
                    height: `${Math.round((c.val / maxV) * 100)}%`,
                    borderRadius: '4px 4px 0 0',
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: '#475569',
                    fontFamily: 'Sora,sans-serif',
                    textAlign: 'center',
                  }}
                >
                  {c.cat.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Settings({ addToast }) {
  const [form, setForm] = useState({
    storeName: 'CloudPOS Store',
    tax: '8',
    footer: 'Thank you for your purchase!',
  });
  const save = () => addToast('Settings saved', '#14b8a6');

  return (
    <div style={{ maxWidth: 480 }}>
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 12,
          padding: '24px',
        }}
      >
        {[
          { label: 'Store Name', field: 'storeName', type: 'text' },
          { label: 'Tax Rate (%)', field: 'tax', type: 'number' },
          { label: 'Receipt Footer Text', field: 'footer', type: 'text' },
        ].map((f) => (
          <div key={f.field} style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: 11,
                color: '#64748b',
                display: 'block',
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {f.label}
            </label>
            <input
              type={f.type}
              value={form[f.field]}
              onChange={(e) =>
                setForm((s) => ({ ...s, [f.field]: e.target.value }))
              }
              style={{
                width: '100%',
                background: '#070f1a',
                border: '1px solid #1e293b',
                borderRadius: 8,
                padding: '10px 14px',
                color: '#e2e8f0',
                fontSize: 13,
                outline: 'none',
                fontFamily: 'Sora,sans-serif',
                boxSizing: 'border-box',
              }}
            />
          </div>
        ))}
        <button
          onClick={save}
          style={{
            padding: '10px 24px',
            borderRadius: 8,
            border: 'none',
            background: '#14b8a6',
            color: '#0f172a',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: 13,
            fontFamily: 'Sora,sans-serif',
            marginTop: 8,
          }}
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState('dashboard');
  const [products, setProducts] = useState(PRODUCTS);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((msg, color = '#14b8a6') => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, color }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  }, []);

  const content = {
    dashboard: <Dashboard products={products} />,
    pos: (
      <POS products={products} setProducts={setProducts} addToast={addToast} />
    ),
    inventory: (
      <Inventory
        products={products}
        setProducts={setProducts}
        addToast={addToast}
      />
    ),
    pricechecker: <PriceChecker products={products} />,
    products: (
      <Products
        products={products}
        setProducts={setProducts}
        addToast={addToast}
      />
    ),
    orders: <Orders />,
    reports: <Reports products={products} />,
    settings: <Settings addToast={addToast} />,
  };

  const titles = {
    dashboard: 'Dashboard',
    pos: 'Point of Sale',
    inventory: 'Inventory',
    pricechecker: 'Price Checker',
    products: 'Products',
    orders: 'Orders',
    reports: 'Reports',
    settings: 'Settings',
  };

  return (
    <>
      <style>
        {FONT}
        {`
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:#070f1a;font-family:'Sora',sans-serif;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#0f172a;}
        ::-webkit-scrollbar-thumb{background:#1e293b;border-radius:2px;}
        @keyframes slideIn{from{opacity:0;transform:translateX(12px);}to{opacity:1;transform:translateX(0);}}
        .nav-btn{display:flex;align-items:center;gap:10px;padding:9px 16px;border-radius:8px;border:none;background:transparent;cursor:pointer;width:100%;transition:background 0.15s;}
        .nav-btn:hover{background:rgba(255,255,255,0.04);}
        .nav-btn.active{background:rgba(20,184,166,0.12);}
        .badge-teal{background:rgba(20,184,166,0.15);color:#14b8a6;border:1px solid rgba(20,184,166,0.3);}
        .badge-amber{background:rgba(245,158,11,0.15);color:#f59e0b;border:1px solid rgba(245,158,11,0.3);}
        .badge-red{background:rgba(248,113,113,0.15);color:#f87171;border:1px solid rgba(248,113,113,0.3);}
      `}
      </style>

      <div style={{ display: 'flex', height: '100vh', background: '#070f1a' }}>
        <div
          style={{
            width: 200,
            background: '#0a1628',
            borderRight: '1px solid #1e293b',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: '20px 16px 16px',
              borderBottom: '1px solid #1e293b',
            }}
          >
            <p
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: '#14b8a6',
                fontFamily: 'Sora,sans-serif',
                letterSpacing: '-0.02em',
              }}
            >
              CloudPOS
            </p>
            <p
              style={{
                fontSize: 10,
                color: '#334155',
                marginTop: 2,
                fontFamily: 'JetBrains Mono,monospace',
              }}
            >
              v2.0 · cloud
            </p>
          </div>
          <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={`nav-btn${tab === n.id ? ' active' : ''}`}
              >
                <span
                  style={{
                    fontSize: 14,
                    width: 16,
                    textAlign: 'center',
                    color: tab === n.id ? '#14b8a6' : '#334155',
                  }}
                >
                  {n.icon}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: tab === n.id ? '#14b8a6' : '#475569',
                    fontFamily: 'Sora,sans-serif',
                    fontWeight: tab === n.id ? 500 : 400,
                  }}
                >
                  {n.label}
                </span>
              </button>
            ))}
          </nav>
          <div style={{ padding: '12px 16px', borderTop: '1px solid #1e293b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: 'rgba(20,184,166,0.15)',
                  border: '1px solid rgba(20,184,166,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  color: '#14b8a6',
                  fontWeight: 600,
                }}
              >
                JD
              </div>
              <div>
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    color: '#94a3b8',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  John Doe
                </p>
                <p
                  style={{
                    fontSize: 9,
                    color: '#334155',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  Admin
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '14px 24px',
              borderBottom: '1px solid #1e293b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#0a1628',
            }}
          >
            <p
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: '#e2e8f0',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {titles[tab]}
            </p>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span
                style={{
                  fontSize: 10,
                  padding: '3px 10px',
                  borderRadius: 6,
                  background: 'rgba(20,184,166,0.1)',
                  color: '#14b8a6',
                  border: '1px solid rgba(20,184,166,0.2)',
                  fontFamily: 'JetBrains Mono,monospace',
                }}
              >
                ● LIVE
              </span>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
            {content[tab]}
          </div>
        </div>
      </div>

      <Toast toasts={toasts} />
    </>
  );
}
