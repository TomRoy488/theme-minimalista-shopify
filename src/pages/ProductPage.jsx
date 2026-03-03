import {
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import '../styles/product-page.css';

const galleryImages = [
  'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle20.jpg?v=1688724747&width=1750',
  'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle27.jpg?v=1688724748&width=1750',
  'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle39_2.jpg?v=1688724747&width=1750',
  'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle41_2.jpg?v=1688724748&width=1750',
];

const relatedProducts = [
  {
    id: 'face-serum-pack',
    category: 'SAPPHIRE / FACE',
    name: '2 Pack Face It Serum',
    price: '$48.00',
    compareAtPrice: '$85.00',
    badge: 'Sale',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Frame81_2.jpg?v=1689599923&width=1600',
  },
  {
    id: 'body-buddy',
    category: 'SAPPHIRE / BEAUTY BOOST',
    name: 'Body Buddy Scented Body Lotion',
    price: '$14.00',
    badge: 'New',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle15.jpg?v=1688718404&width=1400',
  },
  {
    id: 'make-my-day',
    category: 'SAPPHIRE / BODY',
    name: 'Make My Day Body & Face Cream',
    price: '$38.00',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=2000',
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
    id: 'undercover',
    category: 'SAPPHIRE / BODY',
    name: 'Undercover Agent Deodorant',
    price: '$20.00',
    compareAtPrice: '$28.00',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle19.jpg?v=1688723889&width=1400',
  },
];

const detailRows = [
  {
    id: 'specifications',
    label: 'Specifications',
    content:
      'Formulated for daily care with a lightweight texture that absorbs quickly and supports soft, hydrated skin.',
  },
  {
    id: 'materials',
    label: 'Materials',
    content:
      'Crafted with skin-friendly ingredients selected for balance, comfort, and a gentle finish suitable for regular use.',
  },
  {
    id: 'shipping',
    label: 'Shipping',
    content:
      'Orders are typically processed within 1-2 business days. Delivery timelines vary based on destination and courier.',
  },
  {
    id: 'returns',
    label: 'Returns',
    content:
      'Returns are accepted within the eligible return window in original condition. Contact support to begin a return request.',
  },
];
const sizes = ['15ml', '30ml', '60ml'];

function ProductPage() {
  const { addToCart, navigate } = useAppContext();
  const [selectedSize, setSelectedSize] = useState('15ml');
  const [quantity, setQuantity] = useState(1);
  const [openDetailId, setOpenDetailId] = useState('specifications');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [galleryZoom, setGalleryZoom] = useState(1);

  const openGallery = (index) => {
    setActiveGalleryIndex(index);
    setGalleryZoom(1);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
    setGalleryZoom(1);
  };

  const showPrevGalleryImage = () => {
    setActiveGalleryIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
    setGalleryZoom(1);
  };

  const showNextGalleryImage = () => {
    setActiveGalleryIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
    setGalleryZoom(1);
  };

  const zoomInGallery = () => {
    setGalleryZoom((current) => Math.min(current + 0.25, 2.5));
  };

  const zoomOutGallery = () => {
    setGalleryZoom((current) => Math.max(current - 0.25, 1));
  };

  const toggleGalleryZoom = () => {
    setGalleryZoom((current) => (current === 1 ? 2 : 1));
  };

  useEffect(() => {
    if (!isGalleryOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeGallery();
      if (event.key === 'ArrowLeft') showPrevGalleryImage();
      if (event.key === 'ArrowRight') showNextGalleryImage();
      if (event.key === '+' || event.key === '=') zoomInGallery();
      if (event.key === '-') zoomOutGallery();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isGalleryOpen]);

  const handleAddToCart = (quantity = 1) => {
    addToCart(
      {
        id: 'all-you-need',
        brand: 'SAPPHIRE',
        name: 'All You Need Is Me',
        size: selectedSize,
        unitPrice: 25,
        image:
          'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=1600',
      },
      quantity
    );
  };

  return (
    <main className="ayur-MiniMal-productPageEl ayur-MiniMal-productPage min-h-screen bg-[#f1f1f1]">
      <section className="ayur-MiniMal-productPageEl mx-auto w-full max-w-[1560px] px-4 pb-12 pt-5 md:px-8 md:pb-20 md:pt-8">
        <p className="ayur-MiniMal-productPageEl text-[12px] font-normal text-[#a7aaaf] md:text-[14px]">
          Home <span className="ayur-MiniMal-productPageEl mx-2">/</span> Shop <span className="ayur-MiniMal-productPageEl mx-2">/</span> Beauty Boost{' '}
          <span className="ayur-MiniMal-productPageEl mx-2">/</span> All You Need Is Me
        </p>

        <div className="ayur-MiniMal-productPageEl mt-4 grid grid-cols-1 gap-7 md:mt-8 md:grid-cols-[1fr_1.02fr] md:gap-10">
          <div className="ayur-MiniMal-productPageEl order-2 md:order-1">
            <p className="ayur-MiniMal-productPageEl text-[12px] font-medium uppercase tracking-[0.08em] text-[#7b8088] md:text-[14px]">
              SAPPHIRE
            </p>
            <h1 className="ayur-MiniMal-productPageEl mt-2 text-[42px] font-normal leading-[1.02] tracking-[-0.02em] text-[#25292f] md:text-[56px]">
              All You Need Is Me
            </h1>

            <div className="ayur-MiniMal-productPageEl mt-3 flex items-center gap-2.5 md:mt-4">
              <span className="ayur-MiniMal-productPageEl text-[16px] font-normal leading-none text-[#25292f]">$25.00</span>
              <span className="ayur-MiniMal-productPageEl text-[16px] font-normal leading-none text-[#a0a3a8] line-through">
                $35.00
              </span>
              <span className="ayur-MiniMal-productPageEl rounded-[6px] bg-[#202226] px-3 py-1 text-[14px] font-medium leading-none text-white md:px-4 md:py-1.5 md:text-[16px]">
                Sale
              </span>
            </div>

            <p className="ayur-MiniMal-productPageEl mt-3 text-[16px] font-normal text-[#8c9199]">Tax included.</p>

            <p className="ayur-MiniMal-productPageEl mt-5 max-w-[680px] text-[16px] font-normal leading-[1.45] text-[#3a4048] md:mt-6">
              Intensive cream for extra ordinary care. Melding beauty with wellness, this daily
              care product is more than a mere addition to your routine - it's a ticket to your
              journey of self-love and glowing confidence.
            </p>

            <p className="ayur-MiniMal-productPageEl mt-4 inline-flex items-center gap-2 rounded-[4px] border border-[#d3dfca] bg-[#e9f2e0] px-3 py-1.5 text-[16px] font-medium text-[#74a456] md:mt-5 md:px-4 md:py-2">
              <Check size={16} strokeWidth={2.2} />
              24 Items In Stock
            </p>

            <div className="ayur-MiniMal-productPageEl mt-7 md:mt-8">
              <p className="ayur-MiniMal-productPageEl text-[16px] font-medium leading-none text-[#25292f]">Size:</p>
              <div className="ayur-MiniMal-productPageEl mt-4 flex gap-2">
                {sizes.map((size) => {
                  const isActive = selectedSize === size;

                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`ayur-MiniMal-productPageEl min-w-[78px] rounded-[4px] border px-4 py-2 text-[16px] font-normal leading-none ${
                        isActive
                          ? 'border-[#767b82] bg-[#f6f6f6] text-[#2b3037]'
                          : 'border-[#d8d8d8] bg-[#ececec] text-[#4a5058]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ayur-MiniMal-productPageEl mt-7 border-t border-[#dedede] pt-6 md:mt-8 md:pt-7">
              <div className="ayur-MiniMal-productPageEl flex gap-2 md:gap-3">
                <div className="ayur-MiniMal-productPageEl flex w-[130px] items-center justify-between rounded-[4px] border border-[#d8d8d8] bg-[#ececec] px-4 py-3">
                  <button
                    type="button"
                    className="ayur-MiniMal-productPageEl text-[#4f545b]"
                    onClick={() => setQuantity((current) => (current > 1 ? current - 1 : 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={18} strokeWidth={2.1} />
                  </button>
                  <span className="ayur-MiniMal-productPageEl text-[16px] font-normal leading-none text-[#25292f]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    className="ayur-MiniMal-productPageEl text-[#4f545b]"
                    onClick={() => setQuantity((current) => current + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={18} strokeWidth={2.1} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(quantity)}
                  className="ayur-MiniMal-productPageEl flex-1 rounded-[4px] border border-[#2a2e34] bg-transparent px-5 py-3 text-[16px] font-medium text-[#2a2e34]"
                >
                  Add To Cart
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleAddToCart(quantity);
                  navigate('/checkout');
                }}
                className="ayur-MiniMal-productPageEl mt-3 w-full rounded-[4px] bg-[#1f2124] px-5 py-3.5 text-[16px] font-medium text-white"
              >
                Buy It Now
              </button>
            </div>

            <p className="ayur-MiniMal-productPageEl mt-6 inline-flex items-center gap-2 text-[16px] font-normal text-[#5f646c] md:mt-5">
              <Box size={17} strokeWidth={1.9} /> Free shipping on orders over $100!
            </p>

            <div className="ayur-MiniMal-productPageEl mt-7 border-t border-[#dedede] md:mt-8">
              {detailRows.map((item) => {
                const isOpen = openDetailId === item.id;

                return (
                  <article key={item.id} className="ayur-MiniMal-productPageEl border-b border-[#dedede]">
                    <button
                      type="button"
                      onClick={() => setOpenDetailId(isOpen ? null : item.id)}
                      className="ayur-MiniMal-productPageEl flex w-full items-center justify-between py-5 text-left text-[16px] font-normal text-[#343940]"
                      aria-expanded={isOpen}
                    >
                      {item.label}
                      <span
                        className={`ayur-MiniMal-productPageEl transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        <ChevronDown size={16} strokeWidth={2} />
                      </span>
                    </button>

                    <div
                      className={`ayur-MiniMal-productPageEl ayur-MiniMal-productAccordionAnswerWrap ${
                        isOpen ? 'is-open' : ''
                      }`}
                    >
                      <div className="ayur-MiniMal-productPageEl overflow-hidden">
                        <p className="ayur-MiniMal-productPageEl pb-5 pr-7 text-[14px] font-normal leading-[1.45] text-[#5b6068] md:text-[15px]">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="ayur-MiniMal-productPageEl order-1 md:order-2">
            <div className="ayur-MiniMal-productPageEl grid grid-cols-2 gap-2 md:gap-3">
              {galleryImages.map((image, index) => (
                <article
                  key={image}
                  className="ayur-MiniMal-productPageEl ayur-MiniMal-productGalleryTile relative overflow-hidden rounded-[4px] bg-[#e6e6e6]"
                  onClick={() => openGallery(index)}
                >
                  <img
                    src={image}
                    alt={`All You Need Is Me gallery ${index + 1}`}
                    className="ayur-MiniMal-productPageEl h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      openGallery(index);
                    }}
                    className="ayur-MiniMal-productPageEl absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2a2e34] md:h-11 md:w-11"
                    aria-label={`Expand gallery image ${index + 1}`}
                  >
                    <Plus size={22} strokeWidth={2} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ayur-MiniMal-productPageEl ayur-MiniMal-productStorySection pb-12 md:pb-14">
        <article className="ayur-MiniMal-productPageEl hidden md:block">
          <div
            className="ayur-MiniMal-productPageEl ayur-MiniMal-productStoryBanner relative min-h-[560px]"
            style={{
              backgroundImage:
                'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_40.jpg?v=1690888714&width=2600)',
            }}
          >
            <div className="ayur-MiniMal-productPageEl absolute inset-0 bg-black/30" />
            <p className="ayur-MiniMal-productPageEl relative z-10 max-w-[1200px] px-10 pt-16 text-[40px] font-normal leading-[1.22] tracking-[-0.01em] text-white">
              Melding beauty with wellness, this daily care product is more than a mere addition
              to your routine - it's a ticket to your journey of self-love and glowing confidence.
            </p>
          </div>
        </article>

        <article className="ayur-MiniMal-productPageEl md:hidden">
          <img
            src="https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_40.jpg?v=1690888714&width=2600"
            alt="Skincare application"
            className="ayur-MiniMal-productPageEl h-[320px] w-full object-cover"
          />
          <div className="ayur-MiniMal-productPageEl bg-[#1f2124] px-4 py-6">
            <p className="ayur-MiniMal-productPageEl text-[16px] font-normal leading-[1.18] tracking-[-0.01em] text-white">
              Melding beauty with wellness, this daily care product is more than a mere addition
              to your routine - it's a ticket to your journey of self-love and glowing confidence.
            </p>
          </div>
        </article>
      </section>

      <section className="ayur-MiniMal-productPageEl ayur-MiniMal-bestsellerSection px-4 pb-10 pt-8 md:px-8 md:pb-16 md:pt-10">
        <div className="ayur-MiniMal-productPageEl ayur-MiniMal-bestsellerHeader mb-5 flex items-center justify-between md:mb-8">
          <h3 className="ayur-MiniMal-productPageEl ayur-MiniMal-bestsellerTitle text-[40px] font-normal leading-[1.06] tracking-[-0.02em] text-[#27292d]">
            You May Also Like
          </h3>
        </div>

        <div className="ayur-MiniMal-productPageEl ayur-MiniMal-relatedRailWrap relative">
          <div className="ayur-MiniMal-productPageEl ayur-MiniMal-relatedRail flex gap-3 overflow-x-auto pb-2">
            {relatedProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => navigate('/product')}
                className="ayur-MiniMal-productPageEl ayur-MiniMal-productCard group min-w-[285px] md:min-w-[360px]"
              >
                <div className="ayur-MiniMal-productPageEl ayur-MiniMal-productMedia relative min-h-[420px] max-h-[420px] overflow-hidden rounded-[4px] bg-[#e7e7e7]">
                  <div className="ayur-MiniMal-productPageEl ayur-MiniMal-productTop absolute left-0 right-0 top-0 z-20 flex items-center justify-between p-3 md:p-4">
                    <span className="ayur-MiniMal-productPageEl ayur-MiniMal-productCategory text-[12px] uppercase tracking-[0.08em] text-[#7d8085] md:text-[14px]">
                      {product.category}
                    </span>
                    {product.badge ? (
                      <span className="ayur-MiniMal-productPageEl ayur-MiniMal-productBadge rounded-[6px] bg-[#202226] px-3 py-1 text-[14px] font-medium text-white md:px-4 md:py-1.5 md:text-[16px]">
                        {product.badge}
                      </span>
                    ) : null}
                  </div>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="ayur-MiniMal-productPageEl h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      navigate('/product');
                    }}
                    className="ayur-MiniMal-productPageEl ayur-MiniMal-quickViewMobile absolute bottom-4 left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-white text-[#1d1f22]"
                    aria-label={`Quick view ${product.name}`}
                  >
                    <Eye size={20} strokeWidth={1.8} />
                  </button>
                </div>

                <div className="ayur-MiniMal-productPageEl ayur-MiniMal-productContent pt-3">
                  <h4 className="ayur-MiniMal-productPageEl ayur-MiniMal-productName text-[16px] font-normal leading-[1.24] text-[#2a2c31]">
                    {product.name}
                  </h4>
                  <div className="ayur-MiniMal-productPageEl ayur-MiniMal-productPrices mt-1.5 flex items-center gap-2">
                    <span className="ayur-MiniMal-productPageEl ayur-MiniMal-productPrice text-[16px] font-normal leading-none text-[#2a2c31]">
                      {product.price}
                    </span>
                    {product.compareAtPrice ? (
                      <span className="ayur-MiniMal-productPageEl ayur-MiniMal-productCompare text-[16px] font-normal leading-none text-[#9ea1a7] line-through">
                        {product.compareAtPrice}
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="ayur-MiniMal-productPageEl absolute right-2 top-[44%] z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4a4f55]"
            aria-label="Next products"
          >
            <ChevronRight size={24} strokeWidth={1.9} />
          </button>
        </div>
      </section>

      {isGalleryOpen ? (
        <div className="ayur-MiniMal-productPageEl ayur-MiniMal-productModalOverlay fixed inset-0 z-[120] bg-[#efefef]/95">
          <button
            type="button"
            onClick={closeGallery}
            className="ayur-MiniMal-productPageEl absolute right-4 top-4 z-[130] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7d7d7] bg-[#efefef] text-[#3a3f46] md:right-10 md:top-6 md:h-12 md:w-12"
            aria-label="Close gallery"
          >
            <X size={24} strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={zoomInGallery}
            className="ayur-MiniMal-productPageEl absolute left-4 top-4 z-[130] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7d7d7] bg-[#efefef] text-[#3a3f46] md:left-10 md:top-6 md:h-12 md:w-12"
            aria-label="Zoom in image"
          >
            <Plus size={24} strokeWidth={1.9} />
          </button>

          <div className="ayur-MiniMal-productPageEl grid h-full grid-cols-[56px_minmax(0,1fr)_56px] items-center px-3 md:grid-cols-[130px_minmax(0,1fr)_130px] md:px-8">
            <button
              type="button"
              onClick={showPrevGalleryImage}
              className="ayur-MiniMal-productPageEl inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d7d7d7] bg-[#efefef] text-[#a9adb2] md:h-[70px] md:w-[70px]"
              aria-label="Previous image"
            >
              <ChevronLeft size={34} strokeWidth={1.8} />
            </button>

            <div className="ayur-MiniMal-productPageEl mx-auto flex h-[76vh] w-full max-w-[760px] items-center justify-center bg-[#e8e8e8]">
              <img
                src={galleryImages[activeGalleryIndex]}
                alt={`All You Need Is Me popup image ${activeGalleryIndex + 1}`}
                onClick={toggleGalleryZoom}
                className={`ayur-MiniMal-productPageEl ayur-MiniMal-productModalImage h-full w-full object-contain ${
                  galleryZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                style={{ transform: `scale(${galleryZoom})` }}
              />
            </div>

            <button
              type="button"
              onClick={showNextGalleryImage}
              className="ayur-MiniMal-productPageEl inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d7d7d7] bg-[#efefef] text-[#2e3339] md:h-[70px] md:w-[70px]"
              aria-label="Next image"
            >
              <ChevronRight size={34} strokeWidth={1.8} />
            </button>
          </div>

          <div className="ayur-MiniMal-productPageEl absolute bottom-6 right-8 hidden items-center gap-3 md:flex">
            {galleryImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => {
                  setActiveGalleryIndex(index);
                  setGalleryZoom(1);
                }}
                className={`ayur-MiniMal-productPageEl h-[14px] w-[14px] rounded-full border ${
                  index === activeGalleryIndex
                    ? 'border-[#21262c] bg-transparent'
                    : 'border-transparent bg-[#d3d3d3]'
                }`}
                aria-label={`Go to popup image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default ProductPage;


