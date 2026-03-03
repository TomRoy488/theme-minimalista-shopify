import {
  BadgeCheck,
  ChevronDown,
  Droplets,
  Leaf,
  Sprout,
  Waves,
  Youtube,
} from 'lucide-react';
import { useState } from 'react';
import '../styles/site-footer.css';

const valueProps = [
  { label: 'Organic', Icon: Leaf },
  { label: 'Hypoallergenic', Icon: Droplets },
  { label: 'Plant Base', Icon: Sprout },
  { label: 'Clean', Icon: Waves },
  { label: 'Green Supplier', Icon: BadgeCheck },
];

const footerGroups = [
  {
    label: 'Shop',
    links: ['Shop All', 'Sale', 'New In', 'Bestsellers', 'Collections', 'Lookbook', 'Gift Cards'],
  },
  {
    label: 'Customer Care',
    links: ['Shipping', 'Orders', 'Account', 'Payments', 'FAQs'],
  },
  {
    label: 'Company',
    links: ['About', 'Stories', 'Contact Us'],
  },
];

const contacts = [
  '(0045) 78 73 72 7',
  'Mon-Fri 09:00 - 15:30 CET',
  'minimalista@hello.com',
  '123 Maple Street',
  'Toronto, ON M1A 1B2',
  'Canada',
];

const payments = ['VISA', 'MC', 'AMEX', 'PayPal', 'Diners', 'Discover'];

