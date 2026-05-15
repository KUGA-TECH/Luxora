export default function FashionStore() { const products = [ { name: "Costume Éclipse", price: "129€", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=1200&auto=format&fit=crop", }, { name: "Sneakers Nova", price: "89€", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop", }, { name: "Veste Urban Black", price: "99€", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop", }, { name: "Chaussures Prestige", price: "149€", image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1200&auto=format&fit=crop", }, ];

return ( <div className="bg-black text-white min-h-screen overflow-x-hidden"> {/* HERO */} <section className="relative h-screen flex items-center justify-center text-center px-6" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", }} > <div className="absolute inset-0 bg-black/70"></div>

<div className="relative z-10 max-w-3xl animate-fade-in">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide leading-tight">
        Urban <span className="text-yellow-400">Elegance</span>
      </h1>

      <p className="mt-6 text-lg md:text-xl text-gray-300">
        Le style rencontre le futur. Costumes élégants, sneakers modernes
        et vestes premium dans une ambiance néon ultra tendance.
      </p>

      <button className="mt-8 bg-yellow-400 text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-110 hover:bg-yellow-300 transition-all duration-300 shadow-2xl">
        Explorer la collection
      </button>
    </div>
  </section>

  {/* NAVBAR */}
  <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10 px-8 py-4 flex items-center justify-between">
    <h2 className="text-2xl font-bold tracking-widest text-yellow-400">
      LUXORA
    </h2>

    <div className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
      <a href="#" className="hover:text-yellow-400 transition">
        Accueil
      </a>
      <a href="#products" className="hover:text-yellow-400 transition">
        Produits
      </a>
      <a href="#about" className="hover:text-yellow-400 transition">
        À propos
      </a>
      <a href="#contact" className="hover:text-yellow-400 transition">
        Contact
      </a>
    </div>
  </nav>

  {/* PRODUCTS */}
  <section id="products" className="py-24 px-6 md:px-16">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold">
        Collection <span className="text-yellow-400">Exclusive</span>
      </h2>
      <p className="text-gray-400 mt-4 text-lg">
        Des pièces pensées pour ceux qui veulent entrer dans une pièce comme
        une Lamborghini dans un tunnel néon. 🚀
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((product, index) => (
        <div
          key={index}
          className="group bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-white/10"
        >
          <div className="overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>

          <div className="p-6">
            <h3 className="text-2xl font-bold">{product.name}</h3>
            <p className="text-yellow-400 text-xl mt-2 font-semibold">
              {product.price}
            </p>

            <button className="mt-5 w-full py-3 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition duration-300 hover:scale-105">
              Acheter maintenant
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>

  {/* FEATURE SECTION */}
  <section
    id="about"
    className="py-28 px-6 md:px-16 bg-gradient-to-r from-zinc-950 to-zinc-900"
  >
    <div className="grid md:grid-cols-2 gap-16 items-center">
      <div>
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
          alt="fashion"
          className="rounded-3xl shadow-2xl hover:scale-105 transition duration-700"
        />
      </div>

      <div>
        <h2 className="text-5xl font-bold leading-tight">
          Une mode qui fait tourner les regards ✨
        </h2>

        <p className="mt-6 text-gray-400 text-lg leading-relaxed">
          LUXORA mélange élégance, streetwear et énergie futuriste. Chaque
          détail a été pensé pour créer une expérience premium: animations
          fluides, ambiance sombre sophistiquée et produits stylés.
        </p>

        <div className="mt-8 flex gap-6 flex-wrap">
          <div className="bg-zinc-800 px-6 py-4 rounded-2xl border border-white/10 hover:border-yellow-400 transition">
            <h3 className="text-3xl font-bold text-yellow-400">+500</h3>
            <p className="text-gray-400">Clients satisfaits</p>
          </div>

          <div className="bg-zinc-800 px-6 py-4 rounded-2xl border border-white/10 hover:border-yellow-400 transition">
            <h3 className="text-3xl font-bold text-yellow-400">24h</h3>
            <p className="text-gray-400">Livraison rapide</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* NEWSLETTER */}
  <section className="py-24 px-6 text-center">
    <div className="max-w-3xl mx-auto bg-zinc-900 border border-white/10 rounded-3xl p-10 shadow-2xl">
      <h2 className="text-4xl font-bold">
        Rejoins le cercle <span className="text-yellow-400">LUXORA</span>
      </h2>

      <p className="text-gray-400 mt-4 text-lg">
        Reçois les nouvelles collections et offres exclusives directement
        dans ta boîte mail.
      </p>

      <div className="mt-8 flex flex-col md:flex-row gap-4">
        <input
          type="email"
          placeholder="Ton adresse email"
          className="flex-1 px-5 py-4 rounded-2xl bg-black border border-white/10 outline-none focus:border-yellow-400"
        />

        <button className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300">
          S'inscrire
        </button>
      </div>
    </div>
  </section>

  {/* FOOTER */}
  <footer
    id="contact"
    className="border-t border-white/10 py-10 text-center text-gray-500"
  >
    <p>© 2026 LUXORA Fashion Store. Tous droits réservés.</p>
  </footer>

  {/* ANIMATIONS */}
  <style>{`
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fade-in {
      animation: fadeIn 1.2s ease forwards;
    }
  `}</style>
</div>

); }