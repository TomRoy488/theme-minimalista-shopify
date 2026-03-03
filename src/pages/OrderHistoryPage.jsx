import { ChevronRight, Package, ReceiptText, Truck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import '../styles/order-history-page.css';

const orders = [
  {
    id: '14572',
    date: 'Feb 20, 2026',
    items: 3,
    status: 'Processing',
    payment: 'Paid',
    total: '$121.00 CAD',
  },
  {
    id: '14531',
    date: 'Feb 12, 2026',
    items: 2,
    status: 'Shipped',
    payment: 'Paid',
    total: '$78.00 CAD',
  },
  {
    id: '14488',
    date: 'Jan 31, 2026',
    items: 4,
    status: 'Delivered',
    payment: 'Paid',
    total: '$166.00 CAD',
  },
  {
    id: '14410',
    date: 'Jan 19, 2026',
    items: 1,
    status: 'Delivered',
    payment: 'Paid',
    total: '$25.00 CAD',
  },
];

const statusClass = (status) => {
  if (status === 'Delivered') return 'is-delivered';
  if (status === 'Shipped') return 'is-shipped';
  return 'is-processing';
};

function OrderHistoryPage() {
  const { navigate } = useAppContext();

  return (
    <main className="ayur-MiniMal-orderHistoryPageEl ayur-MiniMal-orderHistoryPage min-h-screen bg-[#f1f1f1]">
      <section className="ayur-MiniMal-orderHistoryPageEl mx-auto w-full max-w-[1560px] px-4 pb-12 pt-5 md:px-8 md:pb-16 md:pt-8">
        <p className="ayur-MiniMal-orderHistoryPageEl text-[12px] font-normal text-[#a7aaaf] md:text-[14px]">
          Home <span className="mx-2">/</span> Account <span className="mx-2">/</span> Orders
        </p>

        <h1 className="ayur-MiniMal-orderHistoryPageEl mt-4 text-[34px] font-normal leading-[1.04] tracking-[-0.02em] text-[#252a30] md:mt-7 md:text-[50px]">
          Order History
        </h1>

        <div className="ayur-MiniMal-orderHistoryPageEl mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-3 md:gap-4">
          <article className="rounded-[4px] bg-[#ececec] px-5 py-5">
            <div className="flex items-center gap-3">
              <Package size={18} strokeWidth={1.9} className="text-[#4a4f57]" />
              <p className="text-[14px] font-normal text-[#727780]">Total Orders</p>
            </div>
            <p className="mt-3 text-[28px] font-normal leading-none tracking-[-0.01em] text-[#252a30]">24</p>
          </article>

          <article className="rounded-[4px] bg-[#ececec] px-5 py-5">
            <div className="flex items-center gap-3">
              <Truck size={18} strokeWidth={1.9} className="text-[#4a4f57]" />
              <p className="text-[14px] font-normal text-[#727780]">In Transit</p>
            </div>
            <p className="mt-3 text-[28px] font-normal leading-none tracking-[-0.01em] text-[#252a30]">2</p>
          </article>

          <article className="rounded-[4px] bg-[#ececec] px-5 py-5">
            <div className="flex items-center gap-3">
              <ReceiptText size={18} strokeWidth={1.9} className="text-[#4a4f57]" />
              <p className="text-[14px] font-normal text-[#727780]">Total Spent</p>
            </div>
            <p className="mt-3 text-[28px] font-normal leading-none tracking-[-0.01em] text-[#252a30]">$1,482.00</p>
          </article>
        </div>

        <section className="ayur-MiniMal-orderHistoryPageEl mt-7 rounded-[4px] bg-[#ececec] px-5 py-6 md:mt-8 md:px-8 md:py-8">
          <div className="hidden border-b border-[#d7d7d7] pb-4 md:grid md:grid-cols-[1fr_1fr_0.8fr_0.8fr_0.9fr_160px] md:gap-3">
            <p className="text-[16px] font-normal text-[#252a30]">Order</p>
            <p className="text-[16px] font-normal text-[#252a30]">Date</p>
            <p className="text-[16px] font-normal text-[#252a30]">Items</p>
            <p className="text-[16px] font-normal text-[#252a30]">Status</p>
            <p className="text-[16px] font-normal text-[#252a30]">Total</p>
            <span />
          </div>

          <div>
            {orders.map((order) => (
              <article
                key={order.id}
                className="border-b border-[#d7d7d7] py-5 last:border-b-0 md:grid md:grid-cols-[1fr_1fr_0.8fr_0.8fr_0.9fr_160px] md:items-center md:gap-3"
              >
                <div className="md:block">
                  <p className="text-[16px] font-normal text-[#252a30]">#{order.id}</p>
                </div>

                <p className="mt-1 text-[15px] font-normal text-[#646a72] md:mt-0 md:text-[16px]">{order.date}</p>

                <p className="mt-3 text-[15px] font-normal text-[#646a72] md:mt-0 md:text-[16px]">{order.items} items</p>

                <div className="mt-3 md:mt-0">
                  <span
                    className={`ayur-MiniMal-orderHistoryPageEl ayur-MiniMal-orderStatus inline-flex rounded-[999px] px-3 py-1 text-[13px] font-medium ${statusClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <p className="mt-3 text-[16px] font-normal text-[#252a30] md:mt-0">{order.total}</p>

                <button
                  type="button"
                  onClick={() => navigate('/orderdetails')}
                  className="mt-4 inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30] md:mt-0"
                >
                  View Details <ChevronRight size={17} strokeWidth={1.9} />
                </button>

                <div className="mt-3 flex flex-wrap gap-2 md:hidden">
                  <span className="rounded-[4px] border border-[#d4d4d4] px-3 py-1.5 text-[13px] text-[#69707a]">
                    {order.payment}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <button
          type="button"
          onClick={() => navigate('/category')}
          className="ayur-MiniMal-orderHistoryPageEl mt-6 inline-flex items-center gap-2 border-b border-[#252a30] pb-1 text-[16px] font-medium text-[#252a30]"
        >
          Continue Shopping <ChevronRight size={17} strokeWidth={1.9} />
        </button>
      </section>
    </main>
  );
}

export default OrderHistoryPage;
