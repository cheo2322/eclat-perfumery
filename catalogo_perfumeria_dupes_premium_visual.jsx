import React from 'react';

const asset = (filename) => new URL(`./${filename}`, import.meta.url).href;

export default function CatalogoPerfumes() {
  const collections = [
    {
      id: 'daily',
      title: 'COLECCIÓN DAILY',
      subtitle: 'Eau de Parfum — Uso diario',
      concentration: '18–20%',
      prices: '30 ml $15  |  50 ml $25  |  100 ml $50',
      description: 'Frescura, elegancia y versatilidad para uso diario.',
      accent: 'text-sky-300',
      border: 'border-sky-400/30',
      palette: 'from-sky-950 via-slate-950 to-emerald-950',
      products: [
        {
          name: 'Blue Veil',
          inspired: 'Bleu de Chanel',
          profile: 'Blue elegante',
          notes: 'Pomelo, incienso, sándalo',
          image: asset('VELVE BLUE.png'),
        },
        {
          name: 'Aqua Nero',
          inspired: 'Acqua di Gio',
          profile: 'Marino cítrico',
          notes: 'Bergamota, romero, musk',
          image: asset('AQUA NERO.png'),
        },
        {
          name: 'Silver Peak',
          inspired: 'Silver Mountain Water',
          profile: 'Clean luxury',
          notes: 'Té verde, cítricos, musk',
          image: asset('SILVER PEAK.png'),
        },
        {
          name: 'Ocean Sage',
          inspired: 'Wood Sage & Sea Salt',
          profile: 'Acuático mineral',
          notes: 'Sal marina, salvia, ambrette',
          image: asset('OCEAN SAGE.png'),
        },
        {
          name: 'Green Irish',
          inspired: 'Green Irish Tweed',
          profile: 'Verde sofisticado',
          notes: 'Verbena, hojas verdes, ámbar',
          image: asset('GREEN IRISH.png'),
        },
      ],
    },
    {
      id: 'icons',
      title: 'COLECCIÓN ICONS',
      subtitle: 'Best sellers comerciales',
      concentration: '18–20%',
      prices: '30 ml $17  |  50 ml $30  |  100 ml $60',
      description:
        'Fragancias memorables, seductoras y de alta rotación comercial.',
      accent: 'text-rose-300',
      border: 'border-rose-400/30',
      palette: 'from-rose-950 via-stone-950 to-amber-950',
      products: [
        {
          name: 'Midnight Coffee',
          inspired: 'Black Opium',
          profile: 'Gourmand sexy',
          notes: 'Café, vainilla, flores blancas',
          image: asset('MIDNIGHT COFFEE.png'),
        },
        {
          name: 'Velvet Rose',
          inspired: 'Delina',
          profile: 'Floral rosado',
          notes: 'Rosa turca, lichi, musk',
          image: asset('VELVET ROSE.png'),
        },
        {
          name: 'Crimson 540',
          inspired: 'Baccarat Rouge 540',
          profile: 'Dulce mineral',
          notes: 'Azafrán, amberwood, cedro',
          image: asset('CRIMSON 540.png'),
        },
        {
          name: 'Femme Fatale',
          inspired: 'Good Girl',
          profile: 'Dulce elegante',
          notes: 'Almendra, cacao, tonka',
          image: asset('FEMME FATALE.png'),
        },
        {
          name: 'Coco Velvet',
          inspired: 'Coco Mademoiselle',
          profile: 'Chic femenino',
          notes: 'Naranja, rosa, patchouli',
          image: asset('COCO VELVET.png'),
        },
        {
          name: 'Golden Fantasy',
          inspired: 'Fantasy',
          profile: 'Dulce juvenil',
          notes: 'Kiwi, cupcake, musk',
          image: asset('GOLDEN FANTASY.png'),
        },
      ],
    },
    {
      id: 'dark',
      title: 'COLECCIÓN DARK',
      subtitle: 'Niche / Elixir',
      concentration: '25–30%',
      prices: '30 ml $20  |  50 ml $40  |  100 ml $70',
      description: 'Perfiles densos, nocturnos y de carácter intenso.',
      accent: 'text-amber-300',
      border: 'border-amber-400/30',
      palette: 'from-black via-stone-950 to-yellow-950',
      products: [
        {
          name: 'Desert Leather',
          inspired: 'Ombré Leather',
          profile: 'Cuero oscuro',
          notes: 'Cardamomo, cuero, ámbar',
          image: asset('DESERT LEATHER.png'),
        },
        {
          name: 'Noir Tobacco',
          inspired: 'Tobacco Vanille',
          profile: 'Tabaco vainilla',
          notes: 'Tabaco, cacao, vainilla',
          image: asset('NOIR TOBACOO.png'),
        },
        {
          name: 'Oud Empire',
          inspired: 'Oud Ispahan',
          profile: 'Oud rosa',
          notes: 'Rosa, oud, resinas',
          image: asset('OUD EMPIRE.png'),
        },
        {
          name: 'Absolute Night',
          inspired: 'Stronger With You Absolutely',
          profile: 'Dulce boozy',
          notes: 'Ron, vainilla, chestnut',
          image: asset('ABSOLUTE NIGHT.png'),
        },
        {
          name: 'Shadow Elixir',
          inspired: 'Sauvage Elixir',
          profile: 'Aromático oscuro',
          notes: 'Canela, lavanda, ambroxan',
          image: asset('SHADOW ELIXIR.png'),
        },
      ],
    },
    {
      id: 'bodymist',
      title: 'BODY SPLASH COLLECTION',
      subtitle: 'Body Splash — Frescura ligera para cada momento',
      concentration: '3–5%',
      prices: '250 ml $12',
      description:
        'Body splash ligeros, refrescantes y juveniles para reaplicación constante durante el día.',
      accent: 'text-cyan-300',
      border: 'border-cyan-400/30',
      palette: 'from-cyan-950 via-slate-950 to-pink-950',
      products: [
        {
          name: 'Candy Bloom',
          inspired: 'Love Spell',
          profile: 'Frutal dulce',
          notes: 'Durazno, flores dulces, musk',
          image: asset('CANDY BLOOM.png'),
        },
        {
          name: 'Aqua Kiss',
          inspired: 'Aqua Kiss',
          profile: 'Fresh clean',
          notes: 'Fresia, margarita, musk',
          image: asset('AQUA KISS.png'),
        },
        {
          name: 'Coconut Dream',
          inspired: 'Coconut Passion',
          profile: 'Coco vainilla',
          notes: 'Coco, vainilla, flores cremosas',
          image: asset('COCONUT DREAM.png'),
        },
        {
          name: 'Berry Temptation',
          inspired: 'Pure Seduction',
          profile: 'Frutos rojos',
          notes: 'Frutos rojos, ciruela, musk',
          image: asset('BERRY TEMPTATION.png'),
        },
        {
          name: 'Velvet Splash',
          inspired: 'Velvet Petals',
          profile: 'Floral cremoso',
          notes: 'Almendra, floral suave, crema',
          image: asset('VELVET ROSE.png'),
        },
      ],
    },
  ];

  const totalProducts = collections.reduce(
    (sum, collection) => sum + collection.products.length,
    0,
  );
  const hasInvalidCollections = collections.some(
    (collection) =>
      !collection.id ||
      !collection.title ||
      !Array.isArray(collection.products) ||
      collection.products.length === 0,
  );
  const hasInvalidProducts = collections.some((collection) =>
    collection.products.some(
      (product) =>
        !product.name ||
        !product.inspired ||
        !product.profile ||
        !product.notes ||
        !product.image,
    ),
  );

  console.assert(collections.length === 4, 'Expected 4 catalog collections.');
  console.assert(totalProducts === 21, 'Expected 21 products in the catalog.');
  console.assert(
    !hasInvalidCollections,
    'Every collection must have id, title and products.',
  );
  console.assert(
    !hasInvalidProducts,
    'Every product must have name, inspiration, profile, notes and image.',
  );

  const LuxuryImage = ({ image, name, isSplash = false }) => {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 to-transparent" />

        {/* <div
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 ${isSplash ? 'h-48 w-24 rounded-[1.5rem]' : 'h-40 w-28 rounded-[2rem]'} overflow-hidden border border-white/15 bg-black/20 shadow-[0_30px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl`}
        >
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.35),transparent_25%,transparent_60%,rgba(255,255,255,0.08))]" />
          <div
            className={`absolute left-1/2 top-0 -translate-x-1/2 ${isSplash ? 'top-2 h-3 w-10 rounded-full' : 'h-7 w-14 rounded-b-xl'} border border-white/10 bg-zinc-950`}
          />

          <div className="absolute inset-x-3 bottom-4 rounded-xl border border-white/10 bg-black/35 px-2 py-2 text-center backdrop-blur-md">
            <p className="text-[8px] tracking-[0.35em] text-white/80">
              ÉCLAT · by Toni Páez
            </p>
            <div className="mx-auto my-1 h-px w-6 bg-white/20" />
            <p className="text-[7px] uppercase text-white/50">
              {isSplash ? 'Body Splash' : 'Luxury Fragrance'}
            </p>
          </div>
        </div> */}
      </div>
    );
  };

  const SectionIntro = ({ title, subtitle, children }) => (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">
          ÉCLAT PARFUMS · by Toni Páez
        </p>
        <h2 className="mb-5 text-4xl font-light tracking-wide md:text-6xl">
          {title}
        </h2>
        <p className="text-lg leading-relaxed text-neutral-400">{subtitle}</p>
      </div>
      {children}
    </section>
  );

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-white">
      <header className="relative flex min-h-[82vh] items-center justify-center overflow-hidden border-b border-white/10 bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#313131,transparent_35%),radial-gradient(circle_at_bottom_right,#0f766e33,transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,#ffffff12_50%,transparent_100%)] opacity-25" />
        <div className="relative z-10 max-w-5xl px-6 text-center">
          <h1 className="mb-6 text-6xl font-light tracking-[0.28em] md:text-8xl">
            ÉCLAT
          </h1>
          <p className="text-sm uppercase tracking-[0.45em] text-neutral-300 md:text-lg">
            Inspired Luxury Fragrances — by Toni Páez
          </p>
          <p className="mx-auto mt-8 max-w-2xl leading-relaxed text-neutral-400">
            Perfumería inspirada en perfiles olfativos de lujo. Alta
            concentración, estética minimalista y carácter comercial premium.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <div className="rounded-full border border-white/20 bg-white/5 px-6 py-3">
              30 ml desde $10
            </div>
            <div className="rounded-full border border-white/20 bg-white/5 px-6 py-3">
              50 ml desde $25
            </div>
            <div className="rounded-full border border-white/20 bg-white/5 px-6 py-3">
              100 ml desde $50
            </div>
          </div>
        </div>
      </header>

      <SectionIntro
        title="Catálogo comercial"
        subtitle="Explora las colecciones por perfil aromático, concentración y estilo visual."
      />

      <main className="mx-auto max-w-7xl space-y-24 px-6 pb-20">
        {collections.map((collection) => (
          <section
            key={collection.id}
            className={`overflow-hidden rounded-[2rem] border ${collection.border} bg-neutral-900/55 shadow-2xl`}
          >
            <div className="flex flex-col gap-6 border-b border-white/10 p-8 md:flex-row md:items-end md:justify-between md:p-10">
              <div>
                <p
                  className={`mb-3 text-xs uppercase tracking-[0.35em] ${collection.accent}`}
                >
                  {collection.subtitle}
                </p>
                <h2 className="text-4xl font-light tracking-wide md:text-5xl">
                  {collection.title}
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-neutral-400">
                  {collection.description}
                </p>
              </div>
              <div className="space-y-2 text-left text-sm text-neutral-300 md:text-right">
                <p>
                  Concentración:{' '}
                  <span className="font-semibold text-white">
                    {collection.concentration}
                  </span>
                </p>
                <p className="inline-block rounded-full border border-white/15 bg-white/5 px-5 py-2">
                  {collection.prices}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {collection.products.map((product) => (
                <article
                  key={product.name}
                  className="group border-t border-white/10 bg-neutral-950/40 sm:border-t-0 sm:border-l first:border-l-0"
                >
                  <div
                    className={`relative h-72 overflow-hidden bg-gradient-to-br ${collection.palette}`}
                  >
                    <LuxuryImage
                      image={product.image}
                      name={product.name}
                      isSplash={collection.id === 'bodymist'}
                    />
                  </div>
                  <div className="min-h-[230px] p-6 text-center">
                    <h3 className="text-2xl font-light tracking-wide text-white">
                      {product.name}
                    </h3>
                    <div className="mx-auto my-4 h-px w-12 bg-white/30" />
                    <p className="text-sm text-neutral-300">
                      <span className="font-semibold text-white">
                        Inspiración:
                      </span>{' '}
                      {product.inspired}
                    </p>
                    <p className="mt-2 text-sm text-neutral-300">
                      <span className="font-semibold text-white">Perfil:</span>{' '}
                      {product.profile}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                      <span className="font-semibold text-white">Notas:</span>
                      <br />
                      {product.notes}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>

      <section className="border-y border-white/10 bg-black px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 text-center md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="mb-3 text-xl font-light">Alta concentración</h3>
            <p className="text-sm text-neutral-400">
              EDP 18–20% y Elixir 25–30% según colección.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="mb-3 text-xl font-light">Diseño premium</h3>
            <p className="text-sm text-neutral-400">
              Fotografía realista y estética luxury para catálogo digital.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="mb-3 text-xl font-light">Luxury inspired</h3>
            <p className="text-sm text-neutral-400">
              Perfiles olfativos inspirados en alta perfumería internacional.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-neutral-950 px-8 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-4xl font-light tracking-[0.25em]">ÉCLAT</h2>
            <p className="mt-2 text-neutral-500">
              Inspired Luxury Fragrances — by Toni Páez
            </p>
          </div>
          <div className="text-sm leading-relaxed text-neutral-400">
            <p>Instagram: @eclat.parfums</p>
            <p>WhatsApp: +593 XXX XXX XXX</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
