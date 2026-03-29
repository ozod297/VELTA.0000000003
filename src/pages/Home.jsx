import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen page-enter">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center px-4">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-primary/8" />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="inline-flex items-center gap-2 tag-pill mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            {/* Pharmaceutical Management System */}
          </div>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold leading-none mb-6 animate-slide-up">
            VELTA
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              FARM.
            </span>
          </h1>

          <p
            className="text-xl text-base-content/60 max-w-xl mb-10 leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            Hush kelibsiz.
          </p>

          <div
            className="flex flex-wrap gap-4 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Link to="/products" className="btn-primary-glow btn btn-lg gap-2">
              Products
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
            <Link
              to="/about"
              className="btn btn-ghost btn-lg border border-base-300"
            >
              Learn More
            </Link>
          </div>

          {/* Mini stats */}
          {/* <div
              className="flex gap-8 mt-16 animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              {[
                { value: "7", label: "Products" },
                { value: "7", label: "Categories" },
                { value: "∞", label: "Scalable" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-display text-2xl font-bold text-primary">
                    {s.value}
                  </div>
                  <div className="text-xs text-base-content/40 font-mono">
                    {s.label}
                  </div>
                </div>
              ))}
            </div> */}
        </div>
      </section>

      {/* Features strip */}
      {/* <section className="py-16 px-4 border-t border-base-300/50 bg-base-200/20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              icon: "🔍",
              title: "Smart Search",
              desc: "Real-time product search and filtering across your entire catalog.",
            },
            {
              icon: "🔐",
              title: "Admin Control",
              desc: "Secure admin panel to add, edit, and manage pharmaceutical products.",
            },
            {
              icon: "🤖",
              title: "AI Assistant",
              desc: "Get personalized medicine recommendations powered by Claude AI.",
            },
          ].map((f, i) => (
            <div key={i} className="flex gap-4">
              <div className="text-2xl flex-shrink-0">{f.icon}</div>
              <div>
                <h3 className="font-display font-bold mb-1">{f.title}</h3>
                <p className="text-sm text-base-content/50 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section> */}
    </div>
  );
}
