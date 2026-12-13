
import Image from "next/image";
import Link from "next/link";
import "./StoreFooter.css";

const footerGroups = [
  {
    title: "SHOP",
    links: [
      { label: "Glass Candles", href: "/shop/glass-candles" },
      { label: "Moulded Candles", href: "/shop/moulded-candles" },
      { label: "Tealight Candles", href: "/shop/tealight-candles" },
      { label: "Urli Candles", href: "/shop/urli-candles" },
      { label: "Handcast Trays", href: "/shop/handcast-trays" },
      { label: "All products", href: "/shop" },
    ],
  },
  {
    title: "HELP",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Track your order", href: "/track-order" },
      { label: "Shipping & delivery", href: "/shipping" },
      { label: "Cancellations & replacements", href: "/cancellations" },
      { label: "FAQ", href: "/faq" },
      { label: "Product care", href: "/product-care" },
    ],
  },
  {
    title: "ABOUT",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Why buy from us", href: "/why-shop-with-us" },
      { label: "Journal", href: "/journal" },
      { label: "Your account", href: "/account" },
    ],
  },
  {
    title: "POLICIES",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms & conditions", href: "/terms-and-conditions" },
    ],
  },
];

const trustMessages = [
  {
    icon: "✧",
    text: "Every swirl is one of a kind",
  },
  {
    icon: "♧",
    text: "Breaks on the way? We make it again, free",
  },
  {
    icon: "▤",
    text: "Every gift carries a hand-written note",
  },
];

const paymentMethods = [
  "UPI",
  "VISA",
  "Mastercard",
  "RuPay",
  "Net Banking",
  "Cards",
];

function SocialIcon({
  type,
}: {
  type: "instagram" | "pinterest" | "email";
}) {
  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (type === "pinterest") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.8-.1-1.9.1-2.8l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.8 0 1.2.6 1.2 1.4 0 .9-.6 2.2-.9 3.4-.3 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.5-1.8-4.2-4.3-4.2-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.9.8 2.4.1.2.2.3.1.5l-.3 1c-.1.3-.2.4-.5.3-1.2-.6-1.9-2.3-1.9-3.7 0-3 2.2-5.8 6.4-5.8 3.4 0 6 2.4 6 5.7 0 3.4-2.1 6.2-5 6.2-1 0-2-.5-2.4-1.1l-.7 2.7c-.3 1-.9 2-1.3 2.7A9 9 0 1 0 12 3Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export default function StoreFooter() {
  return (
    <footer className="bt-footer">

      {/* MAIN FOOTER */}
      <div className="bt-footer-main">

        {/* BRAND */}
        <div className="bt-footer-brand">
          <Link href="/" className="bt-footer-logo">
            <Image
              src="/images/logo-stacked.webp"
              alt="Bud and Things by Ashi"
              width={180}
              height={180}
              className="bt-footer-logo-image"
            />
          </Link>
          <p>
            Made with thought. Given with feeling.
          </p>

          <div className="bt-footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <SocialIcon type="instagram" />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
            >
              <SocialIcon type="pinterest" />
            </a>

            <a
              href="mailto:hello@budandthings.com"
              aria-label="Email us"
            >
              <SocialIcon type="email" />
            </a>
          </div>
        </div>

        {/* NAVIGATION GROUPS */}
        {footerGroups.map((group) => (
          <div className="bt-footer-column" key={group.title}>
            <h3>{group.title}</h3>

            <ul>
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* TRUST MESSAGES */}
      <div className="bt-footer-trust">
        {trustMessages.map((item) => (
          <div className="bt-footer-trust-item" key={item.text}>
            <span>{item.icon}</span>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      {/* PAYMENT METHODS */}
      <div className="bt-footer-payments">
        {paymentMethods.map((method) => (
          <span
            className="bt-footer-payment"
            key={method}
          >
            {method}
          </span>
        ))}
      </div>

      {/* COPYRIGHT */}
      <div className="bt-footer-bottom">
        <p>
          © {new Date().getFullYear()} BUD &amp; THINGS by Ashi.
          All rights reserved.
        </p>
      </div>

    </footer>
  );
}
