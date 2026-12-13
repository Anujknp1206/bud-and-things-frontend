
"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent, MouseEvent } from "react";

import Link from "next/link";
import type { DemoProduct } from "@/data/demo-products";
import ProductCard from "../../product/ProductCard";

import "./MostLovedSection.css";
import "../ProductSection.css";

type MostLovedSectionProps = {
    products: DemoProduct[];
};

export default function MostLovedSection({
    products,
}: MostLovedSectionProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const dragRef = useRef({
        dragging: false,
        startX: 0,
        scrollLeft: 0,
        moved: false,
    });

    const [isDragging, setIsDragging] = useState(false);

    const mostLovedProducts = products.filter(
        (product) => product.isBestSeller
    );

    const handlePointerDown = (
        event: PointerEvent<HTMLDivElement>
    ) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;

        const element = scrollRef.current;

        if (!element) return;

        dragRef.current = {
            dragging: true,
            startX: event.clientX,
            scrollLeft: element.scrollLeft,
            moved: false,
        };

        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (
        event: PointerEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.dragging) return;

        const element = scrollRef.current;

        if (!element) return;

        const distance = event.clientX - dragRef.current.startX;

        if (Math.abs(distance) > 5) {
            dragRef.current.moved = true;
        }

        if (dragRef.current.moved) {
            event.preventDefault();

            element.scrollLeft =
                dragRef.current.scrollLeft - distance;
        }
    };

    const handlePointerUp = (
        event: PointerEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.dragging) return;

        dragRef.current.dragging = false;
        setIsDragging(false);

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    };

    const handleClickCapture = (
        event: MouseEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.moved) return;

        event.preventDefault();
        event.stopPropagation();

        dragRef.current.moved = false;
    };

    return (
        <section className="bt-most-loved-section">
            <div className="bt-most-loved-container">

                {/* SECTION HEADING */}

                <div className="bt-most-loved-heading-row">
                    <h2 className="bt-most-loved-heading">
                        Most loved
                    </h2>

                    <Link
                        href="/shop?sort=popular"
                        className="bt-most-loved-all-link"
                    >
                        See all →
                    </Link>
                </div>

                {/* PRODUCT SCROLL */}

                {mostLovedProducts.length > 0 ? (
                    <div
                        ref={scrollRef}
                        className={`bt-most-loved-grid ${
                            isDragging ? "is-dragging" : ""
                        }`}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        onClickCapture={handleClickCapture}
                    >
                        <div className="bt-most-loved-track">
                            {mostLovedProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="bt-most-loved-empty">
                        No popular products available right now.
                    </p>
                )}

            </div>
        </section>
    );
}
