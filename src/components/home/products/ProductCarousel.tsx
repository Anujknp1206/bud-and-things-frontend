"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import type {
    MouseEvent as ReactMouseEvent,
    PointerEvent as ReactPointerEvent,
} from "react";

import Link from "next/link";

import type { DemoProduct } from "@/data/demo-products";
import ProductCard from "../../product/ProductCard";

import "../ProductSection.css";

export type ProductFilter = {
    label: string;
    value: string;
};

type ProductCarouselProps = {
    products: DemoProduct[];
    filters: ProductFilter[];
    defaultFilter: string;
    title: string;
    eyebrow?: string;
    viewAllHref?: string;
    viewAllLabel?: string;
    layout?: "horizontal" | "stacked";
};

export default function ProductCarousel({
    products,
    filters,
    defaultFilter,
    title,
    eyebrow,
    viewAllHref,
    viewAllLabel,
    layout = "stacked",
}: ProductCarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const dragRef = useRef({
        dragging: false,
        startX: 0,
        scrollLeft: 0,
        moved: false,
    });

    const [activeFilter, setActiveFilter] = useState(defaultFilter);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const filteredProducts =
        activeFilter === "all" || activeFilter === "best-sellers"
            ? products
            : products.filter(
                (product) => product.category === activeFilter
            );

    const updateArrows = useCallback(() => {
        const element = scrollRef.current;

        if (!element) return;

        const maxScroll = element.scrollWidth - element.clientWidth;

        setCanScrollLeft(element.scrollLeft > 2);
        setCanScrollRight(maxScroll > 2 && element.scrollLeft < maxScroll - 2);
    }, []);

    useEffect(() => {
        const element = scrollRef.current;

        if (!element) return;

        updateArrows();

        element.addEventListener("scroll", updateArrows, {
            passive: true,
        });

        const observer = new ResizeObserver(updateArrows);
        observer.observe(element);

        return () => {
            element.removeEventListener("scroll", updateArrows);
            observer.disconnect();
        };
    }, [updateArrows, filteredProducts.length]);

    useEffect(() => {
        const element = scrollRef.current;

        if (!element) return;

        element.scrollTo({
            left: 0,
            behavior: "auto",
        });

        requestAnimationFrame(updateArrows);
    }, [activeFilter, updateArrows]);

    const scrollProducts = (direction: "left" | "right") => {
        const element = scrollRef.current;

        if (!element) return;

        /*
         * Move by one visible viewport.
         * This advances 1, 2, 3 or 4 cards depending on screen width.
         */
        element.scrollBy({
            left: direction === "right"
                ? element.clientWidth
                : -element.clientWidth,
            behavior: "smooth",
        });
    };

    const handlePointerDown = (
        event: ReactPointerEvent<HTMLDivElement>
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
        event: ReactPointerEvent<HTMLDivElement>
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
            element.scrollLeft = dragRef.current.scrollLeft - distance;
        }
    };

    const handlePointerUp = (
        event: ReactPointerEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.dragging) return;

        dragRef.current.dragging = false;
        setIsDragging(false);

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }

        updateArrows();
    };

    const handleClickCapture = (
        event: ReactMouseEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.moved) return;

        event.preventDefault();
        event.stopPropagation();
        dragRef.current.moved = false;
    };

    return (
        <div className="bt-product-carousel">
            {/* HEADING AND FILTERS */}

            {layout === "stacked" ? (
                <div className="bt-product-section-heading bt-product-section-heading--stacked">
                    <div className="bt-product-heading-top">
                        <div className="bt-product-heading-main">
                            {eyebrow && (
                                <span className="bt-product-eyebrow">
                                    {eyebrow}
                                </span>
                            )}

                            <h2>{title}</h2>
                        </div>

                        {viewAllHref && (
                            <Link
                                href={viewAllHref}
                                className="bt-product-view-all"
                            >
                                {viewAllLabel || "View all"} →
                            </Link>
                        )}
                    </div>

                    <div
                        className="bt-product-filters"
                        role="group"
                        aria-label="Filter products"
                    >
                        {filters.map((filter) => (
                            <button
                                type="button"
                                key={filter.value}
                                className={`bt-product-filter ${
                                    activeFilter === filter.value ? "active" : ""
                                }`}
                                aria-pressed={activeFilter === filter.value}
                                onClick={() => setActiveFilter(filter.value)}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="bt-product-section-heading bt-product-section-heading--filters">
                    <div className="bt-product-heading-main">
                        {eyebrow && (
                            <span className="bt-product-eyebrow">
                                {eyebrow}
                            </span>
                        )}

                        <h2>{title}</h2>
                    </div>

                    <div className="bt-product-heading-controls">
                        <div
                            className="bt-product-filters"
                            role="group"
                            aria-label="Filter products"
                        >
                            {filters.map((filter) => (
                                <button
                                    type="button"
                                    key={filter.value}
                                    className={`bt-product-filter ${
                                        activeFilter === filter.value ? "active" : ""
                                    }`}
                                    aria-pressed={activeFilter === filter.value}
                                    onClick={() => setActiveFilter(filter.value)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* LEFT ARROW */}

            {canScrollLeft && (
                <button
                    type="button"
                    className="bt-product-arrow bt-product-arrow-left"
                    onClick={() => scrollProducts("left")}
                    aria-label="Scroll products left"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                </button>
            )}

            {/* HORIZONTAL PRODUCT LIST */}

            <div
                ref={scrollRef}
                className={`bt-product-scroll ${
                    isDragging ? "is-dragging" : ""
                }`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onClickCapture={handleClickCapture}
            >
                <div
                    className={`bt-product-track ${
                        layout === "stacked" ? "bt-best-sellers-track" : ""
                    }`}
                >
                    {filteredProducts.map((product) => (
                        <ProductCard
                            product={product}
                            key={product.id}
                        />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="bt-product-empty">
                        No products found in this category.
                    </div>
                )}
            </div>

            {/* RIGHT ARROW */}

            {canScrollRight && (
                <button
                    type="button"
                    className="bt-product-arrow bt-product-arrow-right"
                    onClick={() => scrollProducts("right")}
                    aria-label="Scroll products right"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                    </svg>
                </button>
            )}
        </div>
    );
}