import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api, favoritesService, authService } from '../services/api';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFav, setIsFav] = useState(false);
  const isAdmin = authService.isLoggedIn();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.getProduct(id);
        setProduct(res.data);
        setIsFav(favoritesService.isFavorite(res.data.id));
      } catch {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleFav = () => {
    const nowFav = favoritesService.toggle(product.id);
    setIsFav(nowFav);
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    await api.deleteProduct(product.id);
    navigate('/products');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-sm text-base-content/40 font-mono">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <div className="text-6xl">💊</div>
        <h2 className="section-heading text-2xl">Product Not Found</h2>
        <p className="text-base-content/50">{error}</p>
        <Link to="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  const sections = [
    {
      icon: '📋',
      title: 'Description',
      content: product.Information || 'No description available.',
    },
    {
      icon: '💊',
      title: 'Usage Instructions',
      content: product.usage || 'Usage information not available.',
    },
    {
      icon: '⚠️',
      title: 'Side Effects',
      content: product.sideEffects || 'Side effect information not available.',
    },
  ];

  return (
    <div className="min-h-screen px-4 py-10 page-enter">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-base-content/40 mb-8">
          <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-base-content/70">{product.name}</span>
        </div>

        {/* Main Card */}
        <div className="glass-card overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="h-64 md:h-auto bg-base-200 relative">
              {product.Image ? (
                <img
                  src={product.Image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-base-200 to-base-300">
                  <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <span className="text-sm text-base-content/30 font-mono">No image available</span>
                </div>
              )}
            </div>

            {/* Header Info */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                {product.category && (
                  <span className="tag-pill mb-4 inline-block">{product.category}</span>
                )}
                <h1 className="font-display text-4xl font-bold mb-4">{product.name}</h1>
                <p className="text-base-content/60 leading-relaxed">
                  {product.Information || 'No description available.'}
                </p>
              </div>

              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={handleFav}
                  className={`btn btn-sm gap-2 ${isFav ? 'btn-error text-white' : 'btn-ghost border border-base-300'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {isFav ? 'Favorited' : 'Favorite'}
                </button>

                {isAdmin && (
                  <>
                    <Link to={`/admin?edit=${product.id}`} className="btn btn-sm btn-ghost border border-base-300 gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </Link>
                    <button onClick={handleDelete} className="btn btn-sm btn-error btn-outline gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Detail Sections */}
        <div className="grid grid-cols-1 gap-4">
          {sections.map((section, i) => (
            <div key={i} className="glass-card p-6">
              <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                <span>{section.icon}</span>
                {section.title}
              </h3>
              <p className="text-base-content/70 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Back */}
        <div className="mt-8">
          <Link to="/products" className="btn btn-ghost gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}
