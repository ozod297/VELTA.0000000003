import { useState, useEffect, useRef } from 'react';
import { api, authService } from '../services/api';

const CATEGORIES = ['Anti-inflammatory', 'Supplement', 'Cardiovascular', 'Antihistamine', 'Gastric', 'Vitamin', 'Neurological', 'Other'];

// Login form
function LoginForm({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 600));
    const ok = authService.login(form.username, form.password);
    if (ok) {
      onLogin();
    } else {
      setError('Invalid credentials. Try admin / pharma2024');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 page-enter">
      <div className="w-full max-w-sm">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
            </div>
            <h2 className="font-display font-bold text-2xl">Admin Login</h2>
            <p className="text-sm text-base-content/50 mt-1">Secure access to manage products</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Username</span></label>
              <input
                type="text"
                className="input input-bordered focus:input-primary focus:outline-none"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                placeholder="admin"
                required
              />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Password</span></label>
              <input
                type="password"
                className="input input-bordered focus:input-primary focus:outline-none"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                required
              />
            </div>
            {error && <div className="alert alert-error py-2 text-sm">{error}</div>}
            <button type="submit" disabled={loading} className="btn btn-primary w-full gap-2 mt-2">
              {loading ? <span className="loading loading-spinner loading-sm"></span> : null}
              Sign In
            </button>
          </form>

          <p className="text-xs text-center text-base-content/30 mt-4">
            Demo: <span className="font-mono">admin</span> / <span className="font-mono">pharma2024</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// AI Assistant
function AIAssistant({ products }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm your PharmaVault AI assistant. Ask me which medicine might be suitable for your symptoms!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const productList = products.map(p =>
        `- ${p.name} (${p.category || 'General'}): ${p.Information}`
      ).join('\n');

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are a helpful pharmaceutical assistant for PharmaVault. You help users find suitable medications from our catalog based on their symptoms or needs. Always recommend consulting a doctor before taking any medication. Here are our available products:\n\n${productList}\n\nKeep responses concise and helpful. Always add a disclaimer to consult a healthcare professional.`,
          messages: [{ role: 'user', content: userMsg }]
        })
      });
      const data = await response.json();
      const text = data.content?.map(c => c.text || '').join('') || 'Sorry, I could not process that.';
      setMessages(prev => [...prev, { role: 'assistant', text }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Sorry, I encountered an error. Please try again.' }]);
    }
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 btn btn-primary btn-circle w-14 h-14 shadow-lg animate-pulse-glow z-50"
        title="AI Assistant"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md glass-card flex flex-col" style={{ height: '500px' }}>
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-base-300/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <span className="text-sm">🤖</span>
                </div>
                <div>
                  <p className="font-display font-bold text-sm">Pharma AI</p>
                  <p className="text-xs text-base-content/40">Medicine assistant</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="btn btn-ghost btn-circle btn-sm">✕</button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-br-sm'
                      : 'bg-base-200 text-base-content rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-base-200 rounded-2xl rounded-bl-sm px-4 py-3">
                    <span className="loading loading-dots loading-sm text-primary"></span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-base-300/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Describe your symptoms..."
                  className="input input-bordered input-sm flex-1 focus:input-primary focus:outline-none"
                />
                <button onClick={sendMessage} disabled={loading} className="btn btn-primary btn-sm btn-circle">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Product Form
function ProductForm({ editProduct, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: editProduct?.name || '',
    Information: editProduct?.Information || '',
    category: editProduct?.category || CATEGORIES[0],
    usage: editProduct?.usage || '',
    sideEffects: editProduct?.sideEffects || '',
    Image: editProduct?.Image || '',
  });
  const [preview, setPreview] = useState(editProduct?.Image || '');
  const [saving, setSaving] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      setForm(f => ({ ...f, Image: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  };

  return (
    <div className="glass-card p-6">
      <h3 className="font-display font-bold text-xl mb-6">
        {editProduct ? `Edit: ${editProduct.name}` : 'Add New Product'}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Product Name *</span></label>
            <input
              type="text"
              className="input input-bordered focus:input-primary focus:outline-none"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              required
            />
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Category</span></label>
            <select
              className="select select-bordered focus:select-primary focus:outline-none"
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            >
              {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Description</span></label>
          <textarea
            className="textarea textarea-bordered focus:textarea-primary focus:outline-none resize-none"
            rows={3}
            value={form.Information}
            onChange={e => setForm(f => ({ ...f, Information: e.target.value }))}
          />
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Usage Instructions</span></label>
          <textarea
            className="textarea textarea-bordered focus:textarea-primary focus:outline-none resize-none"
            rows={2}
            value={form.usage}
            onChange={e => setForm(f => ({ ...f, usage: e.target.value }))}
          />
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Side Effects</span></label>
          <textarea
            className="textarea textarea-bordered focus:textarea-primary focus:outline-none resize-none"
            rows={2}
            value={form.sideEffects}
            onChange={e => setForm(f => ({ ...f, sideEffects: e.target.value }))}
          />
        </div>

        {/* Image Upload */}
        <div className="form-control">
          <label className="label"><span className="label-text text-xs font-semibold uppercase tracking-wide">Product Image</span></label>
          <div className="flex gap-4 items-start">
            <label className="btn btn-ghost btn-sm border border-base-300 gap-2 cursor-pointer flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Upload Image
              <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </label>
            {preview && (
              <div className="relative">
                <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded-lg border border-base-300" />
                <button
                  type="button"
                  onClick={() => { setPreview(''); setForm(f => ({ ...f, Image: '' })); }}
                  className="absolute -top-2 -right-2 btn btn-error btn-circle btn-xs"
                >✕</button>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn btn-primary gap-2">
            {saving && <span className="loading loading-spinner loading-sm"></span>}
            {editProduct ? 'Save Changes' : 'Add Product'}
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
          )}
        </div>
      </form>
    </div>
  );
}

// Main Admin Dashboard
export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(authService.isLoggedIn());
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const fetchData = async () => {
    setLoading(true);
    const [prodRes, statsRes] = await Promise.all([
      api.getAllProducts(),
      api.getStats()
    ]);
    setProducts(prodRes.data);
    setStats(statsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <LoginForm onLogin={() => setIsLoggedIn(true)} />;
  }

  const handleSaveProduct = async (formData) => {
    if (editProduct) {
      await api.updateProduct(editProduct.id, formData);
      setEditProduct(null);
    } else {
      await api.createProduct(formData);
      setShowAddForm(false);
    }
    await fetchData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await api.deleteProduct(id);
    await fetchData();
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pharma-products.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (Array.isArray(imported)) {
          localStorage.setItem('pharma-products', JSON.stringify(imported));
          await fetchData();
        }
      } catch {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen px-4 py-10 page-enter">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 gap-4">
          <div>
            <div className="tag-pill mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 animate-pulse"></span>
              {authService.getUser()} · Admin Panel
            </div>
            <h1 className="section-heading text-4xl">Dashboard</h1>
          </div>
          <div className="flex gap-2">
            <button onClick={handleExport} className="btn btn-ghost btn-sm border border-base-300 gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export
            </button>
            <label className="btn btn-ghost btn-sm border border-base-300 gap-2 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Import
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs tabs-boxed mb-8 bg-base-200/50 p-1 rounded-xl w-fit">
          <button onClick={() => setActiveTab('dashboard')} className={`tab rounded-lg ${activeTab === 'dashboard' ? 'tab-active bg-base-100 shadow' : ''}`}>Dashboard</button>
          <button onClick={() => setActiveTab('products')} className={`tab rounded-lg ${activeTab === 'products' ? 'tab-active bg-base-100 shadow' : ''}`}>Products</button>
          <button onClick={() => { setActiveTab('add'); setShowAddForm(true); setEditProduct(null); }} className={`tab rounded-lg ${activeTab === 'add' ? 'tab-active bg-base-100 shadow' : ''}`}>
            + Add Product
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {loading ? (
              <div className="flex justify-center py-16">
                <span className="loading loading-spinner loading-lg text-primary"></span>
              </div>
            ) : (
              <>
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="stat-card">
                    <p className="text-xs font-mono text-base-content/40 uppercase tracking-wide">Total Products</p>
                    <p className="font-display text-4xl font-bold text-primary">{stats?.total || 0}</p>
                  </div>
                  <div className="stat-card">
                    <p className="text-xs font-mono text-base-content/40 uppercase tracking-wide">Categories</p>
                    <p className="font-display text-4xl font-bold text-primary">{stats?.categories || 0}</p>
                  </div>
                  <div className="stat-card">
                    <p className="text-xs font-mono text-base-content/40 uppercase tracking-wide">Favorites</p>
                    <p className="font-display text-4xl font-bold text-primary">
                      {JSON.parse(localStorage.getItem('pharma-favorites') || '[]').length}
                    </p>
                  </div>
                </div>

                {/* Most Viewed */}
                {stats?.mostViewed?.length > 0 && (
                  <div className="glass-card p-6">
                    <h3 className="font-display font-bold text-lg mb-4">Most Viewed Products</h3>
                    <div className="space-y-3">
                      {stats.mostViewed.map((p, i) => (
                        <div key={p.id} className="flex items-center gap-4">
                          <span className="font-mono text-xs text-base-content/30 w-4">{i + 1}</span>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-sm">{p.name}</span>
                              <span className="text-xs text-base-content/40 font-mono">{p.views} views</span>
                            </div>
                            <progress
                              className="progress progress-primary h-1.5 w-full"
                              value={p.views}
                              max={Math.max(...stats.mostViewed.map(x => x.views), 1)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Product List */}
                <div className="glass-card p-6">
                  <h3 className="font-display font-bold text-lg mb-4">Product Overview</h3>
                  <div className="overflow-x-auto">
                    <table className="table table-sm">
                      <thead>
                        <tr className="text-xs font-mono uppercase tracking-wide text-base-content/40">
                          <th>ID</th>
                          <th>Name</th>
                          <th>Category</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(p => (
                          <tr key={p.id} className="hover:bg-base-200/50 transition-colors">
                            <td className="font-mono text-xs text-base-content/30">#{p.id}</td>
                            <td className="font-medium">{p.name}</td>
                            <td>
                              {p.category && (
                                <span className="tag-pill">{p.category}</span>
                              )}
                            </td>
                            <td>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => { setEditProduct(p); setActiveTab('add'); }}
                                  className="btn btn-ghost btn-xs"
                                >Edit</button>
                                <button
                                  onClick={() => handleDelete(p.id)}
                                  className="btn btn-ghost btn-xs text-error"
                                >Delete</button>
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
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="glass-card p-6">
            <h3 className="font-display font-bold text-xl mb-6">All Products</h3>
            {loading ? (
              <div className="flex justify-center py-8">
                <span className="loading loading-spinner loading-md text-primary"></span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr className="text-xs font-mono uppercase tracking-wide text-base-content/40">
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-base-200/30 transition-colors">
                        <td>
                          {p.Image
                            ? <img src={p.Image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            : <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center text-base-content/30 text-xs">?</div>
                          }
                        </td>
                        <td className="font-display font-bold">{p.name}</td>
                        <td>{p.category && <span className="tag-pill">{p.category}</span>}</td>
                        <td className="max-w-xs">
                          <p className="text-sm text-base-content/60 truncate">{p.Information || '—'}</p>
                        </td>
                        <td>
                          <div className="flex gap-1">
                            <button
                              onClick={() => { setEditProduct(p); setActiveTab('add'); }}
                              className="btn btn-ghost btn-xs border border-base-300"
                            >Edit</button>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="btn btn-ghost btn-xs text-error border border-error/30"
                            >Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Add/Edit Tab */}
        {activeTab === 'add' && (
          <ProductForm
            editProduct={editProduct}
            onSave={handleSaveProduct}
            onCancel={editProduct ? () => { setEditProduct(null); setActiveTab('dashboard'); } : null}
          />
        )}
      </div>

      {/* AI Assistant */}
      <AIAssistant products={products} />
    </div>
  );
}
