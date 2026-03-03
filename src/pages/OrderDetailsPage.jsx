import { Check, ChevronRight, CreditCard, Download, MapPin, Package, Truck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import '../styles/order-details-page.css';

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

function OrderDetailsPage() {
  const { navigate } = useAppContext();

  return (
    <main className="ayur-MiniMal-orderDetailsPageEl ayur-MiniMal-orderDetailsPage min-h-screen bg-[#f1f1f1]">
      <section className="ayur-MiniMal-orderDetailsPageEl mx-auto w-full max-w-[1560px] px-4 pb-12 pt-5 md:px-8 md:pb-16 md:pt-8">
        <p className="ayur-MiniMal-orderDetailsPageEl text-[12px] font-normal text-[#a7aaaf] md:text-[14px]">
          Home <span className="mx-2">/</span> Account <span className="mx-2">/</span> Orders <span className="mx-2">/</span>
          #14572
        </p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 md:mt-7">
          <h1 className="text-[34px] font-normal leading-[1.04] tracking-[-0.02em] text-[#252a30] md:text-[50px]">
            Order #14572
          </h1>
          <button
            type="button"
            className="inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30]"
          >
            Download Receipt <Download size={17} strokeWidth={1.9} />
          </button>
        </div>

        <article className="mt-6 rounded-[4px] bg-[#ececec] px-5 py-6 md:mt-8 md:px-8 md:py-8">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f2124] text-white">
              <Check size={18} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[14px] font-medium uppercase tracking-[0.08em] text-[#6f747d]">Order Confirmed</p>
              <p className="mt-2 text-[16px] font-normal leading-[1.45] text-[#3e444c]">
                We are preparing your package. Estimated delivery: Feb 24, 2026.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:mt-7 md:grid-cols-3 md:gap-4">
            <article className="rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4">
              <p className="text-[13px] uppercase tracking-[0.06em] text-[#7d828a]">Placed On</p>
              <p className="mt-2 text-[16px] text-[#252a30]">Feb 20, 2026</p>
            </article>
            <article className="rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4">
              <p className="text-[13px] uppercase tracking-[0.06em] text-[#7d828a]">Payment</p>
              <p className="mt-2 text-[16px] text-[#252a30]">Paid • Visa</p>
            </article>
            <article className="rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4">
              <p className="text-[13px] uppercase tracking-[0.06em] text-[#7d828a]">Shipping</p>
              <p className="mt-2 text-[16px] text-[#252a30]">Standard Delivery</p>
            </article>
          </div>
        </article>

        <div className="mt-7 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-[1fr_430px] md:gap-8">
          <section className="rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
            <h2 className="text-[30px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">Items</h2>

            <div className="mt-4 border-t border-[#d7d7d7] md:mt-6">
              {orderedItems.map((item) => (
                <article key={item.id} className="flex items-center gap-4 border-b border-[#d7d7d7] py-4 md:py-5">
                  <div className="h-[84px] w-[84px] overflow-hidden rounded-[4px] bg-[#e6e6e6] md:h-[92px] md:w-[92px]">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-normal leading-[1.22] text-[#252a30]">{item.name}</h3>
                    <p className="mt-2 text-[14px] font-normal text-[#686d75]">
                      {item.variant} <span className="mx-1">•</span> Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-[16px] font-normal text-[#252a30]">{item.price}</p>
                </article>
              ))}
            </div>

            <div className="pt-5 md:pt-6">
              <div className="flex items-center justify-between">
                <p className="text-[16px] text-[#5a5f67]">Subtotal</p>
                <p className="text-[16px] text-[#252a30]">$121.00 CAD</p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-[16px] text-[#5a5f67]">Shipping</p>
                <p className="text-[16px] text-[#252a30]">Free</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#d7d7d7] pt-4">
                <p className="text-[16px] font-medium text-[#252a30]">Total</p>
                <p className="text-[16px] font-medium text-[#252a30]">$121.00 CAD</p>
              </div>
            </div>
          </section>

          <aside className="space-y-5">
            <article className="rounded-[4px] bg-[#ececec] px-5 py-6 md:px-6 md:py-7">
              <h3 className="text-[20px] font-normal leading-[1.1] text-[#252a30]">Shipping Address</h3>
              <div className="mt-4 flex items-start gap-3">
                <MapPin size={18} strokeWidth={2} className="mt-[2px] text-[#525761]" />
                <div className="text-[15px] leading-[1.45] text-[#4a4f57]">
                  <p>Tom Robinson</p>
                  <p>123 Maple Street</p>
                  <p>Toronto, ON M1A 1B2</p>
                  <p>Canada</p>
                </div>
              </div>
            </article>

            <article className="rounded-[4px] bg-[#ececec] px-5 py-6 md:px-6 md:py-7">
              <h3 className="text-[20px] font-normal leading-[1.1] text-[#252a30]">Shipping Progress</h3>
              <div className="mt-5 space-y-4">
                {trackingSteps.map((step) => (
                  <div key={step.id} className="flex items-start gap-3">
                    <span
                      className={`ayur-MiniMal-orderDetailsPageEl ayur-MiniMal-orderDetailStepDot mt-[5px] ${
                        step.complete ? 'is-complete' : ''
                      }`}
                    />
                    <div>
                      <p className="text-[15px] text-[#2f343b]">{step.label}</p>
                      <p className="mt-1 text-[14px] text-[#7d828a]">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[4px] bg-[#ececec] px-5 py-6 md:px-6 md:py-7">
              <h3 className="text-[20px] font-normal leading-[1.1] text-[#252a30]">Payment Method</h3>
              <div className="mt-4 flex items-center gap-3 text-[16px] text-[#3f444d]">
                <CreditCard size={18} strokeWidth={1.9} />
                Visa ending in 8803
              </div>
              <div className="mt-4 flex items-center gap-3 text-[16px] text-[#3f444d]">
                <Package size={18} strokeWidth={1.9} />
                Billing same as shipping
              </div>
            </article>

            <button
              type="button"
              onClick={() => navigate('/orderhistory')}
              className="inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30]"
            >
              Back To Orders <ChevronRight size={17} strokeWidth={1.9} />
            </button>
          </aside>
        </div>

        <article
          className="ayur-MiniMal-orderDetailsPageEl ayur-MiniMal-orderDetailsSupport mt-8 overflow-hidden rounded-[4px]"
          style={{
            backgroundImage:
              'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_69.jpg?v=1689600757&width=1800)',
          }}
        >
          <div className="bg-black/22 px-5 py-8 md:px-8 md:py-10">
            <p className="text-[14px] font-medium uppercase tracking-[0.08em] text-white/90">Support</p>
            <h3 className="mt-2 max-w-[470px] text-[30px] font-normal leading-[1.06] tracking-[-0.02em] text-white md:text-[40px]">
              Need Help With This Order?
            </h3>
            <button
              type="button"
              className="mt-5 inline-flex h-[52px] items-center justify-center gap-2 rounded-[4px] bg-white px-7 text-[16px] font-medium text-[#1f2124]"
            >
              <Truck size={18} strokeWidth={1.9} /> Contact Support
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}

export default OrderDetailsPage;