function SiteFooter() {
  const [openGroup, setOpenGroup] = useState('Shop');

  return (
    <footer className="ayur-MiniMal-siteFooterEl ayur-MiniMal-siteFooter bg-[#202327] text-[#d6d7db]">
      <section className="ayur-MiniMal-siteFooterEl border-y border-[#dddddd] bg-[#f1f1f1] text-[#2e3137]">
        <div className="ayur-MiniMal-siteFooterEl mx-auto grid w-full max-w-[1920px] grid-cols-1 md:grid-cols-5">
          {valueProps.map(({ label, Icon }) => (
            <div
              key={label}
              className="ayur-MiniMal-siteFooterEl flex min-h-[120px] items-center gap-4 border-b border-[#dddddd] px-5 md:min-h-[110px] md:justify-center md:border-b-0 md:border-r md:px-8 last:border-b-0 md:last:border-r-0"
            >
              <Icon className="ayur-MiniMal-siteFooterEl text-[#2f3238]" size={27} strokeWidth={1.8} />
              <span className="ayur-MiniMal-siteFooterEl text-[16px] font-normal leading-none">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ayur-MiniMal-siteFooterEl border-b border-[#34383e]">
        <div className="ayur-MiniMal-siteFooterEl mx-auto w-full max-w-[1920px] px-5 pb-10 pt-12 md:px-8 md:pb-14 md:pt-14">
          <div className="ayur-MiniMal-siteFooterEl hidden items-start justify-between gap-8 xl:flex">
            <div className="ayur-MiniMal-siteFooterEl max-w-[310px]">
              <p className="ayur-MiniMal-siteFooterEl siteFooter__brand text-[32px] text-[#f1f1f1]">Rejuvenate</p>
              <p className="ayur-MiniMal-siteFooterEl mt-7 text-[15px] leading-[1.45] text-[#d2d4d8]">
                All products in this store are for demo purposes only. The products from this store are from the
                catalog of <a className="ayur-MiniMal-siteFooterEl underline" href="#">True</a>.
              </p>
            </div>

            <div className="ayur-MiniMal-siteFooterEl grid grid-cols-4 gap-0">
              {footerGroups.map((group) => (
                <div key={group.label} className="ayur-MiniMal-siteFooterEl min-w-[130px]">
                  <h4 className="ayur-MiniMal-siteFooterEl text-[16px] font-medium leading-none text-[#f1f1f1]">{group.label}</h4>
                  <ul className="ayur-MiniMal-siteFooterEl mt-6 space-y-3">
                    {group.links.map((link) => (
                      <li key={link} className="ayur-MiniMal-siteFooterEl">
                        <a href="#" className="ayur-MiniMal-siteFooterEl text-[16px] text-[#b9bdc5] underline">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="ayur-MiniMal-siteFooterEl min-w-[180px]">
                <h4 className="ayur-MiniMal-siteFooterEl text-[16px] font-medium leading-none text-[#f1f1f1]">Contacts</h4>
                <div className="ayur-MiniMal-siteFooterEl mt-6 space-y-2">
                  {contacts.map((line) => (
                    <p key={line} className="ayur-MiniMal-siteFooterEl text-[16px] leading-[1.35] text-[#b9bdc5]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="ayur-MiniMal-siteFooterEl max-w-[340px]">
              <h4 className="ayur-MiniMal-siteFooterEl text-[18px] font-medium leading-none text-[#f1f1f1]">Stay Updated</h4>
              <p className="ayur-MiniMal-siteFooterEl mt-4 text-[16px] leading-[1.45] text-[#d2d4d8]">
                Subscribe to our newsletter and never miss an update, from fresh arrivals to exclusive deals tailored
                just for you.
              </p>

              <input
                type="email"
                placeholder="Your E-mail"
                className="ayur-MiniMal-siteFooterEl mt-8 h-[58px] w-full rounded-[4px] border border-[#363a40] bg-[#2e3137] px-6 text-[16px] text-[#f1f1f1] placeholder:text-[#8b9098]"
              />
              <button
                type="button"
                className="ayur-MiniMal-siteFooterEl mt-3 h-[58px] w-full rounded-[4px] bg-[#f1f1f1] text-[16px] font-medium text-[#1d2126]"
              >
                Subscribe
              </button>

              <p className="ayur-MiniMal-siteFooterEl mt-4 text-[15px] leading-[1.35] text-[#a8acb4]">
                By clicking the button you agree to the{' '}
                <a href="#" className="ayur-MiniMal-siteFooterEl underline text-[#d9dbe0]">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>

          <div className="ayur-MiniMal-siteFooterEl xl:hidden">
            <div className="ayur-MiniMal-siteFooterEl">
              <p className="ayur-MiniMal-siteFooterEl siteFooter__brand text-[32px] text-[#f1f1f1]">Rejuvenate</p>
              <p className="ayur-MiniMal-siteFooterEl mt-6 text-[16px] leading-[1.45] text-[#d2d4d8]">
                All products in this store are for demo purposes only. The products from this store are from the
                catalog of <a className="ayur-MiniMal-siteFooterEl underline" href="#">True</a>.
              </p>
            </div>

            <div className="ayur-MiniMal-siteFooterEl mt-8 border-y border-[#34383e]">
              {footerGroups.map((group) => {
                const isOpen = openGroup === group.label;

                return (
                  <div key={group.label} className="ayur-MiniMal-siteFooterEl border-b border-[#34383e] last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setOpenGroup(isOpen ? '' : group.label)}
                      className="ayur-MiniMal-siteFooterEl flex h-[70px] w-full items-center justify-between text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="ayur-MiniMal-siteFooterEl text-[16px] font-medium text-[#f1f1f1]">{group.label}</span>
                      <ChevronDown
                        size={19}
                        strokeWidth={2}
                        className={`ayur-MiniMal-siteFooterEl transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <div className={`ayur-MiniMal-siteFooterEl siteFooter__accordion ${isOpen ? 'siteFooter__accordion--open' : ''}`}>
                      <div className="ayur-MiniMal-siteFooterEl space-y-3 pb-5">
                        {group.links.map((link) => (
                          <a key={link} href="#" className="ayur-MiniMal-siteFooterEl block text-[15px] text-[#b9bdc5] underline">
                            {link}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="ayur-MiniMal-siteFooterEl mt-8">
              <h4 className="ayur-MiniMal-siteFooterEl text-[18px] font-medium text-[#f1f1f1]">Stay Updated</h4>
              <p className="ayur-MiniMal-siteFooterEl mt-4 text-[16px] leading-[1.45] text-[#d2d4d8]">
                Subscribe to our newsletter and never miss an update, from fresh arrivals to exclusive deals tailored
                just for you.
              </p>

              <input
                type="email"
                placeholder="Your E-mail"
                className="ayur-MiniMal-siteFooterEl mt-6 h-[58px] w-full rounded-[4px] border border-[#363a40] bg-[#2e3137] px-5 text-[16px] text-[#f1f1f1] placeholder:text-[#8b9098]"
              />
              <button
                type="button"
                className="ayur-MiniMal-siteFooterEl mt-3 h-[58px] w-full rounded-[4px] bg-[#f1f1f1] text-[16px] font-medium text-[#1d2126]"
              >
                Subscribe
              </button>
              <p className="ayur-MiniMal-siteFooterEl mt-4 text-[15px] leading-[1.35] text-[#a8acb4]">
                By clicking the button you agree to the{' '}
                <a href="#" className="ayur-MiniMal-siteFooterEl underline text-[#d9dbe0]">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ayur-MiniMal-siteFooterEl border-b border-[#34383e]">
        <div className="ayur-MiniMal-siteFooterEl mx-auto grid w-full max-w-[1920px] grid-cols-1 gap-7 px-5 py-8 md:grid-cols-[1fr_2fr_1fr] md:items-end md:gap-6 md:px-8 md:py-9">
          <div className="ayur-MiniMal-siteFooterEl flex gap-6">
            <div className="ayur-MiniMal-siteFooterEl">
              <p className="ayur-MiniMal-siteFooterEl text-[15px] text-[#8d929a]">Currency</p>
              <button
                type="button"
                className="ayur-MiniMal-siteFooterEl mt-3 inline-flex h-[44px] min-w-[106px] items-center justify-between rounded-[4px] bg-[#2e3137] px-4 text-[16px] text-[#eceef2]"
              >
                CAD $
                <ChevronDown size={16} strokeWidth={2} />
              </button>
            </div>
            <div className="ayur-MiniMal-siteFooterEl">
              <p className="ayur-MiniMal-siteFooterEl text-[15px] text-[#8d929a]">Language</p>
              <button
                type="button"
                className="ayur-MiniMal-siteFooterEl mt-3 inline-flex h-[44px] min-w-[118px] items-center justify-between rounded-[4px] bg-[#2e3137] px-4 text-[16px] text-[#eceef2]"
              >
                English
                <ChevronDown size={16} strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="ayur-MiniMal-siteFooterEl">
            <p className="ayur-MiniMal-siteFooterEl text-[15px] text-[#8d929a]">Payment Available</p>
            <div className="ayur-MiniMal-siteFooterEl mt-3 flex flex-wrap gap-2">
              {payments.map((method) => (
                <span
                  key={method}
                  className="ayur-MiniMal-siteFooterEl inline-flex h-[36px] min-w-[62px] items-center justify-center rounded-[4px] bg-white px-2 text-[11px] font-semibold text-[#1f2328]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          <div className="ayur-MiniMal-siteFooterEl">
            <p className="ayur-MiniMal-siteFooterEl text-[15px] text-[#8d929a] md:text-right">Join Our Social Media</p>
            <div className="ayur-MiniMal-siteFooterEl mt-3 flex items-center gap-5 md:justify-end">
              <a href="#" className="ayur-MiniMal-siteFooterEl text-[#eceef2]" aria-label="Snapchat">
                <BadgeCheck size={27} strokeWidth={1.8} />
              </a>
              <a href="#" className="ayur-MiniMal-siteFooterEl text-[#eceef2]" aria-label="YouTube">
                <Youtube size={27} strokeWidth={1.8} />
              </a>
              <a href="#" className="ayur-MiniMal-siteFooterEl text-[#eceef2]" aria-label="Vimeo">
                <Waves size={27} strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ayur-MiniMal-siteFooterEl">
        <div className="ayur-MiniMal-siteFooterEl mx-auto flex w-full max-w-[1920px] flex-col gap-7 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8 md:py-10">
          <p className="ayur-MiniMal-siteFooterEl text-[16px] text-[#bfc3ca]">
            © 2026 Minimalista Sapphire. Powered by Shopify
          </p>
          <div className="ayur-MiniMal-siteFooterEl flex flex-wrap items-center gap-8">
            <a href="#" className="ayur-MiniMal-siteFooterEl text-[16px] text-[#eceef2]">
              Refund Policy
            </a>
            <a href="#" className="ayur-MiniMal-siteFooterEl text-[16px] text-[#eceef2]">
              Privacy Policy
            </a>
            <a href="#" className="ayur-MiniMal-siteFooterEl text-[16px] text-[#eceef2]">
              Terms Of Service
            </a>
          </div>
        </div>
      </section>
    </footer>
  );
}

export default SiteFooter;
