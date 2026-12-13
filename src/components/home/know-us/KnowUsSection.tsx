import Image from "next/image";
import Link from "next/link";
import "./KnowUsSection.css";

export default function KnowUsSection() {
    return (
        <section className="bt-know-section">
            <div className="bt-know-container">
                <h2 className="bt-know-section-heading">Get to know us</h2>

                <div className="bt-know-grid">
                    <article className="bt-know-card">
                        <div className="bt-know-logo">
                            <Image
                                src="/images/logo-horizontal.webp"
                                alt="Bud and Things by Ashi"
                                width={220}
                                height={90}
                                className="bt-know-logo-image"
                            />
                        </div>
                        <div className="bt-know-content">
                            <span className="bt-know-eyebrow">◆ OUR STORY</span>
                            <h3>Read our story</h3>
                            <p>
                                How a home studio became BUD &amp; THINGS,
                                and the people we make for.
                            </p>
                            <Link href="/our-story">Read more →</Link>
                        </div>
                    </article>

                    <article className="bt-know-card">
                        <div className="bt-know-logo bt-know-logo-emblem">
                            <Image
                                src="/images/logo-horizontal.webp"
                                alt="Bud and Things emblem"
                                width={180}
                                height={90}
                                className="bt-know-logo-image"
                            />
                        </div>
                        <div className="bt-know-content">
                            <span className="bt-know-eyebrow">◆ WHY FROM US</span>
                            <h3>Why people buy from us</h3>
                            <p>
                                Hand-made pieces, free replacement if
                                something arrives damaged, secure payments
                                and gift-ready parcels.
                            </p>
                            <Link href="/why-shop-with-us">Read more →</Link>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
