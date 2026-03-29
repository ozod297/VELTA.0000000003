import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { api, favoritesService } from "../services/api";

export default function Favorites() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    const favIds = favoritesService.get();
    if (favIds.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    const res = await api.getAllProducts();
    const favProducts = res.data.filter((p) => favIds.includes(p.id));
    setProducts(favProducts);
    setLoading(false);
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleDelete = async (id) => {
    await api.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleFavoriteChange = () => {
    fetchFavorites();
  };

  const clearAll = () => {
    localStorage.setItem("pharma-favorites", "[]");
    setProducts([]);
  };

  return (
    <div className="min-h-screen px-4 py-10 page-enter">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <div className="tag-pill mb-3">{products.length} saved</div>
            <h1 className="section-heading text-4xl">Mening sevimlilarim</h1>
          </div>
          {products.length > 0 && (
            <button
              onClick={clearAll}
              className="btn btn-ghost btn-sm text-error hover:bg-error/10 border border-error/30"
            >
              Clear All
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-6">
            <div className="w-20 h-20 rounded-3xl bg-base-200 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10 text-base-content/20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="font-display font-bold text-xl mb-2">
                No favorites yet
              </h3>
              <p className="text-base-content/40 mb-4">
                Save products you want to revisit
              </p>
              <Link to="/products" className="btn btn-primary btn-sm">
                Browse Products
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onDelete={handleDelete}
                onFavoriteChange={handleFavoriteChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
