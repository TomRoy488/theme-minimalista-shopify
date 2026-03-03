import { Check, ChevronRight, Lock, Truck } from 'lucide-react';
import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import '../styles/checkout-page.css';

function CheckoutPage() {
  const { cartItems, navigate, clearCart } = useAppContext();

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  return (
    <main className="ayur-MiniMal-checkoutPageEl ayur-MiniMal-checkoutPage min-h-screen bg-[#f1f1f1]">
      <section className="ayur-MiniMal-checkoutPageEl mx-auto w-full max-w-[1560px] px-4 pb-12 pt-5 md:px-8 md:pb-16 md:pt-8">
        <div className="ayur-MiniMal-checkoutPageEl flex items-center justify-between">
          <p className="ayur-MiniMal-checkoutPageEl text-[12px] font-normal text-[#a7aaaf] md:text-[14px]">
            Home <span className="mx-2">/</span> Cart <span className="mx-2">/</span> Checkout
          </p>
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="ayur-MiniMal-checkoutPageEl hidden items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30] md:inline-flex"
          >
            Back To Cart <ChevronRight size={16} strokeWidth={1.9} />
          </button>
        </div>

        <h1 className="ayur-MiniMal-checkoutPageEl mt-4 text-[34px] font-normal leading-[1.04] tracking-[-0.02em] text-[#252a30] md:mt-7 md:text-[50px]">
          Checkout
        </h1>

        <button
          type="button"
          onClick={() => navigate('/cart')}
          className="ayur-MiniMal-checkoutPageEl mt-3 inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30] md:hidden"
        >
          Back To Cart <ChevronRight size={16} strokeWidth={1.9} />
        </button>

        <div className="ayur-MiniMal-checkoutPageEl mt-7 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-[1fr_430px] md:gap-8">
          <section className="ayur-MiniMal-checkoutPageEl space-y-5 md:space-y-6">
            <article className="ayur-MiniMal-checkoutPageEl rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
              <h2 className="ayur-MiniMal-checkoutPageEl text-[28px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">
                Contact
              </h2>

              <div className="ayur-MiniMal-checkoutPageEl mt-5 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-4">
                <label className="ayur-MiniMal-checkoutPageEl md:col-span-2">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-1">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">First name</span>
                  <input
                    type="text"
                    placeholder="Tom"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-1">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Last name</span>
                  <input
                    type="text"
                    placeholder="Robinson"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-2">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Phone number</span>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>
              </div>
            </article>

            <article className="ayur-MiniMal-checkoutPageEl rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
              <h2 className="ayur-MiniMal-checkoutPageEl text-[28px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">
                Shipping Address
              </h2>

              <div className="ayur-MiniMal-checkoutPageEl mt-5 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-4">
                <label className="ayur-MiniMal-checkoutPageEl md:col-span-2">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Country/Region</span>
                  <select className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30]">
                    <option>Canada</option>
                    <option>United States</option>
                  </select>
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-2">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Address</span>
                  <input
                    type="text"
                    placeholder="123 Maple Street"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-1">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">City</span>
                  <input
                    type="text"
                    placeholder="Toronto"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-1">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Postal code</span>
                  <input
                    type="text"
                    placeholder="M1A 1B2"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>
              </div>
            </article>

            <article className="ayur-MiniMal-checkoutPageEl rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
              <h2 className="ayur-MiniMal-checkoutPageEl text-[28px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">
                Shipping Method
              </h2>

              <div className="ayur-MiniMal-checkoutPageEl mt-5 space-y-3 md:mt-6">
                <label className="ayur-MiniMal-checkoutPageEl ayur-MiniMal-checkoutChoice flex cursor-pointer items-start gap-3 rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4">
                  <input type="radio" name="shipping" defaultChecked className="mt-1 h-4 w-4 accent-[#1f2124]" />
                  <div className="ayur-MiniMal-checkoutPageEl flex-1">
                    <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#2f343b]">Standard Shipping</p>
                    <p className="ayur-MiniMal-checkoutPageEl mt-1 text-[14px] font-normal text-[#727780]">3-5 business days</p>
                  </div>
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#2f343b]">Free</p>
                </label>

                <label className="ayur-MiniMal-checkoutPageEl ayur-MiniMal-checkoutChoice flex cursor-pointer items-start gap-3 rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4">
                  <input type="radio" name="shipping" className="mt-1 h-4 w-4 accent-[#1f2124]" />
                  <div className="ayur-MiniMal-checkoutPageEl flex-1">
                    <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#2f343b]">Express Shipping</p>
                    <p className="ayur-MiniMal-checkoutPageEl mt-1 text-[14px] font-normal text-[#727780]">1-2 business days</p>
                  </div>
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#2f343b]">$10.00</p>
                </label>
              </div>
            </article>

            <article className="ayur-MiniMal-checkoutPageEl rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
              <h2 className="ayur-MiniMal-checkoutPageEl text-[28px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">
                Payment
              </h2>

              <label className="ayur-MiniMal-checkoutPageEl ayur-MiniMal-checkoutChoice mt-5 flex cursor-pointer items-start gap-3 rounded-[4px] border border-[#d7d7d7] bg-[#f3f3f3] px-4 py-4 md:mt-6">
                <input type="radio" name="payment" defaultChecked className="mt-1 h-4 w-4 accent-[#1f2124]" />
                <div className="ayur-MiniMal-checkoutPageEl flex-1">
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#2f343b]">Credit Card</p>
                  <p className="ayur-MiniMal-checkoutPageEl mt-1 text-[14px] font-normal text-[#727780]">Visa, Mastercard, Amex</p>
                </div>
              </label>

              <div className="ayur-MiniMal-checkoutPageEl mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                <label className="ayur-MiniMal-checkoutPageEl md:col-span-2">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Card number</span>
                  <input
                    type="text"
                    placeholder="1234 1234 1234 1234"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-1">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Expiry date</span>
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>

                <label className="ayur-MiniMal-checkoutPageEl md:col-span-1">
                  <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Security code</span>
                  <input
                    type="text"
                    placeholder="CVC"
                    className="ayur-MiniMal-checkoutPageEl h-[54px] w-full rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                </label>
              </div>
            </article>
          </section>

          <aside className="ayur-MiniMal-checkoutPageEl md:sticky md:top-[118px] md:self-start">
            <article className="ayur-MiniMal-checkoutPageEl rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
              <h2 className="ayur-MiniMal-checkoutPageEl text-[30px] font-normal leading-[1.06] tracking-[-0.02em] text-[#252a30] md:text-[40px]">
                Your Order
              </h2>

              <div className="ayur-MiniMal-checkoutPageEl mt-4 border-t border-[#d7d7d7] md:mt-6">
                {cartItems.map((item) => (
                  <article key={item.id} className="ayur-MiniMal-checkoutPageEl flex items-center gap-3 border-b border-[#d7d7d7] py-4">
                    <div className="ayur-MiniMal-checkoutPageEl h-[72px] w-[72px] overflow-hidden rounded-[4px] bg-[#e6e6e6]">
                      <img src={item.image} alt={item.name} className="ayur-MiniMal-checkoutPageEl h-full w-full object-cover" />
                    </div>
                    <div className="ayur-MiniMal-checkoutPageEl min-w-0 flex-1">
                      <h3 className="ayur-MiniMal-checkoutPageEl text-[15px] font-normal leading-[1.22] text-[#252a30]">{item.name}</h3>
                      <p className="ayur-MiniMal-checkoutPageEl mt-1 text-[14px] text-[#6e737b]">
                        {item.size} <span className="mx-1">•</span> Qty {item.quantity}
                      </p>
                    </div>
                    <p className="ayur-MiniMal-checkoutPageEl text-[15px] font-normal text-[#252a30]">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </p>
                  </article>
                ))}
              </div>

              <label className="ayur-MiniMal-checkoutPageEl mt-5 block">
                <span className="ayur-MiniMal-checkoutPageEl mb-2 block text-[14px] font-normal text-[#555b64]">Discount code</span>
                <div className="ayur-MiniMal-checkoutPageEl flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="ayur-MiniMal-checkoutPageEl h-[52px] flex-1 rounded-[4px] border border-[#d8d8d8] bg-[#f4f4f4] px-4 text-[16px] text-[#252a30] placeholder:text-[#9aa0a8]"
                  />
                  <button
                    type="button"
                    className="ayur-MiniMal-checkoutPageEl h-[52px] rounded-[4px] border border-[#2a2e34] px-5 text-[15px] font-medium text-[#2a2e34]"
                  >
                    Apply
                  </button>
                </div>
              </label>

              <div className="ayur-MiniMal-checkoutPageEl mt-5 border-y border-[#d7d7d7] py-5">
                <div className="ayur-MiniMal-checkoutPageEl flex items-center justify-between">
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#565b63]">Subtotal</p>
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#252a30]">${subtotal.toFixed(2)} CAD</p>
                </div>
                <div className="ayur-MiniMal-checkoutPageEl mt-3 flex items-center justify-between">
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#565b63]">Shipping</p>
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#252a30]">Free</p>
                </div>
                <div className="ayur-MiniMal-checkoutPageEl mt-3 flex items-center justify-between">
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#565b63]">Taxes</p>
                  <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-normal text-[#252a30]">$0.00 CAD</p>
                </div>
              </div>

              <div className="ayur-MiniMal-checkoutPageEl mt-5 flex items-center justify-between">
                <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-medium text-[#252a30]">Total</p>
                <p className="ayur-MiniMal-checkoutPageEl text-[16px] font-medium text-[#252a30]">${subtotal.toFixed(2)} CAD</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  clearCart();
                  navigate('/orderconfirmation');
                }}
                className="ayur-MiniMal-checkoutPageEl mt-5 inline-flex h-[56px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#1f2124] px-6 text-[16px] font-medium text-white"
              >
                <Lock size={16} strokeWidth={2} /> Complete Order
              </button>

              <p className="ayur-MiniMal-checkoutPageEl mt-4 inline-flex items-center gap-2 text-[14px] font-normal text-[#6f747d]">
                <Check size={16} strokeWidth={2} /> Secure checkout with encrypted payment
              </p>

              <p className="ayur-MiniMal-checkoutPageEl mt-3 inline-flex items-center gap-2 text-[14px] font-normal text-[#6f747d]">
                <Truck size={16} strokeWidth={2} /> Free shipping over $100
              </p>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default CheckoutPage;
