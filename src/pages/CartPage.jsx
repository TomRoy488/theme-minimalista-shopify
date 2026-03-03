import { ChevronRight, Minus, Plus, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import '../styles/cart-page.css';

const money = (amount) => `$${amount.toFixed(2)}`;

function CartPage() {
  const { cartItems, updateCartItemQuantity, removeFromCart, navigate } = useAppContext();
  const freeShippingGoal = 100;

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const shippingRemaining = Math.max(0, freeShippingGoal - subtotal);
  const progressPercent = Math.min((subtotal / freeShippingGoal) * 100, 100);

  const updateQuantity = (item, direction) => {
    const next = direction === 'inc' ? item.quantity + 1 : Math.max(1, item.quantity - 1);
    updateCartItemQuantity(item.id, next);
  };

  return (
    <main className="ayur-MiniMal-cartPageEl ayur-MiniMal-cartPage min-h-screen bg-[#f1f1f1]">
      <section className="ayur-MiniMal-cartPageEl mx-auto w-full max-w-[1560px] px-4 pb-12 pt-5 md:px-8 md:pb-16 md:pt-8">
        <div className="ayur-MiniMal-cartPageEl flex items-center justify-between">
          <p className="ayur-MiniMal-cartPageEl text-[12px] font-normal text-[#a7aaaf] md:text-[14px]">
            Home <span className="ayur-MiniMal-cartPageEl mx-2">/</span> Cart
          </p>
          <button
            type="button"
            onClick={() => navigate('/category')}
            className="ayur-MiniMal-cartPageEl hidden items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30] md:inline-flex"
          >
            Continue Shopping <ChevronRight size={16} strokeWidth={1.9} />
          </button>
        </div>

        <h1 className="ayur-MiniMal-cartPageEl mt-4 text-[32px] font-normal leading-[1.03] tracking-[-0.02em] text-[#252a30] md:mt-8 md:text-[56px]">
          My Shopping Cart
        </h1>

        <button
          type="button"
          onClick={() => navigate('/category')}
          className="ayur-MiniMal-cartPageEl mt-3 inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30] md:hidden"
        >
          Continue Shopping <ChevronRight size={16} strokeWidth={1.9} />
        </button>

        <div className="ayur-MiniMal-cartPageEl mt-6 max-w-[770px] md:mt-8">
          <div className="ayur-MiniMal-cartPageEl h-[8px] overflow-hidden rounded-full bg-[#dddddd]">
            <div
              className="ayur-MiniMal-cartPageEl h-full rounded-full bg-[#2a2d32] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="ayur-MiniMal-cartPageEl mt-4 text-[16px] font-normal leading-[1.35] text-[#343940]">
            {shippingRemaining > 0
              ? `You're ${money(shippingRemaining)} away from free shipping!`
              : 'Congratulations! You qualify for free shipping!'}
          </p>
        </div>

        <div className="ayur-MiniMal-cartPageEl mt-8 md:mt-10 md:grid md:grid-cols-[1fr_430px] md:gap-8">
          <div className="ayur-MiniMal-cartPageEl">
            <div className="ayur-MiniMal-cartPageEl hidden border-b border-[#d9d9d9] pb-4 text-[16px] font-normal text-[#252a30] md:grid md:grid-cols-[2fr_0.8fr_1fr_0.8fr_40px]">
              <p className="ayur-MiniMal-cartPageEl">Product</p>
              <p className="ayur-MiniMal-cartPageEl">Price</p>
              <p className="ayur-MiniMal-cartPageEl">Quantity</p>
              <p className="ayur-MiniMal-cartPageEl">Total</p>
              <span className="ayur-MiniMal-cartPageEl" />
            </div>

            <div className="ayur-MiniMal-cartPageEl">
              {cartItems.length === 0 ? (
                <div className="border-b border-[#d9d9d9] py-8">
                  <p className="text-[16px] text-[#545962]">Your cart is empty.</p>
                  <button
                    type="button"
                    onClick={() => navigate('/category')}
                    className="mt-4 inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30]"
                  >
                    Start Shopping <ChevronRight size={16} strokeWidth={1.9} />
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="ayur-MiniMal-cartPageEl border-b border-[#d9d9d9] py-6 md:py-7"
                  >
                    <div className="ayur-MiniMal-cartPageEl hidden md:grid md:grid-cols-[2fr_0.8fr_1fr_0.8fr_40px] md:items-center md:gap-4">
                      <div className="ayur-MiniMal-cartPageEl flex items-center gap-4">
                        <div className="ayur-MiniMal-cartPageEl h-[118px] w-[118px] overflow-hidden rounded-[4px] bg-[#e6e6e6]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="ayur-MiniMal-cartPageEl h-full w-full object-cover"
                          />
                        </div>
                        <div className="ayur-MiniMal-cartPageEl">
                          <p className="ayur-MiniMal-cartPageEl text-[14px] font-medium uppercase tracking-[0.06em] text-[#7e8288]">
                            {item.brand}
                          </p>
                          <h2 className="ayur-MiniMal-cartPageEl mt-1 text-[16px] font-normal leading-[1.24] text-[#252a30]">
                            {item.name}
                          </h2>
                          <p className="ayur-MiniMal-cartPageEl mt-2 text-[14px] font-normal text-[#646971]">
                            Size: {item.size}
                          </p>
                        </div>
                      </div>

                      <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                        {money(item.unitPrice)}
                      </p>

                      <div className="ayur-MiniMal-cartPageEl flex w-[130px] items-center justify-between rounded-[4px] border border-[#d8d8d8] bg-[#ececec] px-4 py-3">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item, 'dec')}
                          className="ayur-MiniMal-cartPageEl text-[#4f545b]"
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={18} strokeWidth={2} />
                        </button>
                        <span className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item, 'inc')}
                          className="ayur-MiniMal-cartPageEl text-[#4f545b]"
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={18} strokeWidth={2} />
                        </button>
                      </div>

                      <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                        {money(item.unitPrice * item.quantity)}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="ayur-MiniMal-cartPageEl inline-flex h-9 w-9 items-center justify-center text-[#4f545b]"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={22} strokeWidth={1.8} />
                      </button>
                    </div>

                    <div className="ayur-MiniMal-cartPageEl ayur-MiniMal-cartItemMobile md:hidden">
                      <div className="ayur-MiniMal-cartPageEl flex gap-5">
                        <div className="ayur-MiniMal-cartPageEl h-[100px] w-[100px] overflow-hidden rounded-[4px] bg-[#e6e6e6]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="ayur-MiniMal-cartPageEl h-full w-full object-cover"
                          />
                        </div>
                        <div className="ayur-MiniMal-cartPageEl flex-1 pt-1">
                          <p className="ayur-MiniMal-cartPageEl text-[14px] font-medium uppercase tracking-[0.06em] text-[#7e8288]">
                            {item.brand}
                          </p>
                          <h2 className="ayur-MiniMal-cartPageEl mt-1 text-[16px] font-normal leading-[1.24] text-[#252a30]">
                            {item.name}
                          </h2>
                          <p className="ayur-MiniMal-cartPageEl mt-2 text-[14px] font-normal text-[#646971]">
                            Size: {item.size}
                          </p>
                        </div>
                      </div>

                      <div className="ayur-MiniMal-cartPageEl mt-6 flex items-center justify-between">
                        <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                          {money(item.unitPrice)}
                        </p>
                        <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                          {money(item.unitPrice * item.quantity)}
                        </p>
                      </div>

                      <div className="ayur-MiniMal-cartPageEl mt-4 flex items-center justify-between gap-5">
                        <div className="ayur-MiniMal-cartPageEl flex h-[62px] w-[168px] items-center justify-between rounded-[6px] border border-[#d8d8d8] bg-[#ececec] px-5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item, 'dec')}
                            className="ayur-MiniMal-cartPageEl text-[#4f545b]"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus size={20} strokeWidth={2} />
                          </button>
                          <span className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item, 'inc')}
                            className="ayur-MiniMal-cartPageEl text-[#4f545b]"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus size={20} strokeWidth={2} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="ayur-MiniMal-cartPageEl inline-flex h-[62px] w-[44px] items-center justify-center text-[#4f545b]"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={24} strokeWidth={1.8} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>

          <aside className="ayur-MiniMal-cartPageEl mt-7 md:mt-0">
            <article className="ayur-MiniMal-cartPageEl rounded-[4px] bg-[#ececec] px-5 py-6 md:px-8 md:py-8">
              <div className="ayur-MiniMal-cartPageEl border-y border-[#d7d7d7] py-5 md:py-6">
                <div className="ayur-MiniMal-cartPageEl flex items-start justify-between">
                  <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#343940]">Shipping</p>
                  <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">Calculated at checkout</p>
                </div>

                <div className="ayur-MiniMal-cartPageEl mt-6 flex items-start justify-between border-t border-[#d7d7d7] pt-6">
                  <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#343940]">Subtotal</p>
                  <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-[#252a30]">
                    {money(subtotal)} CAD
                  </p>
                </div>
              </div>

              <p className="ayur-MiniMal-cartPageEl mt-6 text-center text-[16px] font-normal leading-[1.45] text-[#71757c] md:mt-5 md:text-left">
                Tax included and shipping calculated at checkout
              </p>
            </article>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="ayur-MiniMal-cartPageEl mt-5 w-full rounded-[4px] bg-[#1f2124] px-6 py-4 text-[16px] font-medium text-white md:mt-4"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </section>

      <section className="ayur-MiniMal-cartPageEl mx-auto w-full max-w-[1560px] px-4 pb-14 md:px-8 md:pb-20">
        <div className="ayur-MiniMal-cartPageEl hidden grid-cols-2 gap-3 md:grid">
          <article
            className="ayur-MiniMal-cartPageEl ayur-MiniMal-cartPromoCard relative min-h-[580px] overflow-hidden rounded-[4px]"
            style={{
              backgroundImage:
                'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_69.jpg?v=1689600757&width=1900)',
            }}
          >
            <div className="ayur-MiniMal-cartPageEl absolute inset-0 bg-black/10" />
            <div className="ayur-MiniMal-cartPageEl absolute left-10 top-16 z-10">
              <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-white/95">New Collection</p>
              <h3 className="ayur-MiniMal-cartPageEl mt-3 text-[56px] font-normal leading-[1.04] tracking-[-0.02em] text-white">
                Radiance Revamp
              </h3>
              <button
                type="button"
                onClick={() => navigate('/category')}
                className="ayur-MiniMal-cartPageEl mt-8 inline-flex min-w-[310px] items-center justify-center rounded-[6px] bg-white px-8 py-5 text-[16px] font-medium text-[#1e2228]"
              >
                Explore Collection
              </button>
            </div>
          </article>

          <article
            className="ayur-MiniMal-cartPageEl ayur-MiniMal-cartPromoCard relative min-h-[580px] overflow-hidden rounded-[4px]"
            style={{
              backgroundImage:
                'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle3_2.jpg?v=1689599923&width=1900)',
            }}
          >
            <div className="ayur-MiniMal-cartPageEl absolute inset-0 bg-black/20" />
            <div className="ayur-MiniMal-cartPageEl absolute left-10 top-16 z-10">
              <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-white/90">Sale</p>
              <h3 className="ayur-MiniMal-cartPageEl mt-3 text-[56px] font-normal leading-[1.04] tracking-[-0.02em] text-white">
                Get 60% Off on All Items
              </h3>
              <button
                type="button"
                onClick={() => navigate('/category')}
                className="ayur-MiniMal-cartPageEl mt-8 inline-flex min-w-[230px] items-center justify-center rounded-[6px] bg-white px-8 py-5 text-[16px] font-medium text-[#1e2228]"
              >
                Shop Sale
              </button>
            </div>
          </article>
        </div>

        <article
          className="ayur-MiniMal-cartPageEl ayur-MiniMal-cartPromoCard relative min-h-[410px] overflow-hidden rounded-[4px] md:hidden"
          style={{
            backgroundImage:
              'url(https://minimalista-sapphire.myshopify.com/cdn/shop/files/Rectangle_69.jpg?v=1689600757&width=1900)',
          }}
        >
          <div className="ayur-MiniMal-cartPageEl absolute inset-0 bg-black/10" />
          <div className="ayur-MiniMal-cartPageEl absolute left-6 top-8 z-10 right-6">
            <p className="ayur-MiniMal-cartPageEl text-[16px] font-normal text-white/95">New Collection</p>
            <h3 className="ayur-MiniMal-cartPageEl mt-3 text-[40px] font-normal leading-[1.04] tracking-[-0.02em] text-white">
              Radiance Revamp
            </h3>
            <button
              type="button"
              onClick={() => navigate('/category')}
              className="ayur-MiniMal-cartPageEl mt-8 inline-flex w-full items-center justify-center rounded-[6px] bg-white px-6 py-4 text-[16px] font-medium text-[#1e2228]"
            >
              Explore Collection
            </button>

            <div className="ayur-MiniMal-cartPageEl mt-6 flex items-center gap-2">
              <span className="ayur-MiniMal-cartPageEl h-[20px] w-[20px] rounded-full border-2 border-white bg-transparent" />
              <span className="ayur-MiniMal-cartPageEl h-[10px] w-[10px] rounded-full bg-white/45" />
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

export default CartPage;
