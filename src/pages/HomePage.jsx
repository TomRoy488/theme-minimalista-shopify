import { useEffect, useMemo, useRef, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import '../styles/home-page.css';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Instagram,
  Minus,
  Pause,
  Play,
  Plus,
  Volume2,
  VolumeX,
} from 'lucide-react';

const slides = [
  {
    id: 'shop-all',
    title: 'Shop Beauty & Wellness Essentials',
    buttonLabel: 'Shop All',
    image: 'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_38.jpg?v=1688724653&width=1900',
    mobileImage: 'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_38.jpg?v=1688724653&width=940',
    alt: 'Hands applying beauty serum',
  },
  {
    id: 'shop-new',
    title: 'Skincare, Wellness, and More',
    buttonLabel: 'Shop New In',
    image: 'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_37.jpg?v=1688724653&width=1900',
    mobileImage: 'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_38.jpg?v=1688724653&width=940',
    alt: 'Woman applying face cream',
  },
];

function HomePage() {
  const { navigate, addToCart } = useAppContext();
  const [activeSlide, setActiveSlide] = useState(1);
  const [activeCategory, setActiveCategory] = useState('face');
  const [activeCollection, setActiveCollection] = useState(0);
  const [comparePosition, setComparePosition] = useState(50);
  const [activeItemImage, setActiveItemImage] = useState(0);
  const [selectedItemSize, setSelectedItemSize] = useState('15ml');
  const [itemQuantity, setItemQuantity] = useState(1);
  const storyVideoRef = useRef(null);
  const [isStoryPlaying, setIsStoryPlaying] = useState(true);
  const [isStoryMuted, setIsStoryMuted] = useState(true);
  const [openFaqId, setOpenFaqId] = useState('faq-warranty');
  const [saleNow, setSaleNow] = useState(Date.now());
  const [saleDeadline] = useState(
    () => Date.now() + (((2 * 24 + 2) * 60 * 60 + 50 * 60 + 40) * 1000)
  );

  const mobileSlides = useMemo(
    () =>
      slides.map((slide) => ({
        ...slide,
        image: slide.mobileImage || slide.image,
      })),
    []
  );

  const goToPrev = () => {
    setActiveSlide((current) =>
      current === 0 ? mobileSlides.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveSlide((current) =>
      current === mobileSlides.length - 1 ? 0 : current + 1
    );
  };

  const categories = [
    {
      id: 'face',
      label: 'Face',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_15_a42e0930-58cd-4305-9809-e35890bfe9d1.jpg?v=1693474955&width=1920',
    },
    {
      id: 'body',
      label: 'Body',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_16.jpg?v=1693475012&width=1920',
    },
    {
      id: 'sets',
      label: 'Sets',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_17_28d98680-eb49-40f6-bd9f-7087bbf8408a.jpg?v=1693475012&width=1920',
    },
  ];

  const bestsellers = [
    {
      id: 'body-buddy',
      category: 'SAPPHIRE / BEAUTY BOOST',
      name: 'Body Buddy Scented Body Lotion',
      price: '$14.00',
      description: 'Gives you smooth, hydrated, radiant skin.',
      badge: 'New',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle15.jpg?v=1688718404&width=1400',
    },
    {
      id: 'face-it',
      category: 'SAPPHIRE / FACE',
      name: 'Face It Organic Face Serum',
      price: '$48.00',
      description: 'A luxurious organic serum for radiant and glowing skin.',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Frame81_2.jpg?v=1689599923&width=2600',
    },
    {
      id: 'make-my-day',
      category: 'SAPPHIRE / BODY',
      name: 'Make My Day Body & Face Cream',
      price: '$38.00',
      description: 'A soothing cream rich in antioxidants and superfoods.',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=2600',
    },
    {
      id: 'undercover-agent',
      category: 'SAPPHIRE / BODY',
      name: 'Undercover Agent Deodorant',
      price: '$20.00',
      compareAtPrice: '$28.00',
      description: 'A natural deodorant that actually works.',
      badge: 'Sale',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle19.jpg?v=1688723889&width=1400',
    },
  ];

  const collections = [
    {
      id: 'radiance-revamp',
      label: 'Radiance Revamp',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_34_6.jpg?v=1689594290&width=1400',
    },
    {
      id: 'wellness-wonders',
      label: 'Wellness Wonders',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_34-1_2.jpg?v=1689594289&width=1400',
    },
    {
      id: 'beauty-boost',
      label: 'Beauty Boost',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_34_2.jpg?v=1689594288&width=1400',
    },
  ];

  const stories = [
    {
      id: 'hydration-power',
      date: 'JUL 1, 2023',
      category: 'BEAUTY',
      title: "Unlock Your Skin's Potential: The Power of Hydration",
      author: 'BY HELEN SMITH',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/articles/Rectangle_23_1.jpg?v=1690974188&width=940',
    },
    {
      id: 'face-serums-guide',
      date: 'JUL 1, 2023',
      category: 'NEWS',
      title: 'Demystifying Face Serums: What You Need to Know',
      author: 'BY HELEN SMITH',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/articles/demo-image-00002.jpg?v=1688104198&width=940',
    },
    {
      id: 'night-routine',
      date: 'JUL 1, 2023',
      category: 'BODY',
      title: 'How To Build An Effective Night-time Skincare Routine',
      author: 'BY HELEN SMITH',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/articles/demo-image-00003.jpg?v=1688104232&width=940',
    },
    {
      id: 'exfoliation-101',
      date: 'JUL 1, 2023',
      category: 'SKINCARE',
      title: 'Exfoliation 101: The Key To Radiant Skin',
      author: 'BY HELEN SMITH',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/articles/Rectangle_62.jpg?v=1690974261&width=940',
    },
  ];

  const faqs = [
    {
      id: 'faq-warranty',
      question: 'Do you offer a warranty on your products?',
      answer:
        'Yes, we stand by the quality of our products. Most items come with a one-year warranty covering manufacturing defects. Please refer to the product page for specific warranty details.',
    },
    {
      id: 'faq-order-change',
      question: 'Can I change the contents of my order?',
      answer:
        'Changes can be made before your order is packed for shipping. Contact support immediately with your order number and requested update.',
    },
    {
      id: 'faq-shipping-time',
      question: 'How long will my order take to ship?',
      answer:
        'Orders are generally processed within 1-2 business days. Delivery timelines depend on your location and shipping method selected at checkout.',
    },
    {
      id: 'faq-lost-order',
      question: 'What if my order is lost or stolen?',
      answer:
        'If your package is marked delivered but cannot be found, please contact us within 7 days. We will help initiate a carrier investigation and support the next steps.',
    },
  ];

  const socialMoments = [
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_27.jpg?v=1688740353&width=550',
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_25.jpg?v=1688740352&width=550',
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_48.jpg?v=1688740352&width=550',
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_46.jpg?v=1688740353&width=550',
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_50.jpg?v=1688740352&width=550',
  ];

  const collectionPromos = [
    {
      id: 'sensitive-skin',
      title: 'Shop Collection for Sensitive Skin',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_56_49273532-55b9-4257-8a75-c0a750e11fbc.jpg?v=1688740550&width=1920',
    },
    {
      id: 'selected-items',
      title: '50% Off on Selected Items',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_54.jpg?v=1688740550&width=1920',
    },
    {
      id: 'protective-sunscreens',
      title: 'Shop Protective Sunscreens',
      image:
        'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_55.jpg?v=1688740550&width=1920',
    },
  ];

  const goToPrevCollection = () => {
    setActiveCollection((current) =>
      current === 0 ? collections.length - 1 : current - 1
    );
  };

  const goToNextCollection = () => {
    setActiveCollection((current) =>
      current === collections.length - 1 ? 0 : current + 1
    );
  };

  const itemImages = [
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=2000',
    'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle3_4.jpg?v=1689599910&width=2000',
  ];

  const itemSizes = ['15ml', '30ml', '60ml'];

  const goToPrevItemImage = () => {
    setActiveItemImage((current) =>
      current === 0 ? itemImages.length - 1 : current - 1
    );
  };

  const goToNextItemImage = () => {
    setActiveItemImage((current) =>
      current === itemImages.length - 1 ? 0 : current + 1
    );
  };

  const decreaseItemQuantity = () => {
    setItemQuantity((current) => (current > 1 ? current - 1 : 1));
  };

  const increaseItemQuantity = () => {
    setItemQuantity((current) => current + 1);
  };

  const handleFeaturedAddToCart = (quantity = itemQuantity) => {
    addToCart(
      {
        id: 'make-my-day',
        brand: 'SAPPHIRE',
        name: 'Make My Day Body & Face Cream',
        size: selectedItemSize,
        unitPrice: 38,
        image: 'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=2000',
      },
      quantity
    );
  };

  const toggleStoryPlayback = async () => {
    const videoElement = storyVideoRef.current;
    if (!videoElement) return;

    if (videoElement.paused) {
      try {
        await videoElement.play();
        setIsStoryPlaying(true);
      } catch (_error) {
        setIsStoryPlaying(false);
      }
    } else {
      videoElement.pause();
      setIsStoryPlaying(false);
    }
  };

  const toggleStoryMute = () => {
    const videoElement = storyVideoRef.current;
    if (!videoElement) return;

    videoElement.muted = !videoElement.muted;
    setIsStoryMuted(videoElement.muted);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSaleNow(Date.now());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const saleTimeLeft = useMemo(() => {
    const remaining = Math.max(0, saleDeadline - saleNow);
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  }, [saleDeadline, saleNow]);

  return (
    <main className="ayur-MiniMal-homePage min-h-screen bg-[#f6f4f2]">
      <section className="ayur-MiniMal-hero relative overflow-hidden">
        <div className="ayur-MiniMal-mobileSlider relative md:hidden">
          {mobileSlides.map((slide, index) => (
            <article
              key={slide.id}
              className={`ayur-MiniMal-mobileSlide relative h-[540px] w-full overflow-hidden ${
                index === activeSlide ? 'block' : 'hidden'
              }`}
              aria-label={slide.alt}
              role="img"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="ayur-MiniMal-overlay absolute inset-0 bg-black/22" />
              <div className="ayur-MiniMal-contentMobile absolute bottom-[92px] left-6 right-6 z-10 text-white">
                <h2 className="ayur-MiniMal-titleMobile mb-7 text-[30px] font-normal leading-[0.98] tracking-[-0.02em] md:text-[42px]">
                  {slide.title}
                </h2>
                <button
                  type="button"
                  className="ayur-MiniMal-ctaMobile inline-flex rounded-[8px] bg-white px-[40px] py-[20px] text-[16px] font-medium leading-none text-[#141414]"
                >
                  {slide.buttonLabel}
                </button>
              </div>
            </article>
          ))}

          <div className="ayur-MiniMal-mobileControls absolute bottom-5 left-6 z-20 flex items-center gap-4">
            <button
              type="button"
              onClick={goToPrev}
              className="ayur-MiniMal-mobileArrow text-[46px] leading-none text-white/90"
              aria-label="Previous slide"
            >
              <ChevronLeft size={46} strokeWidth={1.5} />
            </button>
            <div className="ayur-MiniMal-dots flex gap-3">
              {mobileSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`ayur-MiniMal-dot ${
                    index === activeSlide ? 'is-active' : ''
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goToNext}
              className="ayur-MiniMal-mobileArrow text-[46px] leading-none text-white/90"
              aria-label="Next slide"
            >
              <ChevronRight size={46} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="ayur-MiniMal-desktopSlider hidden md:grid md:grid-cols-2">
          {slides.map((slide) => (
            <article
              key={slide.id}
              className="ayur-MiniMal-slide relative h-[640px]"
              aria-label={slide.alt}
              role="img"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="ayur-MiniMal-overlay absolute inset-0 bg-black/40" />
              <div className="ayur-MiniMal-content absolute bottom-[92px] left-[80px] z-10 max-w-[470px] text-white">
                <h2 className="ayur-MiniMal-title mb-10 text-[42px] font-normal leading-[0.95] tracking-[-0.02em]">
                  {slide.title}
                </h2>
                <button
                  type="button"
                  className="ayur-MiniMal-cta inline-flex rounded-[8px] bg-white px-[40px] py-[20px] text-[16px] font-medium leading-none text-[#141414] transition hover:bg-[#f2f2f2]"
                >
                  {slide.buttonLabel}
                </button>
              </div>
            </article>
          ))}

          <button
            type="button"
            className="ayur-MiniMal-arrow ayur-MiniMal-arrowLeft absolute left-8 top-1/2 z-20 -translate-y-1/2 text-[70px] leading-none text-white/90"
            aria-label="Previous slide"
          >
            <ChevronLeft size={70} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="ayur-MiniMal-arrow ayur-MiniMal-arrowRight absolute right-8 top-1/2 z-20 -translate-y-1/2 text-[70px] leading-none text-white/90"
            aria-label="Next slide"
          >
            <ChevronRight size={70} strokeWidth={1.5} />
          </button>

          <div className="ayur-MiniMal-dots absolute bottom-8 right-8 z-20 flex gap-2">
            <span className="ayur-MiniMal-dot is-active" />
            <span className="ayur-MiniMal-dot" />
          </div>
        </div>
      </section>

      <section className="ayur-MiniMal-categorySection px-3 pb-6 pt-5 md:px-8 md:pb-10 md:pt-8">
        <h3 className="ayur-MiniMal-categoryHeading mb-4 text-[16px] font-normal leading-[1.2] text-[#4a4f55] md:mb-5">
          Shop by Category
        </h3>

        <div className="ayur-MiniMal-categoryMobile grid grid-cols-1 gap-2 md:hidden">
          {categories.map((category) => (
            <a
              key={category.id}
              href="#"
              className="ayur-MiniMal-categoryCard ayur-MiniMal-categoryCardMobile relative block min-h-[320px] overflow-hidden rounded-[4px]"
              style={{ backgroundImage: `url(${category.image})` }}
            >
              <div className="ayur-MiniMal-categoryOverlay absolute inset-0 bg-black/32" />
              <span className="ayur-MiniMal-categoryLabel absolute left-5 top-4 z-10 text-[22px] font-normal leading-[1] text-white md:text-[32px]">
                {category.label}
              </span>
            </a>
          ))}
        </div>

        <div
          className="ayur-MiniMal-categoryDesktop hidden items-stretch gap-2 md:flex"
          onMouseLeave={() => setActiveCategory('face')}
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <a
                key={category.id}
                href="#"
                onMouseEnter={() => setActiveCategory(category.id)}
                className={`ayur-MiniMal-categoryCard relative block overflow-hidden rounded-[4px] ${
                  isActive ? 'ayur-MiniMal-cardActive' : 'ayur-MiniMal-cardIdle'
                }`}
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="ayur-MiniMal-categoryOverlay absolute inset-0 bg-black/28" />
                <span className="ayur-MiniMal-categoryLabel absolute left-9 top-8 z-10 text-[22px] font-normal leading-[1] text-white md:text-[32px]">
                  {category.label}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="ayur-MiniMal-bestsellerSection px-4 pb-8 pt-6 md:px-8 md:pb-14 md:pt-10">
        <div className="ayur-MiniMal-bestsellerHeader mb-5 flex items-center justify-between md:mb-8">
          <h3 className="ayur-MiniMal-bestsellerTitle text-[28px] font-normal leading-[1] tracking-[-0.02em] text-[#27292d] md:text-[40px]">
            Our Bestsellers
          </h3>
          <a
            href="#"
            className="ayur-MiniMal-bestsellerCta hidden rounded-[4px] bg-[#1f2124] px-[52px] py-[22px] text-[16px] font-medium text-white md:inline-flex"
          >
            Shop Bestsellers
          </a>
        </div>

        <div className="ayur-MiniMal-bestsellerGrid grid grid-cols-1 gap-5 md:grid-cols-4 md:gap-3">
          {bestsellers.map((product) => (
            <article
              key={product.id}
              onClick={() => navigate('/product')}
              className="ayur-MiniMal-productCard group cursor-pointer"
            >
              <div
                className="ayur-MiniMal-productMedia relative min-h-[420px] max-h-[420px] overflow-hidden rounded-[4px] bg-[#e7e7e7]"
                style={{ backgroundImage: `url(${product.image})` }}
              >
                <div className="ayur-MiniMal-productTop absolute left-0 right-0 top-0 z-20 flex items-center justify-between p-3 md:p-4">
                  <span className="ayur-MiniMal-productCategory text-[14px] uppercase tracking-[0.04em] text-[#686b70]">
                    {product.category}
                  </span>
                  {product.badge ? (
                    <span className="ayur-MiniMal-productBadge rounded-[6px] bg-[#202226] px-4 py-1.5 text-[16px] font-medium text-white">
                      {product.badge}
                    </span>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate('/product');
                  }}
                  className="ayur-MiniMal-quickViewDesktop absolute bottom-4 left-4 right-4 z-20 hidden rounded-[4px] bg-white px-5 py-4 text-[16px] font-medium text-[#1d1f22] md:block"
                >
                  Quick View
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate('/product');
                  }}
                  className="ayur-MiniMal-quickViewMobile absolute bottom-4 left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-white text-[#1d1f22] md:hidden"
                  aria-label={`Quick view ${product.name}`}
                >
                  <Eye size={20} strokeWidth={1.8} />
                </button>
              </div>

              <div className="ayur-MiniMal-productContent pt-3">
                <h4 className="ayur-MiniMal-productName text-[18px] font-normal leading-[1.25] text-[#2a2c31]">
                  {product.name}
                </h4>
                <div className="ayur-MiniMal-productPrices mt-1 flex items-center gap-2">
                  <span className="ayur-MiniMal-productPrice text-[16px] font-normal leading-none text-[#2a2c31]">
                    {product.price}
                  </span>
                  {product.compareAtPrice ? (
                    <span className="ayur-MiniMal-productCompare text-[16px] font-normal leading-none text-[#9ea1a7] line-through">
                      {product.compareAtPrice}
                    </span>
                  ) : null}
                </div>
                <p className="ayur-MiniMal-productDesc mt-2 text-[14px] font-normal leading-[1.45] text-[#70747c]">
                  {product.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <a
          href="#"
          className="ayur-MiniMal-bestsellerCta mt-6 inline-flex w-full items-center justify-center rounded-[4px] bg-[#1f2124] px-7 py-4 text-[16px] font-medium text-white md:hidden"
        >
          Shop Bestsellers
        </a>
      </section>

      <section className="ayur-MiniMal-favoritesSection max-h-[420px] px-4 pb-8 md:max-h-[620px] md:px-8 md:pb-14">
        <article
          className="ayur-MiniMal-favoritesBanner relative h-[420px] max-h-[420px] overflow-hidden rounded-[3px] md:h-[620px] md:max-h-[620px]"
          style={{
            backgroundImage:
              'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_56.jpg?v=1688733854&width=1900)',
          }}
          aria-label="Customer favorites exfoliator banner"
          role="img"
        >
          <div className="ayur-MiniMal-favoritesOverlay absolute inset-0 bg-black/34" />
          <div className="ayur-MiniMal-favoritesContent absolute bottom-6 left-6 z-20 max-w-[360px] text-white md:bottom-16 md:left-12 md:max-w-[760px]">
            <p className="ayur-MiniMal-favoritesEyebrow mb-3 text-[16px] font-normal leading-[1.2] text-white/90 md:mb-4">
              Customer Favorites
            </p>
            <h3 className="ayur-MiniMal-favoritesTitle mb-6 text-[28px] font-normal leading-[1.08] tracking-[-0.02em] md:mb-8 md:text-[40px]">
              Gentle Exfoliators for Smoother Skin
            </h3>
            <a
              href="#"
              className="ayur-MiniMal-favoritesCta inline-flex rounded-[8px] bg-white px-[40px] py-[20px] text-[16px] font-medium leading-none text-[#141414] transition hover:bg-[#f2f2f2]"
            >
              Shop New In
            </a>
          </div>
        </article>
      </section>

      <section className="ayur-MiniMal-collectionsSection px-4 pb-8 pt-10 md:px-8 md:pb-14 md:pt-12">
        <div className="ayur-MiniMal-collectionsDesktop hidden md:grid md:grid-cols-2 md:gap-6">
          <div className="ayur-MiniMal-collectionsContent">
            <p className="ayur-MiniMal-collectionsEyebrow mb-2 text-[16px] font-normal leading-[1.2] text-[#656a71]">
              New Collections
            </p>
            <h3 className="ayur-MiniMal-collectionsTitle mb-6 max-w-[640px] text-[40px] font-normal leading-[1.05] tracking-[-0.02em] text-[#27292d]">
              The Latest in Beauty and Wellness
            </h3>
            <p className="ayur-MiniMal-collectionsDesc mb-16 max-w-[560px] text-[16px] font-normal leading-[1.45] text-[#2f3338]">
              Explore our newest range of skincare, health essentials, and beauty items designed to complement your daily routine with quality and care.
            </p>

            <div className="ayur-MiniMal-collectionsList border-t border-[#d9d9d9]">
              {collections.map((collection, index) => {
                const isActive = activeCollection === index;
                return (
                  <a
                    key={collection.id}
                    href="#"
                    onMouseEnter={() => setActiveCollection(index)}
                    className="ayur-MiniMal-collectionItem flex items-center justify-between border-b border-[#d9d9d9] py-7"
                  >
                    <span
                      className={`ayur-MiniMal-collectionItemLabel text-[18px] font-normal leading-[1.2] ${
                        isActive ? 'text-[#23262b]' : 'text-[#7f848b]'
                      }`}
                    >
                      {collection.label}
                    </span>
                    <span
                      className={`ayur-MiniMal-collectionItemArrow text-[30px] leading-none text-[#23262b] ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <ChevronRight size={30} strokeWidth={1.8} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <div
            className="ayur-MiniMal-collectionsVisual h-[640px] rounded-[3px]"
            style={{ backgroundImage: `url(${collections[activeCollection].image})` }}
            aria-label={collections[activeCollection].label}
            role="img"
          />
        </div>

        <div className="ayur-MiniMal-collectionsMobile md:hidden">
          <p className="ayur-MiniMal-collectionsEyebrow mb-2 text-[16px] font-normal leading-[1.2] text-[#656a71]">
            New Collections
          </p>
          <h3 className="ayur-MiniMal-collectionsTitle mb-6 max-w-[360px] text-[28px] font-normal leading-[1.08] tracking-[-0.02em] text-[#27292d]">
            The Latest in Beauty and Wellness
          </h3>
          <p className="ayur-MiniMal-collectionsDesc mb-7 max-w-[380px] text-[14px] font-normal leading-[1.45] text-[#474b52]">
            Explore our newest range of skincare, health essentials, and beauty items designed to complement your daily routine with quality and care.
          </p>

          <article
            className="ayur-MiniMal-collectionsCard relative h-[510px] overflow-hidden rounded-[4px]"
            style={{ backgroundImage: `url(${collections[activeCollection].image})` }}
            aria-label={collections[activeCollection].label}
            role="img"
          >
            <div className="ayur-MiniMal-collectionsOverlay absolute inset-0 bg-gradient-to-t from-black/45 via-black/12 to-transparent" />

            <button
              type="button"
              onClick={goToPrevCollection}
              className="ayur-MiniMal-collectionsArrow absolute left-[-20px] top-1/2 z-20 inline-flex h-[52px] w-[52px] -translate-y-1/2 items-center justify-center rounded-full border border-[#e1e1e1] bg-[#f6f4f2]/95 text-[30px] leading-none text-[#30343a]"
              aria-label="Previous collection"
            >
              <ChevronLeft size={30} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={goToNextCollection}
              className="ayur-MiniMal-collectionsArrow absolute right-[-20px] top-1/2 z-20 inline-flex h-[52px] w-[52px] -translate-y-1/2 items-center justify-center rounded-full border border-[#e1e1e1] bg-[#f6f4f2]/95 text-[30px] leading-none text-[#30343a]"
              aria-label="Next collection"
            >
              <ChevronRight size={30} strokeWidth={1.8} />
            </button>

            <div className="ayur-MiniMal-collectionsCardContent absolute bottom-5 left-5 right-5 z-20 text-white">
              <h4 className="mb-5 text-[22px] font-normal leading-[1.15]">
                {collections[activeCollection].label}
              </h4>
              <a
                href="#"
                className="inline-flex rounded-[8px] bg-white px-[40px] py-[20px] text-[16px] font-medium leading-none text-[#141414]"
              >
                Explore Collection
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="ayur-MiniMal-beforeAfterSection px-4 pb-8 md:px-8 md:pb-14">
        <div className="ayur-MiniMal-beforeAfterWrap relative min-h-[280px] max-h-[280px] overflow-hidden rounded-[4px] md:min-h-[615px] md:max-h-[615px]">
          <div
            className="ayur-MiniMal-beforeImage absolute inset-0"
            style={{
              backgroundImage:
                'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_61_d98633bd-2e6c-4379-b5f1-bc88df6b7b60.jpg?v=1689672193&width=895)',
            }}
            aria-hidden="true"
          />
          <div
            className="ayur-MiniMal-afterImage absolute inset-0"
            style={{
              backgroundImage:
                'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_60_2_bfbe4a14-d903-4d90-8c82-6a1a79e0bd0c.jpg?v=1689672193&width=895)',
              clipPath: `inset(0 0 0 ${comparePosition}%)`,
            }}
            aria-hidden="true"
          />

          <div
            className="ayur-MiniMal-compareDivider absolute bottom-0 top-0 z-20 w-px bg-white/90"
            style={{ left: `${comparePosition}%` }}
            aria-hidden="true"
          />
          <div
            className="ayur-MiniMal-compareHandle absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 rounded-[4px] bg-white"
            style={{ left: `${comparePosition}%` }}
            aria-hidden="true"
          >
            <span className="ayur-MiniMal-compareChevron ayur-MiniMal-compareChevronLeft">
              <ChevronLeft size={22} strokeWidth={1.8} />
            </span>
            <span className="ayur-MiniMal-compareChevron ayur-MiniMal-compareChevronRight">
              <ChevronRight size={22} strokeWidth={1.8} />
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={comparePosition}
            onChange={(event) => setComparePosition(Number(event.target.value))}
            className="ayur-MiniMal-compareInput absolute inset-0 z-40 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Before and after image comparison"
          />

          <p className="ayur-MiniMal-beforeLabel absolute bottom-4 left-4 z-30 max-w-[122px] text-[16px] font-medium leading-[1.15] text-white md:bottom-8 md:left-8 md:max-w-none md:text-[18px]">
            Before Minimalista Products
          </p>
          <p className="ayur-MiniMal-afterLabel absolute bottom-4 right-4 z-30 max-w-[122px] text-right text-[16px] font-medium leading-[1.15] text-white md:bottom-8 md:right-8 md:max-w-none md:text-[18px]">
            After Minimalista Products
          </p>
        </div>
      </section>

      <section className="ayur-MiniMal-itemSection px-0 pb-10 md:pb-16">
        <div className="px-4 md:px-8">
          <p className="ayur-MiniMal-itemEyebrow py-7 text-[16px] font-normal leading-[1.2] text-[#505660] md:py-9">
            Explore Our New Item
          </p>
        </div>

        <div className="ayur-MiniMal-itemVisualWrap relative h-[180px] min-h-[180px] max-h-[180px] overflow-hidden bg-[#e8e8e8] md:h-[520px] md:min-h-[520px] md:max-h-[520px]">
            <button
              type="button"
              onClick={goToPrevItemImage}
              className="ayur-MiniMal-itemArrow absolute left-6 top-1/2 z-20 inline-flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full border border-[#d9d9d9] bg-[#efefef] text-[28px] leading-none text-[#1f2328] md:left-20 md:h-[58px] md:w-[58px]"
              aria-label="Previous item image"
            >
            <ChevronLeft size={28} strokeWidth={1.8} />
            </button>

          <div className="ayur-MiniMal-itemImageFrame absolute inset-0">
            <img
              src={itemImages[activeItemImage]}
              alt="Make My Day Body and Face Cream"
              className="ayur-MiniMal-itemImage h-full w-full object-cover"
            />
          </div>

            <button
              type="button"
              onClick={goToNextItemImage}
              className="ayur-MiniMal-itemArrow absolute right-6 top-1/2 z-20 inline-flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full border border-[#d9d9d9] bg-[#efefef] text-[28px] leading-none text-[#1f2328] md:right-20 md:h-[58px] md:w-[58px]"
              aria-label="Next item image"
            >
            <ChevronRight size={28} strokeWidth={1.8} />
            </button>

          <div className="ayur-MiniMal-itemDots absolute bottom-6 right-6 z-20 flex items-center gap-2 rounded-full bg-white/55 px-2.5 py-1.5 md:bottom-9 md:right-12">
            {itemImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveItemImage(index)}
                className={`ayur-MiniMal-itemDot h-[8px] w-[8px] rounded-full border border-[#1e2126] ${
                  index === activeItemImage ? 'bg-transparent' : 'bg-[#1e2126]'
                }`}
                aria-label={`Go to item image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="ayur-MiniMal-itemContentGrid grid grid-cols-1 gap-8 bg-[#f6f4f2] px-4 pb-2 pt-7 md:grid-cols-2 md:gap-8 md:px-8 md:pb-10 md:pt-9">
          <div>
            <h3 className="ayur-MiniMal-itemTitle text-[18px] font-normal leading-[1.15] text-[#1f2328] md:text-[40px]">
              Make My Day Body & Face Cream
            </h3>
            <p className="ayur-MiniMal-itemPrice mt-2 text-[16px] font-normal leading-none text-[#1f2328] md:text-[32px]">
              $38.00
            </p>
            <p className="ayur-MiniMal-itemTax mt-4 text-[14px] font-normal leading-[1.35] text-[#656a72] md:mt-5 md:text-[14px]">
              Tax included.
            </p>
            <p className="ayur-MiniMal-itemDesc mt-5 max-w-[620px] text-[14px] font-normal leading-[1.45] text-[#2f3338] md:mt-7 md:text-[16px]">
              A soothing cream rich in antioxidants and superfoods. Melding beauty with wellness, this daily care product is more than a mere addition to your routine - it's a ticket to your journey of self-love and glowing confidence.
            </p>
            <div className="ayur-MiniMal-itemStock mt-6 inline-flex items-center rounded-[4px] border border-[#d5decc] bg-[#ebf3e2] px-4 py-2 text-[14px] font-medium text-[#5f8f44] md:mt-8 md:text-[16px]">
              <Check className="mr-2" size={18} strokeWidth={2.2} />
              15 Items In Stock
            </div>
          </div>

          <div className="ayur-MiniMal-itemActions md:pt-1">
            <p className="ayur-MiniMal-itemSizeLabel text-[14px] font-medium leading-none text-[#1f2328] md:text-[16px]">
              Size:
            </p>
            <div className="ayur-MiniMal-itemSizes mt-4 flex gap-2 md:mt-5">
              {itemSizes.map((size) => {
                const isActive = selectedItemSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedItemSize(size)}
                    className={`min-w-[74px] rounded-[4px] border px-4 py-2 text-[14px] font-normal md:min-w-[88px] md:px-5 md:py-2.5 md:text-[16px] ${
                      isActive
                        ? 'border-[#1f2328] bg-transparent text-[#1f2328]'
                        : 'border-[#dcdcdc] bg-[#ececec] text-[#3f444b]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <div className="ayur-MiniMal-itemDivider mt-7 border-t border-[#d9d9d9] md:mt-8" />

            <div className="ayur-MiniMal-itemPurchase mt-7 flex gap-3 md:mt-8">
              <div className="flex w-[150px] items-center justify-between rounded-[4px] border border-[#dcdcdc] bg-[#ececec] px-4 py-3 md:w-[222px] md:px-8 md:py-4">
                <button
                  type="button"
                  onClick={decreaseItemQuantity}
                  className="text-[24px] leading-none text-[#40454c] md:text-[26px]"
                  aria-label="Decrease quantity"
                >
                  <Minus size={24} strokeWidth={1.8} />
                </button>
                <span className="text-[18px] leading-none text-[#1f2328] md:text-[20px]">
                  {itemQuantity}
                </span>
                <button
                  type="button"
                  onClick={increaseItemQuantity}
                  className="text-[24px] leading-none text-[#40454c] md:text-[26px]"
                  aria-label="Increase quantity"
                >
                  <Plus size={24} strokeWidth={1.8} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleFeaturedAddToCart(itemQuantity)}
                className="flex-1 rounded-[4px] border border-[#1f2328] bg-transparent px-6 py-3 text-[16px] font-medium text-[#1f2328] md:px-8 md:py-4 md:text-[16px]"
              >
                Add To Cart
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                handleFeaturedAddToCart(itemQuantity);
                navigate('/checkout');
              }}
              className="mt-4 w-full rounded-[4px] bg-[#1f2124] px-6 py-4 text-[16px] font-medium text-white md:mt-5 md:px-8 md:py-5 md:text-[16px]"
            >
              Buy It Now
            </button>

            <button
              type="button"
              onClick={() => navigate('/product')}
              className="mt-6 inline-flex items-center gap-2 border-b border-[#1f2328] pb-1 text-[16px] font-medium text-[#1f2328] md:mt-7 md:text-[16px]"
            >
              Full Details <ChevronRight size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>

      <section className="ayur-MiniMal-saleTimerSection px-0 pb-10 md:pb-16">
        <article
          className="ayur-MiniMal-timerBanner relative overflow-hidden"
          style={{
            backgroundImage:
              'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Timer.jpg?v=1696496426&width=823)',
          }}
          aria-label="Sale countdown banner"
          role="img"
        >
          <div className="ayur-MiniMal-timerOverlay absolute inset-0" />

          <div className="ayur-MiniMal-timerContent relative z-20 px-6 pb-[0px] pt-8 text-white md:max-w-[820px] md:px-14 md:pb-[0px] md:pt-16">
            <p className="mb-2 text-[16px] font-normal leading-[1.2] text-white/85 md:mb-3">
              Sale
            </p>
            <h3 className="mb-5 max-w-[690px] text-[28px] font-normal leading-[1.08] tracking-[-0.02em] md:mb-7 md:text-[40px]">
              Final Hours to Shop and Save 30% on Top Products
            </h3>
            <p className="mb-6 max-w-[560px] text-[14px] font-normal leading-[1.45] text-white/92 md:mb-8 md:text-[16px]">
              Take advantage of our exclusive 30% discount before it’s gone. Don’t miss this chance to save on your favorite beauty and wellness products.
            </p>
            <a
              href="#"
              className="inline-flex rounded-[8px] bg-white px-[40px] py-[20px] text-[16px] font-medium leading-none text-[#141414]"
            >
              Shop Sale
            </a>
          </div>

          <div className="ayur-MiniMal-timerGrid absolute bottom-0 left-0 right-0 z-20 grid grid-cols-4 border-t border-white/30 bg-[#aca7a7]/48">
            <div className="border-r border-white/30 px-2 py-7 text-center md:py-12">
              <p className="text-[22px] font-normal leading-none text-white md:text-[48px]">
                {saleTimeLeft.days}
              </p>
              <p className="mt-1 text-[14px] font-medium leading-none text-white/90 md:mt-2 md:text-[18px]">
                days
              </p>
            </div>
            <div className="border-r border-white/30 px-2 py-7 text-center md:py-12">
              <p className="text-[22px] font-normal leading-none text-white md:text-[48px]">
                {saleTimeLeft.hours}
              </p>
              <p className="mt-1 text-[14px] font-medium leading-none text-white/90 md:mt-2 md:text-[18px]">
                hours
              </p>
            </div>
            <div className="border-r border-white/30 px-2 py-7 text-center md:py-12">
              <p className="text-[22px] font-normal leading-none text-white md:text-[48px]">
                {saleTimeLeft.minutes}
              </p>
              <p className="mt-1 text-[14px] font-medium leading-none text-white/90 md:mt-2 md:text-[18px]">
                minutes
              </p>
            </div>
            <div className="px-2 py-7 text-center md:py-12">
              <p className="text-[22px] font-normal leading-none text-white md:text-[48px]">
                {saleTimeLeft.seconds}
              </p>
              <p className="mt-1 text-[14px] font-medium leading-none text-white/90 md:mt-2 md:text-[18px]">
                seconds
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="ayur-MiniMal-bestsellerSection px-4 pb-8 pt-6 md:px-8 md:pb-14 md:pt-10">
        <div className="ayur-MiniMal-bestsellerHeader mb-5 flex items-center justify-between md:mb-8">
          <h3 className="ayur-MiniMal-bestsellerTitle text-[28px] font-normal leading-[1] tracking-[-0.02em] text-[#27292d] md:text-[40px]">
            Big Savings
          </h3>
          <a
            href="#"
            className="ayur-MiniMal-bestsellerCta hidden rounded-[4px] bg-[#1f2124] px-[52px] py-[22px] text-[16px] font-medium text-white md:inline-flex"
          >
            Shop Bestsellers
          </a>
        </div>

        <div className="ayur-MiniMal-bestsellerGrid grid grid-cols-1 gap-5 md:grid-cols-4 md:gap-3">
          {bestsellers.map((product) => (
            <article
              key={product.id}
              onClick={() => navigate('/product')}
              className="ayur-MiniMal-productCard group cursor-pointer"
            >
              <div
                className="ayur-MiniMal-productMedia relative min-h-[420px] max-h-[420px] overflow-hidden rounded-[4px] bg-[#e7e7e7]"
                style={{ backgroundImage: `url(${product.image})` }}
              >
                <div className="ayur-MiniMal-productTop absolute left-0 right-0 top-0 z-20 flex items-center justify-between p-3 md:p-4">
                  <span className="ayur-MiniMal-productCategory text-[14px] uppercase tracking-[0.04em] text-[#686b70]">
                    {product.category}
                  </span>
                  {product.badge ? (
                    <span className="ayur-MiniMal-productBadge rounded-[6px] bg-[#202226] px-4 py-1.5 text-[16px] font-medium text-white">
                      {product.badge}
                    </span>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate('/product');
                  }}
                  className="ayur-MiniMal-quickViewDesktop absolute bottom-4 left-4 right-4 z-20 hidden rounded-[4px] bg-white px-5 py-4 text-[16px] font-medium text-[#1d1f22] md:block"
                >
                  Quick View
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate('/product');
                  }}
                  className="ayur-MiniMal-quickViewMobile absolute bottom-4 left-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-white text-[#1d1f22] md:hidden"
                  aria-label={`Quick view ${product.name}`}
                >
                  <Eye size={20} strokeWidth={1.8} />
                </button>
              </div>

              <div className="ayur-MiniMal-productContent pt-3">
                <h4 className="ayur-MiniMal-productName text-[18px] font-normal leading-[1.25] text-[#2a2c31]">
                  {product.name}
                </h4>
                <div className="ayur-MiniMal-productPrices mt-1 flex items-center gap-2">
                  <span className="ayur-MiniMal-productPrice text-[16px] font-normal leading-none text-[#2a2c31]">
                    {product.price}
                  </span>
                  {product.compareAtPrice ? (
                    <span className="ayur-MiniMal-productCompare text-[16px] font-normal leading-none text-[#9ea1a7] line-through">
                      {product.compareAtPrice}
                    </span>
                  ) : null}
                </div>
                <p className="ayur-MiniMal-productDesc mt-2 text-[14px] font-normal leading-[1.45] text-[#70747c]">
                  {product.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <a
          href="#"
          className="ayur-MiniMal-bestsellerCta mt-6 inline-flex w-full items-center justify-center rounded-[4px] bg-[#1f2124] px-7 py-4 text-[16px] font-medium text-white md:hidden"
        >
          Shop Bestsellers
        </a>
      </section>

      <section className="ayur-MiniMal-storySection px-4 pb-10 md:px-8 md:pb-16">
        <article className="ayur-MiniMal-storyWrap relative min-h-[430px] overflow-hidden rounded-[4px] md:min-h-[720px]">
          <video
            ref={storyVideoRef}
            className="ayur-MiniMal-storyVideo absolute inset-0 h-full w-full object-cover"
            src="https://minimalista-sapphire.myshopify.com/cdn/shop/videos/c/vp/ee572f21f713450b9f8eb2f75a3b69c4/ee572f21f713450b9f8eb2f75a3b69c4.HD-1080p-2.5Mbps-16055425.mp4?v=0"
            autoPlay
            loop
            muted
            playsInline
            onPlay={() => setIsStoryPlaying(true)}
            onPause={() => setIsStoryPlaying(false)}
            onVolumeChange={(event) => setIsStoryMuted(event.currentTarget.muted)}
          />
          <div className="ayur-MiniMal-storyOverlay absolute inset-0 bg-black/40" />

          <div className="ayur-MiniMal-storyContent absolute inset-x-6 bottom-6 z-20 text-white md:inset-x-10 md:bottom-10">
            <h4 className="mb-5 text-[20px] font-semibold leading-none md:mb-8 md:text-[40px]">
              Minimalista
            </h4>
            <p className="mb-2 text-[14px] font-medium text-white/85 md:mb-3 md:text-[16px]">
              Our Story
            </p>
            <h3 className="mb-6 max-w-[640px] text-[28px] font-normal leading-[1.08] tracking-[-0.02em] md:mb-8 md:text-[40px]">
              Inspired by Nature, Designed for You
            </h3>
            <a
              href="#"
              className="inline-flex rounded-[8px] bg-white px-[40px] py-[20px] text-[16px] font-medium leading-none text-[#141414]"
            >
              Read About Us
            </a>
          </div>

          <div className="ayur-MiniMal-storyControls absolute bottom-7 right-6 z-30 flex items-center gap-3 md:bottom-10 md:right-10">
            <button
              type="button"
              onClick={toggleStoryPlayback}
              className="ayur-MiniMal-storyControlButton inline-flex h-9 w-9 items-center justify-center text-[12px] font-medium tracking-[0.04em] text-white md:h-11 md:w-11 md:text-[12px]"
              aria-label={isStoryPlaying ? 'Pause video' : 'Play video'}
            >
              {isStoryPlaying ? (
                <Pause size={16} strokeWidth={2.2} />
              ) : (
                <Play size={16} strokeWidth={2.2} />
              )}
            </button>
            <button
              type="button"
              onClick={toggleStoryMute}
              className="ayur-MiniMal-storyControlButton inline-flex h-9 w-9 items-center justify-center text-[12px] font-medium tracking-[0.04em] text-white md:h-11 md:w-11 md:text-[12px]"
              aria-label={isStoryMuted ? 'Unmute video' : 'Mute video'}
            >
              {isStoryMuted ? (
                <VolumeX size={16} strokeWidth={2.2} />
              ) : (
                <Volume2 size={16} strokeWidth={2.2} />
              )}
            </button>
          </div>
        </article>
      </section>

      <section className="ayur-MiniMal-storiesSection px-4 pb-12 md:px-8 md:pb-16">
        <div className="mb-6 flex items-end justify-between md:mb-8">
          <h3 className="ayur-MiniMal-storiesTitle text-[28px] font-normal leading-[1] tracking-[-0.02em] text-[#25292e] md:text-[40px]">
            Stories
          </h3>
          <a
            href="#"
            className="ayur-MiniMal-storiesReadAll hidden items-center gap-2 border-b border-[#21252b] pb-1 text-[16px] font-medium text-[#21252b] md:inline-flex"
          >
            Read All Stories <ChevronRight size={18} strokeWidth={1.8} />
          </a>
        </div>

        <div className="ayur-MiniMal-storiesMobile space-y-8 md:hidden">
          {stories.map((story) => (
            <article key={story.id} className="ayur-MiniMal-storyMobileCard">
              <img
                src={story.image}
                alt={story.title}
                className="ayur-MiniMal-storyArticleImage h-[236px] w-full rounded-[6px] object-cover"
              />
              <p className="mt-4 text-[14px] font-medium uppercase tracking-[0.06em] text-[#767a80]">
                {story.date} <span className="mx-1.5">/</span> {story.category}
              </p>
              <h4 className="mt-2 text-[18px] font-normal leading-[1.25] text-[#25292e]">
                {story.title}
              </h4>
              <p className="mt-4 text-[14px] font-medium uppercase tracking-[0.05em] text-[#464b53]">
                {story.author}
              </p>
            </article>
          ))}

          <a
            href="#"
            className="ayur-MiniMal-storiesReadAll inline-flex items-center gap-2 border-b border-[#21252b] pb-1 text-[16px] font-medium text-[#21252b]"
          >
            Read All Stories <ChevronRight size={18} strokeWidth={1.8} />
          </a>
        </div>

        <div className="ayur-MiniMal-storiesDesktop hidden grid-cols-[1.8fr_0.9fr_0.9fr] gap-3 md:grid">
          <article className="ayur-MiniMal-storiesFeaturedCard relative min-h-[730px] overflow-hidden rounded-[4px]">
            <img
              src={stories[0].image}
              alt={stories[0].title}
              className="ayur-MiniMal-storyArticleImage h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/24" />
            <div className="absolute bottom-10 left-10 right-10 z-20 text-white">
              <p className="text-[16px] font-medium uppercase tracking-[0.06em] text-white/90">
                {stories[0].date} <span className="mx-1.5">/</span> {stories[0].category}
              </p>
              <h4 className="mt-3 max-w-[620px] text-[32px] font-normal leading-[1.14]">
                {stories[0].title}
              </h4>
              <p className="mt-6 text-[16px] font-medium uppercase tracking-[0.05em] text-white/90">
                {stories[0].author}
              </p>
            </div>
          </article>

          <div className="space-y-2">
            {stories.slice(1).map((story) => (
              <img
                key={story.id}
                src={story.image}
                alt={story.title}
                className="ayur-MiniMal-storyArticleImage h-[238px] w-full rounded-[4px] object-cover"
              />
            ))}
          </div>

          <div className="space-y-2">
            {stories.slice(1).map((story) => (
              <article
                key={`${story.id}-content`}
                className="flex h-[238px] flex-col justify-center px-4"
              >
                <p className="text-[16px] font-medium uppercase tracking-[0.06em] text-[#767a80]">
                  {story.date} <span className="mx-1.5">/</span> {story.category}
                </p>
                <h4 className="mt-3 text-[24px] font-normal leading-[1.22] text-[#25292e]">
                  {story.title}
                </h4>
                <p className="mt-5 text-[16px] font-medium uppercase tracking-[0.05em] text-[#464b53]">
                  {story.author}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ayur-MiniMal-faqSection px-4 pb-14 md:px-8 md:pb-20">
        <div className="mb-7 flex items-end justify-between md:mb-10">
          <h3 className="ayur-MiniMal-faqTitle max-w-[300px] text-[28px] font-normal leading-[1.05] tracking-[-0.02em] text-[#25292e] md:max-w-none md:text-[40px]">
            Frequently Asked Questions
          </h3>
          <a
            href="#"
            className="ayur-MiniMal-faqRead hidden items-center gap-2 border-b border-[#21252b] pb-1 text-[16px] font-medium text-[#21252b] md:inline-flex"
          >
            Read FAQs <ChevronRight size={18} strokeWidth={1.8} />
          </a>
        </div>

        <div className="ayur-MiniMal-faqList border-t border-[#d8d8d8]">
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;

            return (
              <article key={faq.id} className="border-b border-[#d8d8d8]">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between py-5 text-left md:py-8"
                  aria-expanded={isOpen}
                >
                  <span className="pr-6 text-[18px] font-normal leading-[1.25] text-[#25292e] md:text-[17px]">
                    {faq.question}
                  </span>
                  <span
                    className={`text-[24px] leading-none text-[#2b2f34] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <ChevronDown size={22} strokeWidth={2.2} />
                  </span>
                </button>

                <div
                  className={`ayur-MiniMal-faqAnswerWrap ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 text-[14px] font-normal leading-[1.45] text-[#343941] md:max-w-[980px] md:pb-8 md:text-[16px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <a
          href="#"
          className="ayur-MiniMal-faqRead mt-8 inline-flex items-center gap-2 border-b border-[#21252b] pb-1 text-[16px] font-medium text-[#21252b] md:hidden"
        >
          Read FAQs <ChevronRight size={18} strokeWidth={1.8} />
        </a>
      </section>

      <section className="ayur-MiniMal-contactPromoSection px-4 pb-14 md:px-8 md:pb-20">
        <article className="ayur-MiniMal-contactPromoWrap overflow-hidden rounded-[6px] bg-[#eceaea] md:grid md:grid-cols-[1.05fr_1fr] md:items-stretch">
          <img
            src="https://minimalista-sapphire.myshopify.com/cdn/shop/files/promo_beb9d43e-8c0e-481d-9330-570974348892.jpg?v=1697684848&width=2600"
            alt="Open skincare cream jar"
            className="ayur-MiniMal-contactPromoImage h-[300px] w-full object-cover md:order-2 md:h-full"
          />

          <div className="ayur-MiniMal-contactPromoContent p-6 md:order-1 md:flex md:flex-col md:justify-center md:px-20 md:py-16">
            <h3 className="ayur-MiniMal-contactPromoTitle text-[18px] font-normal leading-[1.1] tracking-[-0.02em] text-[#25292e] md:text-[40px]">
              Reach Out Today
            </h3>
            <p className="mt-4 max-w-[500px] text-[14px] font-normal leading-[1.45] text-[#353a42] md:mt-8 md:text-[16px]">
              Need assistance or have questions? We're just a message away!
            </p>
            <a
              href="#"
              className="mt-6 inline-flex w-full items-center justify-center rounded-[6px] bg-white px-7 py-4 text-[16px] font-medium text-[#171b20] md:mt-10 md:w-[260px] md:px-[40px] md:py-[20px]"
            >
              Send An Email
            </a>
          </div>
        </article>
      </section>

      <section className="ayur-MiniMal-socialSection px-4 pb-14 md:px-8 md:pb-20">
        <div className="mb-6 flex items-end justify-between md:mb-8">
          <h3 className="text-[28px] font-normal leading-[1.05] tracking-[-0.02em] text-[#25292e] md:text-[40px]">
            Moments Captured with @Minimalista
          </h3>
          <a
            href="#"
            className="hidden items-center gap-2 rounded-[4px] bg-[#1f2124] px-10 py-4 text-[16px] font-medium text-white md:inline-flex"
          >
            <Instagram size={20} strokeWidth={2} />
            Follow
          </a>
        </div>

        <div className="ayur-MiniMal-socialGrid grid grid-cols-2 gap-2 md:grid-cols-6 md:gap-3">
          {socialMoments.map((image) => (
            <a
              key={image}
              href="#"
              className="ayur-MiniMal-socialCard block overflow-hidden rounded-[4px]"
            >
              <img
                src={image}
                alt="Minimalista social moment"
                className="ayur-MiniMal-socialImage h-[176px] w-full object-cover md:h-[290px]"
              />
            </a>
          ))}

          <a
            href="#"
            className="ayur-MiniMal-socialMore flex h-[176px] items-center justify-center rounded-[4px] bg-[#efeded] px-4 text-center text-[18px] font-normal leading-[1.25] text-[#9a9da3] md:h-[290px] md:text-[16px]"
          >
            View More in @minimalista
          </a>
        </div>

        <a
          href="#"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#1f2124] px-10 py-4 text-[16px] font-medium text-white md:hidden"
        >
          <Instagram size={20} strokeWidth={2} />
          Follow
        </a>
      </section>

      <section className="ayur-MiniMal-collectionPromoSection px-4 pb-14 md:px-8 md:pb-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-3">
          {collectionPromos.map((promo) => (
            <a key={promo.id} href="#" className="ayur-MiniMal-collectionPromoCard block">
              <div className="overflow-hidden rounded-[4px]">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="ayur-MiniMal-collectionPromoImage h-[320px] w-full object-cover md:h-[740px]"
                />
              </div>
              <h3 className="mt-3 text-[18px] font-normal leading-[1.22] text-[#25292e] md:mt-4 md:text-[16px]">
                {promo.title}
              </h3>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomePage;

