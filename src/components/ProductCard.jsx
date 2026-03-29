import { useState } from 'react';
import { Link } from 'react-router-dom';
import { favoritesService, authService } from '../services/api';

const categoryColors = {
  'Anti-inflammatory': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'Supplement': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'Cardiovascular': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'Antihistamine': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Gastric': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'Vitamin': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Neurological': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
};

export default function ProductCard({ product, onDelete, onFavoriteChange }) {
  const [isFav, setIsFav] = useState(favoritesService.isFavorite(product.id));
  const [deleting, setDeleting] = useState(false);
  const isAdmin = authService.isLoggedIn();

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nowFav = favoritesService.toggle(product.id);
    setIsFav(nowFav);
    onFavoriteChange?.();
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setDeleting(true);
    await onDelete?.(product.id);
  };

  const categoryClass = categoryColors[product.category] || 'bg-primary/10 text-primary';

  return (
    <div className="product-card group relative animate-slide-up">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative h-44 bg-base-200 overflow-hidden">
          {product.Image ? (
            <img
              src={product.Image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-base-200 to-base-300">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-primary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <span className="text-xs text-base-content/30 font-mono">No image</span>
            </div>
          )}

          {/* Category badge */}
          {product.category && (
            <div className="absolute top-3 left-3">
              <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-full ${categoryClass}`}>
                {product.category}
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link to={`/product/${product.id}`} className="group/title">
            <h3 className="font-display font-bold text-base leading-tight group-hover/title:text-primary transition-colors duration-200">
              {product.name}
            </h3>
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Favorite */}
            <button
              onClick={handleFavorite}
              className={`btn btn-ghost btn-xs btn-circle transition-all duration-200 ${
                isFav ? 'text-red-500 hover:text-red-600' : 'text-base-content/30 hover:text-red-400'
              }`}
              title={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Delete (admin only) */}
            {isAdmin && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="btn btn-ghost btn-xs btn-circle text-base-content/30 hover:text-error hover:bg-error/10 transition-all duration-200"
                title="Delete product"
              >
                {deleting ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="text-sm text-base-content/60 leading-relaxed line-clamp-2">
          {product.Information || 'No description available.'}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <Link
            to={`/product/${product.id}`}
            className="text-xs font-semibold text-primary hover:text-secondary transition-colors duration-200 flex items-center gap-1"
          >
            View details
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <span className="text-xs text-base-content/30 font-mono">#{product.id}</span>
        </div>
      </div>
    </div>
  );
}
