
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import "./FeaturedProduct.css";

type FeaturedProductData = {
    name: string;
    slug: string;
    eyebrow: string;
    description: string;
    story: string;
    price: number;
    image: string;
    highlights: string[];
};

const featuredProduct: FeaturedProductData = {
    name: "Iced Latte",
    slug: "iced-latte",
    eyebrow: "THE LITTLE JOY",
    description:
        "Fresh coffee over cold milk, smooth and a little sweet, like the first sip of an iced latte.",
    story:
        "A hand-poured glass candle made to bring a soft, comforting glow to your everyday moments.",
    price: 329,
    image: "/images/placeholders/Cozy%20Candlelit%20Window%20Still%20Life.png",
    highlights: [
        "Hand-poured in small batches",
        "An everyday gift-ready",
    ],
};
export default function FeaturedProduct() {
    const [added, setAdded] = useState(false);

    return (
        <section className="bt-featured-section">
            <div className="bt-featured-container">

                {/* PRODUCT IMAGE */}
                <div className="bt-featured-visual">
                    <Link
                        href={`/product/${featuredProduct.slug}`}
                        className="bt-featured-image"
                    >
                        <Image
                            src={featuredProduct.image}
                            alt={featuredProduct.name}
                            fill
                            priority={false}
                            sizes="(max-width: 700px) 100vw, 50vw"
                        />
                    </Link>
                </div>

                {/* PRODUCT CONTENT */}
                <div className="bt-featured-content">

                    <span className="bt-featured-eyebrow">
                        <span>✦</span>
                        {featuredProduct.eyebrow}
                    </span>

                    <h2>{featuredProduct.name}</h2>

                    <p className="bt-featured-description">
                        {featuredProduct.description}
                    </p>

                    <p className="bt-featured-story">
                        {featuredProduct.story}
                    </p>

                    <div className="bt-featured-highlights">
                        {featuredProduct.highlights.map((highlight) => (
                            <span key={highlight}>
                                <span className="bt-featured-highlight-icon">
                                    ♧
                                </span>
                                {highlight}
                            </span>
                        ))}
                    </div>

                    <div className="bt-featured-actions">
                        <strong className="bt-featured-price">
                            ₹{featuredProduct.price.toLocaleString("en-IN")}
                        </strong>

                        <Link
                            href={`/product/${featuredProduct.slug}`}
                            className="bt-featured-button primary"
                        >
                            See iced latte
                        </Link>

                        <button
                            type="button"
                            className="bt-featured-button outline"
                            onClick={() => setAdded(true)}
                        >
                            {added ? "Added" : "Add to cart"}
                        </button>
                    </div>

                    {added && (
                        <p className="bt-featured-feedback" role="status">
                            Iced Latte added to your demo cart.
                        </p>
                    )}
                </div>

            </div>
        </section>
    );
}
