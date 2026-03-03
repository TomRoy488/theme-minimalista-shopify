import { ChevronDown, Eye, SlidersHorizontal } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import '../styles/category-page.css';

const categoryProducts = [
  {
    id: 'all-you-need',
    category: 'SAPPHIRE / BEAUTY BOOST',
    name: 'All You Need Is Me',
    price: '$25.00',
    compareAtPrice: '$35.00',
    badge: 'Sale',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=2000',
  },
  {
    id: 'face-it-serum',
    category: 'SAPPHIRE / FACE',
    name: 'Face It Organic Face Serum',
    price: '$48.00',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Frame81_2.jpg?v=1689599923&width=1600',
  },
  {
    id: 'sea-me-mask',
    category: 'SAPPHIRE / FACE',
    name: 'Sea Me Facial Mask',
    price: '$30.00',
    compareAtPrice: '$45.00',
    badge: 'Sale',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle3_4.jpg?v=1689599910&width=2000',
  },
  {
    id: 'face-it-2-pack',
    category: 'SAPPHIRE / FACE',
    name: '2 Pack Face It Serum',
    price: '$48.00',
    compareAtPrice: '$85.00',
    badge: 'Sale',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Frame81_2.jpg?v=1689599923&width=1600',
  },
];

const filterGroups = [
  {
    id: 'availability',
    label: 'Availability',
    options: [
      { id: 'in-stock', label: 'In stock' },
      { id: 'out-stock', label: 'Out of stock', muted: true },
    ],
  },
  {
    id: 'product-type',
    label: 'Product type',
    options: [
      { id: 'cream', label: 'Cream' },
      { id: 'mask', label: 'Mask' },
      { id: 'serum', label: 'Serum' },
    ],
  },
  {
    id: 'more-filters',
    label: 'More filters',
    options: [
      { id: 'more-cream', label: 'Cream' },
      { id: 'more-face', label: 'Face' },
      { id: 'more-mask', label: 'Mask' },
      { id: 'more-serum', label: 'Serum' },
      { id: 'more-sets', label: 'Sets' },
    ],
  },
  {
    id: 'brand',
    label: 'Brand',
    options: [{ id: 'sapphire', label: 'Sapphire' }],
  },
];

