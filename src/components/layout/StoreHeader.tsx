
import Link from "next/link";

type NavItem = {
    label: string;
    href: string;
};

type StoreHeaderProps = {
    logoUrl?: "/images/logo-horizontal.webp";
    navItems?: NavItem[];
    wishlistCount?: number;
    cartCount?: number;
};

const defaultNavItems: NavItem[] = [
    { label: "Shop", href: "/shop" },
    { label: "Gifting", href: "/gifting" },
    { label: "Our Story", href: "/our-story" },
    { label: "Help", href: "/help" },
];

function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.2 4.2" />
        </svg>
    );
}

function WishlistIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 8.8c0 5.2-8.5 11-8.5 11s-8.5-5.8-8.5-11A4.5 4.5 0 0 1 12 6.1a4.5 4.5 0 0 1 8.5 2.7Z" />
        </svg>
    );
}

function AccountIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="7.5" r="3.5" />
            <path d="M4.5 21v-1.8a7.5 7.5 0 0 1 15 0V21" />
        </svg>
    );
}

function CartIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 8H6" />
            <circle cx="10" cy="20" r="1.2" />
            <circle cx="18" cy="20" r="1.2" />
        </svg>
    );
}

function BrandMark() {
    return (
        <svg
            className="bt-brand-mark"
            viewBox="0 0 54 58"
            role="img"
            aria-label="Bud and Things floral mark"
        >
            <path d="M27 55C22 38 22 19 35 3c2 17-1 29-8 39" />
            <path d="M25 51C12 38 7 25 10 10c11 10 17 22 16 35" />
            <path d="M27 48C36 35 44 27 48 13c-14 6-22 17-21 32" />
            <path d="M27 55V22" />
        </svg>
    );
}

function CountBadge({ count }: { count: number }) {
    if (count <= 0) return null;

    return <span className="bt-header-count">{count}</span>;
}

export default function StoreHeader({
    logoUrl = "/images/logo-horizontal.webp",
    navItems = defaultNavItems,
    wishlistCount = 1,
    cartCount = 4,
}: StoreHeaderProps) {
    return (
        <header className="bt-header">
            <div className="bt-header-inner">
                {/* Brand */}
                <Link href="/" className="bt-brand" aria-label="Bud and Things home">
                    {logoUrl ? (
                        <img
                            src={logoUrl}
                            alt="Bud & Things"
                            className="bt-brand-image"
                        />
                    ) : (
                        <>
                            <BrandMark />
                            <span className="bt-brand-copy">
                                <span className="bt-brand-name">BUD &amp; THINGS</span>
                                <span className="bt-brand-tagline">by Ashi</span>
                            </span>
                        </>
                    )}
                </Link>

                {/* Desktop navigation */}
                <nav className="bt-main-nav" aria-label="Main navigation">
                    {navItems.map((item) => (
                        <Link
                            href={item.href}
                            className="bt-nav-link"
                            key={item.label}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Header actions */}
                <div className="bt-header-actions">
                    <Link
                        href="/search"
                        className="bt-header-action"
                        aria-label="Search"
                    >
                        <SearchIcon />
                    </Link>

                    <Link
                        href="/wishlist"
                        className="bt-header-action bt-action-with-count"
                        aria-label={`Wishlist, ${wishlistCount} items`}
                    >
                        <WishlistIcon />
                        <CountBadge count={wishlistCount} />
                    </Link>

                    <Link
                        href="/account"
                        className="bt-header-action"
                        aria-label="My account"
                    >
                        <AccountIcon />
                    </Link>

                    <Link
                        href="/cart"
                        className="bt-header-action bt-action-with-count"
                        aria-label={`Shopping cart, ${cartCount} items`}
                    >
                        <CartIcon />
                        <CountBadge count={cartCount} />
                    </Link>
                </div>

                {/* Mobile navigation */}
                <details className="bt-mobile-menu">
                    <summary aria-label="Open navigation menu">
                        <span />
                        <span />
                        <span />
                    </summary>

                    <nav className="bt-mobile-nav" aria-label="Mobile navigation">
                        {navItems.map((item) => (
                            <Link href={item.href} key={item.label}>
                                {item.label}
                            </Link>
                        ))}
                        <Link href="/search">Search</Link>
                        <Link href="/wishlist">Wishlist</Link>
                        <Link href="/account">My Account</Link>
                        <Link href="/cart">Cart</Link>
                    </nav>
                </details>
            </div>
        </header>
    );
}
