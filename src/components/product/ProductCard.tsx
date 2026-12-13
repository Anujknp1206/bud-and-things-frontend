
"use client";

import Link from "next/link";
import { useState } from "react";
import type { DemoProduct } from "@/data/demo-products";

type ProductCardProps = {
    product: DemoProduct;
};

function HeartIcon({ filled }: { filled: boolean }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M20.5 8.8c0 5.2-8.5 11-8.5 11s-8.5-5.8-8.5-11A4.5 4.5 0 0 1 12 6.1a4.5 4.5 0 0 1 8.5 2.7Z"
                fill={filled ? "currentColor" : "none"}
            />
        </svg>
    );
}

export default function ProductCard({ product }: ProductCardProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    return (
        <article className="bt-product-card">

            {/* PRODUCT IMAGE */}
            <Link
                href={`/product/${product.slug}`}
                className="bt-product-image-link"
                aria-label={`View ${product.name}`}
            ><div className="bt-product-image-wrapper bt-shine">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="bt-product-image"
                            loading="lazy"
                            draggable={false}
                        />
                    ) : (
                        <div className="bt-product-image-placeholder">
                            <span>Bud &amp; Things</span>
                        </div>
                    )}
                </div>
            </Link>

            {/* PRODUCT DETAILS */}
            <div className="bt-product-details">

                {/* CATEGORY */}
                <span className="bt-product-category">
                    <span className="bt-product-category-dot" />
                    {product.categoryLabel}
                </span>

                {/* PRODUCT NAME */}
                <Link
                    href={`/product/${product.slug}`}
                    className="bt-product-name"
                >
                    {product.name}
                </Link>

                {/* PRODUCT COLOUR SWATCH */}
                {product.swatchColor && (
                    <div className="bt-product-swatches">
                        <span
                            className="bt-product-swatch"
                            style={{
                                backgroundColor: product.swatchColor,
                            }}
                            aria-label="Available product colour"
                            title="Product colour"
                        />
                    </div>
                )}

                {/* PRICE AND ACTIONS */}
                <div className="bt-product-bottom">

                    <span className="bt-product-price">
                        ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <div className="bt-product-actions">

                        {/* WISHLIST */}
                        <button
                            type="button"
                            className={`bt-product-wishlist ${isWishlisted ? "is-active" : ""
                                }`}
                            aria-label={
                                isWishlisted
                                    ? "Remove from wishlist"
                                    : "Add to wishlist"
                            }
                            aria-pressed={isWishlisted}
                            onClick={() =>
                                setIsWishlisted((current) => !current)
                            }
                        >
                            <HeartIcon filled={isWishlisted} />
                        </button>

                        {/* ADD BUTTON */}
                        <button
                            type="button"
                            className={`bt-product-add ${isAdded ? "is-added" : ""
                                }`}
                            onClick={() => setIsAdded((current) => !current)}
                        >
                            {isAdded ? "Added" : "Add"}
                        </button>

                    </div>
                </div>
            </div>
        </article>
    );
}