function ProductCard({ product, onOpenProduct }) {
  return (
    <article
      onClick={onOpenProduct}
      className="ayur-MiniMal-categoryPageEl ayur-MiniMal-categoryProductCard group cursor-pointer"
    >
      <div className="ayur-MiniMal-categoryPageEl ayur-MiniMal-categoryProductMedia relative overflow-hidden rounded-[4px] bg-[#e8e8e8]">
        <div className="ayur-MiniMal-categoryPageEl absolute left-0 right-0 top-0 z-20 flex items-center justify-between p-3 md:p-4">
          <span className="ayur-MiniMal-categoryPageEl text-[12px] font-medium uppercase tracking-[0.08em] text-[#7c7f85] md:text-[14px]">
            {product.category}
          </span>
          {product.badge ? (
            <span className="ayur-MiniMal-categoryPageEl rounded-[6px] bg-[#202226] px-3 py-1 text-[14px] font-medium leading-none text-white md:px-4 md:py-1.5 md:text-[16px]">
              {product.badge}
            </span>
          ) : null}
        </div>

        <img
          src={product.image}
          alt={product.name}
          className="ayur-MiniMal-categoryPageEl ayur-MiniMal-categoryProductImage h-full w-full object-cover"
        />

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpenProduct();
          }}
          className="ayur-MiniMal-categoryPageEl absolute bottom-4 left-4 inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-white text-[#21252b] md:h-11 md:w-11"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye size={19} strokeWidth={1.9} />
        </button>
      </div>

      <div className="ayur-MiniMal-categoryPageEl pt-3 md:pt-3.5">
        <h4 className="ayur-MiniMal-categoryPageEl text-[16px] font-normal leading-[1.24] text-[#2a2d33]">
          {product.name}
        </h4>

        <div className="ayur-MiniMal-categoryPageEl mt-1.5 flex items-center gap-2">
          <span className="ayur-MiniMal-categoryPageEl text-[16px] font-normal leading-none text-[#2a2d33]">
            {product.price}
          </span>
          {product.compareAtPrice ? (
            <span className="ayur-MiniMal-categoryPageEl text-[16px] font-normal leading-none text-[#9da0a6] line-through">
              {product.compareAtPrice}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function FilterSection({ group }) {
  return (
    <section className="ayur-MiniMal-categoryPageEl border-b border-[#d8d8d8] pb-4">
      <button
        type="button"
        className="ayur-MiniMal-categoryPageEl mb-2 flex w-full items-center justify-between py-1 text-left"
      >
        <span className="ayur-MiniMal-categoryPageEl text-[16px] font-normal leading-none text-[#25292e] md:text-[17px]">
          {group.label}
        </span>
        <ChevronDown size={18} strokeWidth={2} />
      </button>

      <div className="ayur-MiniMal-categoryPageEl space-y-2.5 pb-2">
        {group.options.map((option) => (
          <label key={option.id} className="ayur-MiniMal-categoryPageEl flex items-center gap-3">
            <input
              type="checkbox"
              className="ayur-MiniMal-categoryPageEl h-4 w-4 rounded-none border border-[#dddddd] bg-transparent accent-[#1f2124]"
            />
            <span
              className={`ayur-MiniMal-categoryPageEl text-[16px] font-normal leading-none ${
                option.muted ? 'text-[#b0b3b8]' : 'text-[#3a3f45]'
              }`}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>

      <a
        href="#"
        className="ayur-MiniMal-categoryPageEl inline-block pt-1 text-[16px] font-normal leading-none text-[#8f949b] underline"
      >
        Reset
      </a>
    </section>
  );
}

function CategoryPage() {
  const { navigate } = useAppContext();

  return (
    <main className="ayur-MiniMal-categoryPageEl ayur-MiniMal-categoryPage min-h-screen bg-[#f1f1f1]">
      <section
        className="ayur-MiniMal-categoryPageEl ayur-MiniMal-categoryHero relative overflow-hidden"
        style={{
          backgroundImage:
            'url(https://minimalista-sapphire.myshopify.com/cdn/shop/collections/Rectangle_41.jpg?v=1691125350&width=3200)',
        }}
      >
        <div className="ayur-MiniMal-categoryPageEl absolute inset-0 bg-black/30" />

        <div className="ayur-MiniMal-categoryPageEl relative z-10 mx-auto h-full w-full max-w-[1560px] px-4 pb-8 pt-6 md:px-8 md:pb-14 md:pt-10">
          <p className="ayur-MiniMal-categoryPageEl text-[14px] font-normal text-white/70 md:text-[16px]">
            Home <span className="ayur-MiniMal-categoryPageEl mx-2">/</span> Face
          </p>
          <h1 className="ayur-MiniMal-categoryPageEl mt-8 text-[42px] font-normal leading-none tracking-[-0.02em] text-white md:mt-16 md:text-[56px]">
            Face
          </h1>
        </div>
      </section>

      <section className="ayur-MiniMal-categoryPageEl mx-auto w-full max-w-[1560px] px-4 pb-8 pt-7 md:px-8 md:pb-12 md:pt-10">
        <button
          type="button"
          className="ayur-MiniMal-categoryPageEl mb-7 inline-flex h-[66px] w-full items-center justify-center gap-3 rounded-[6px] bg-[#202226] text-[16px] font-medium text-white md:hidden"
        >
          <SlidersHorizontal size={18} strokeWidth={2} />
          <span>Filter and sort</span>
        </button>

        <div className="ayur-MiniMal-categoryPageEl hidden items-center justify-between border-b border-[#dedede] pb-7 md:flex">
          <button
            type="button"
            className="ayur-MiniMal-categoryPageEl inline-flex items-center gap-3 text-[16px] font-medium leading-none text-[#20242a]"
          >
            <SlidersHorizontal size={18} strokeWidth={2} />
            Hide filters
          </button>

          <div className="ayur-MiniMal-categoryPageEl flex items-center gap-5">
            <p className="ayur-MiniMal-categoryPageEl text-[16px] font-normal leading-none text-[#6f747b]">4 Results</p>
            <span className="ayur-MiniMal-categoryPageEl h-5 w-px bg-[#d6d6d6]" />
            <label className="ayur-MiniMal-categoryPageEl text-[16px] font-medium leading-none text-[#20242a]">Sort By:</label>
            <select className="ayur-MiniMal-categoryPageEl h-[42px] min-w-[206px] rounded-[4px] border border-[#d8d8d8] bg-[#f1f1f1] px-4 text-[16px] font-normal text-[#20242a]">
              <option>Bestselling</option>
              <option>Price, low to high</option>
              <option>Price, high to low</option>
            </select>
          </div>
        </div>

        <div className="ayur-MiniMal-categoryPageEl pt-0 md:grid md:grid-cols-[260px_minmax(0,1fr)] md:gap-8 md:pt-6">
          <aside className="ayur-MiniMal-categoryPageEl ayur-MiniMal-categoryFilters hidden md:block">
            <section className="ayur-MiniMal-categoryPageEl border-b border-[#d8d8d8] pb-4">
              <button
                type="button"
                className="ayur-MiniMal-categoryPageEl mb-4 flex w-full items-center justify-between py-1 text-left"
              >
                <span className="ayur-MiniMal-categoryPageEl text-[17px] font-normal leading-none text-[#25292e]">Price</span>
                <ChevronDown size={18} strokeWidth={2} />
              </button>

              <div className="ayur-MiniMal-categoryPageEl px-1 pb-4">
                <div className="ayur-MiniMal-categoryPageEl relative h-[22px]">
                  <div className="ayur-MiniMal-categoryPageEl absolute left-0 right-0 top-[10px] h-[3px] bg-[#1f2124]" />
                  <span className="ayur-MiniMal-categoryPageEl absolute left-0 top-[4px] h-[15px] w-[15px] rounded-full bg-[#1f2124]" />
                  <span className="ayur-MiniMal-categoryPageEl absolute right-[12%] top-[4px] h-[15px] w-[15px] rounded-full bg-[#1f2124]" />
                </div>
              </div>

              <div className="ayur-MiniMal-categoryPageEl grid grid-cols-2 gap-3 pb-2">
                <div className="ayur-MiniMal-categoryPageEl rounded-[6px] border border-[#dddddd] bg-transparent px-4 py-3 text-[16px] text-[#8c9198]">
                  $ 0
                </div>
                <div className="ayur-MiniMal-categoryPageEl rounded-[6px] border border-[#dddddd] bg-transparent px-4 py-3 text-[16px] text-[#8c9198]">
                  $ 48
                </div>
              </div>

              <a
                href="#"
                className="ayur-MiniMal-categoryPageEl inline-block pt-1 text-[16px] font-normal leading-none text-[#8f949b] underline"
              >
                Reset
              </a>
            </section>

            <div className="ayur-MiniMal-categoryPageEl space-y-5 pt-5">
              {filterGroups.map((group) => (
                <FilterSection key={group.id} group={group} />
              ))}
            </div>
          </aside>

          <div>
            <div className="ayur-MiniMal-categoryPageEl grid grid-cols-1 gap-y-8 md:grid-cols-3 md:gap-x-3 md:gap-y-9">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} onOpenProduct={() => navigate('/product')} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CategoryPage;




