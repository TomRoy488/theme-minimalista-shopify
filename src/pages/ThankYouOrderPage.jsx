import { Check, ChevronRight, Download, MapPin, Package, Truck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import '../styles/thank-you-page.css';

const orderedItems = [
  {
    id: 'all-you-need',
    name: 'All You Need Is Me',
    variant: '15ml',
    quantity: 1,
    price: '$25.00',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/image_5.jpg?v=1689599909&width=700',
  },
  {
    id: 'face-it-serum',
    name: 'Face It Organic Face Serum',
    variant: '15ml',
    quantity: 2,
    price: '$96.00',
    image:
      'https://minimalista-sapphire.myshopify.com/cdn/shop/files/Frame81_2.jpg?v=1689599923&width=700',
  },
];

const trackingSteps = [
  { id: 'placed', label: 'Order Placed', date: 'Feb 20, 2026', complete: true },
  { id: 'packed', label: 'Packed', date: 'Feb 21, 2026', complete: true },
  { id: 'shipped', label: 'Out for Delivery', date: 'Estimated Feb 23, 2026', complete: false },
  { id: 'delivered', label: 'Delivered', date: 'Estimated Feb 24, 2026', complete: false },
];

function ThankYouOrderPage() {
  const { navigate } = useAppContext();

  return (
    <main className="ayur-MiniMal-thankYouPageEl ayur-MiniMal-thankYouPage min-h-screen bg-[#f1f1f1]">
      <section className="ayur-MiniMal-thankYouPageEl mx-auto w-full max-w-[1560px] px-4 pb-12 pt-5 md:px-8 md:pb-16 md:pt-8">
        <p className="ayur-MiniMal-thankYouPageEl text-[12px] font-normal text-[#a7aaaf] md:text-[14px]">
          Home <span className="ayur-MiniMal-thankYouPageEl mx-2">/</span> Checkout{' '}
          <span className="ayur-MiniMal-thankYouPageEl mx-2">/</span> Thank You
        </p>

        <div className="ayur-MiniMal-thankYouPageEl mt-5 rounded-[6px] bg-[#ececec] px-5 py-6 md:mt-8 md:px-8 md:py-8">
          <div className="ayur-MiniMal-thankYouPageEl inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1f2124] text-white md:h-12 md:w-12">
            <Check size={20} strokeWidth={2.2} />
          </div>
          <p className="ayur-MiniMal-thankYouPageEl mt-4 text-[14px] font-medium uppercase tracking-[0.08em] text-[#737880]">
            Thank You For Your Purchase
          </p>
          <h1 className="ayur-MiniMal-thankYouPageEl mt-2 max-w-[900px] text-[34px] font-normal leading-[1.05] tracking-[-0.02em] text-[#252a30] md:text-[50px]">
            Your Order Is Confirmed
          </h1>
          <p className="ayur-MiniMal-thankYouPageEl mt-3 max-w-[760px] text-[15px] font-normal leading-[1.45] text-[#4e535b] md:mt-4 md:text-[16px]">
            We emailed your receipt and order details. You can track shipment updates anytime from your account.
          </p>

          <div className="ayur-MiniMal-thankYouPageEl mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-3 md:gap-4">
            <article className="ayur-MiniMal-thankYouPageEl rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4 md:px-5 md:py-5">
              <p className="ayur-MiniMal-thankYouPageEl text-[13px] font-normal uppercase tracking-[0.06em] text-[#7a7e85]">
                Order Number
              </p>
              <p className="ayur-MiniMal-thankYouPageEl mt-2 text-[18px] font-normal leading-none text-[#252a30]">#14572</p>
            </article>
            <article className="ayur-MiniMal-thankYouPageEl rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4 md:px-5 md:py-5">
              <p className="ayur-MiniMal-thankYouPageEl text-[13px] font-normal uppercase tracking-[0.06em] text-[#7a7e85]">
                Payment
              </p>
              <p className="ayur-MiniMal-thankYouPageEl mt-2 text-[18px] font-normal leading-none text-[#252a30]">Paid • Visa</p>
            </article>
            <article className="ayur-MiniMal-thankYouPageEl rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4 md:px-5 md:py-5">
              <p className="ayur-MiniMal-thankYouPageEl text-[13px] font-normal uppercase tracking-[0.06em] text-[#7a7e85]">
                Estimated Delivery
              </p>
              <p className="ayur-MiniMal-thankYouPageEl mt-2 text-[18px] font-normal leading-none text-[#252a30]">Feb 24, 2026</p>
            </article>
          </div>

          <div className="ayur-MiniMal-thankYouPageEl mt-6 flex flex-col gap-3 md:mt-8 md:flex-row">
            <button
              type="button"
              onClick={() => navigate('/orderdetails')}
              className="ayur-MiniMal-thankYouPageEl inline-flex h-[54px] items-center justify-center gap-2 rounded-[4px] bg-[#1f2124] px-7 text-[16px] font-medium text-white"
            >
              Track Order <ChevronRight size={18} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              className="ayur-MiniMal-thankYouPageEl inline-flex h-[54px] items-center justify-center gap-2 rounded-[4px] border border-[#2d3238] bg-transparent px-7 text-[16px] font-medium text-[#2d3238]"
            >
              Download Receipt <Download size={18} strokeWidth={1.9} />
            </button>
          </div>
        </div>

        <div className="ayur-MiniMal-thankYouPageEl mt-7 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-[1fr_430px] md:gap-8">
          <div className="ayur-MiniMal-thankYouPageEl rounded-[6px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
            <h2 className="ayur-MiniMal-thankYouPageEl text-[30px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">
              Order Summary
            </h2>

            <div className="ayur-MiniMal-thankYouPageEl mt-4 border-t border-[#d7d7d7] md:mt-6">
              {orderedItems.map((item) => (
                <article
                  key={item.id}
                  className="ayur-MiniMal-thankYouPageEl flex items-center gap-4 border-b border-[#d7d7d7] py-4 md:gap-5 md:py-5"
                >
                  <div className="ayur-MiniMal-thankYouPageEl h-[84px] w-[84px] overflow-hidden rounded-[4px] bg-[#e6e6e6] md:h-[92px] md:w-[92px]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="ayur-MiniMal-thankYouPageEl h-full w-full object-cover"
                    />
                  </div>
                  <div className="ayur-MiniMal-thankYouPageEl min-w-0 flex-1">
                    <h3 className="ayur-MiniMal-thankYouPageEl text-[16px] font-normal leading-[1.22] text-[#252a30]">
                      {item.name}
                    </h3>
                    <p className="ayur-MiniMal-thankYouPageEl mt-2 text-[14px] font-normal text-[#686d75]">
                      {item.variant} <span className="mx-1">•</span> Qty {item.quantity}
                    </p>
                  </div>
                  <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-normal text-[#252a30]">{item.price}</p>
                </article>
              ))}
            </div>

            <div className="ayur-MiniMal-thankYouPageEl pt-5 md:pt-6">
              <div className="ayur-MiniMal-thankYouPageEl flex items-center justify-between">
                <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-normal text-[#5a5f67]">Subtotal</p>
                <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-normal text-[#252a30]">$121.00 CAD</p>
              </div>
              <div className="ayur-MiniMal-thankYouPageEl mt-3 flex items-center justify-between">
                <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-normal text-[#5a5f67]">Shipping</p>
                <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-normal text-[#252a30]">Free</p>
              </div>
              <div className="ayur-MiniMal-thankYouPageEl mt-4 flex items-center justify-between border-t border-[#d7d7d7] pt-4">
                <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-medium text-[#252a30]">Total</p>
                <p className="ayur-MiniMal-thankYouPageEl text-[16px] font-medium text-[#252a30]">$121.00 CAD</p>
              </div>
            </div>
          </div>

          <aside className="ayur-MiniMal-thankYouPageEl space-y-5">
            <article className="ayur-MiniMal-thankYouPageEl rounded-[6px] bg-[#ececec] px-5 py-6 md:px-6 md:py-7">
              <h3 className="ayur-MiniMal-thankYouPageEl text-[20px] font-normal leading-[1.1] text-[#252a30]">Shipping Address</h3>
              <div className="ayur-MiniMal-thankYouPageEl mt-4 flex items-start gap-3">
                <MapPin size={18} strokeWidth={2} className="mt-[2px] text-[#525761]" />
                <div className="ayur-MiniMal-thankYouPageEl text-[15px] leading-[1.45] text-[#4a4f57]">
                  <p>Tom Robinson</p>
                  <p>123 Maple Street</p>
                  <p>Toronto, ON M1A 1B2</p>
                  <p>Canada</p>
                </div>
              </div>
            </article>

            <article className="ayur-MiniMal-thankYouPageEl rounded-[6px] bg-[#ececec] px-5 py-6 md:px-6 md:py-7">
              <h3 className="ayur-MiniMal-thankYouPageEl text-[20px] font-normal leading-[1.1] text-[#252a30]">Shipment Progress</h3>
              <div className="ayur-MiniMal-thankYouPageEl mt-5 space-y-4">
                {trackingSteps.map((step) => (
                  <div key={step.id} className="ayur-MiniMal-thankYouPageEl flex items-start gap-3">
                    <span
                      className={`ayur-MiniMal-thankYouPageEl ayur-MiniMal-stepDot mt-[5px] ${
                        step.complete ? 'is-complete' : ''
                      }`}
                    />
                    <div className="ayur-MiniMal-thankYouPageEl">
                      <p className="ayur-MiniMal-thankYouPageEl text-[15px] font-normal text-[#2f343b]">{step.label}</p>
                      <p className="ayur-MiniMal-thankYouPageEl mt-1 text-[14px] font-normal text-[#7d828a]">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article
              className="ayur-MiniMal-thankYouPageEl ayur-MiniMal-thankYouBanner relative overflow-hidden rounded-[6px]"
              style={{
                backgroundImage:
                  'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_69.jpg?v=1689600757&width=1800)',
              }}
            >
              <div className="ayur-MiniMal-thankYouPageEl absolute inset-0 bg-black/28" />
              <div className="ayur-MiniMal-thankYouPageEl relative z-10 px-5 py-7 md:px-6 md:py-8">
                <p className="ayur-MiniMal-thankYouPageEl text-[13px] font-medium uppercase tracking-[0.08em] text-white/90">
                  Need Help
                </p>
                <h3 className="ayur-MiniMal-thankYouPageEl mt-2 max-w-[220px] text-[30px] font-normal leading-[1.06] tracking-[-0.02em] text-white">
                  Track or Manage Your Order
                </h3>
                <button
                  type="button"
                  onClick={() => navigate('/orderhistory')}
                  className="ayur-MiniMal-thankYouPageEl mt-5 inline-flex h-[50px] items-center justify-center gap-2 rounded-[4px] bg-white px-6 text-[16px] font-medium text-[#1f2124]"
                >
                  <Package size={18} strokeWidth={1.9} /> Manage Order
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/orderdetails')}
                  className="ayur-MiniMal-thankYouPageEl mt-3 inline-flex h-[50px] items-center justify-center gap-2 rounded-[4px] bg-white/15 px-6 text-[16px] font-medium text-white backdrop-blur-sm"
                >
                  <Truck size={18} strokeWidth={1.9} /> Shipment Details
                </button>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default ThankYouOrderPage;
