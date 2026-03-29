export default function About() {
  const values = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
          />
        </svg>
      ),
      title: "Quality Assured",
      description:
        "Every product undergoes rigorous quality control and meets international pharmaceutical standards.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
          />
        </svg>
      ),
      title: "Innovation Driven",
      description:
        "We invest in research and development to bring cutting-edge pharmaceutical solutions to market.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
      title: "Patient Centered",
      description:
        "Our mission is improving patient outcomes through accessible, effective pharmaceutical products.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
          />
        </svg>
      ),
      title: "Global Standards",
      description:
        "Compliant with WHO, FDA, and EMA regulations, ensuring global distribution confidence.",
    },
  ];

  const stats = [
    { value: "7+", label: "Products" },
    { value: "15+", label: "Years Experience" },
    { value: "40+", label: "Countries Served" },
    { value: "99%", label: "Quality Rate" },
  ];

  return (
    <div className="min-h-screen page-enter">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 tag-pill mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            Est. 2009 · Pharmaceutical Excellence
          </div>
          <h1 className="section-heading text-5xl sm:text-6xl mb-6 leading-none">
            HUSH KELIB SIZ
            <br />
            <span className="text-primary">BU VELTA FORM</span>
          </h1>
          <p className="text-lg text-base-content/60 max-w-2xl mx-auto leading-relaxed">
            Biz velta farm sizlarning sog'lig'ingiz uchun qayg'uramiz!
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="flex justify-center items-end py-12 px-4 border-y border-base-300/50 bg-base-200/30">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-sm opacity-60">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 sm:p-12">
            <h2 className="section-heading text-2xl mb-4">Velta</h2>
            <p>
              💊 <b>Sog‘ligingiz – bizning ustuvor vazifamiz!</b>
            </p>

            <p>
              Bizning kompaniyamiz sizga ishonchli, sifatli va samarali dori
              vositalarini taqdim etadi.
            </p>

            <ul>
              <li>✅ Keng turdagi mahsulotlar</li>
              <li>✅ Yuqori sifat kafolati</li>
              <li>✅ Hamyonbop narxlar</li>
            </ul>

            <p>
              Bugun biz bilan sog‘ligingizni ishonchli qo‘llarga topshiring!
            </p>

            <p>📞 Hoziroq bog‘laning va eng yaxshisini tanlang!</p>
            {/* <p className="text-base-content/70 leading-relaxed">
              Our platform provides healthcare professionals, administrators,
              and patients with transparent, accessible information about every
              product we carry — from detailed usage instructions to
              comprehensive side-effect profiles.
            </p> */}
          </div>
        </div>
      </section>

      {/* Values */}
      {/* <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-heading text-2xl mb-10 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="glass-card p-6 group hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  {value.icon}
                </div>
                <h3 className="font-display font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-base-content/60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
}
