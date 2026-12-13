
"use client";

import Link from "next/link";
import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import type { Category } from "./ShopByCategory";

type CategoryScrollerProps = {
    categories: Category[];
};

export default function CategoryScroller({
    categories,
}: CategoryScrollerProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const dragRef = useRef({
        isDragging: false,
        startX: 0,
        scrollLeft: 0,
        moved: false,
    });

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const updateScrollButtons = useCallback(() => {
        const element = scrollRef.current;

        if (!element) return;

        const maxScroll =
            element.scrollWidth - element.clientWidth;

        setCanScrollLeft(element.scrollLeft > 2);
        setCanScrollRight(element.scrollLeft < maxScroll - 2);
    }, []);

    useEffect(() => {
        const element = scrollRef.current;

        if (!element) return;

        updateScrollButtons();

        element.addEventListener("scroll", updateScrollButtons, {
            passive: true,
        });

        const resizeObserver = new ResizeObserver(updateScrollButtons);
        resizeObserver.observe(element);

        return () => {
            element.removeEventListener("scroll", updateScrollButtons);
            resizeObserver.disconnect();
        };
    }, [updateScrollButtons, categories.length]);

    const scrollCategories = (direction: "left" | "right") => {
        const element = scrollRef.current;

        if (!element) return;

        const distance = element.clientWidth * 0.8;

        element.scrollBy({
            left: direction === "right" ? distance : -distance,
            behavior: "smooth",
        });
    };

    const handlePointerDown = (
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        // Native touch scrolling is retained on mobile.
        if (event.pointerType !== "mouse" || event.button !== 0) return;

        const element = scrollRef.current;

        if (!element) return;

        dragRef.current = {
            isDragging: true,
            startX: event.clientX,
            scrollLeft: element.scrollLeft,
            moved: false,
        };

        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.isDragging) return;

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
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        if (!dragRef.current.isDragging) return;

        dragRef.current.isDragging = false;
        setIsDragging(false);

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }

        updateScrollButtons();

        // Keep the moved flag briefly so the following click can be ignored.
        if (dragRef.current.moved) {
            window.setTimeout(() => {
                dragRef.current.moved = false;
            }, 0);
        }
    };

    const handleClickCapture = (
        event: React.MouseEvent<HTMLDivElement>
    ) => {
        if (dragRef.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            dragRef.current.moved = false;
        }
    };

    return (
        <div className="bt-category-carousel">

            {/* LEFT ARROW */}
            {canScrollLeft && (
                <button
                    type="button"
                    className="bt-category-arrow bt-category-arrow-left"
                    onClick={() => scrollCategories("left")}
                    aria-label="Scroll categories left"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                </button>
            )}

            {/* CATEGORY SCROLL AREA */}
            <div
                ref={scrollRef}
                className={`bt-category-scroll ${isDragging ? "is-dragging" : ""
                    }`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onClickCapture={handleClickCapture}
            >
                <div className="bt-category-track">
                    {categories.map((category) => (
                        <Link
                            href={`/category/${category.slug}`}
                            className="bt-category-card"
                            key={category.id}
                            draggable={false}
                        >
                            <div className="bt-category-image-wrapper bt-shine">
                                {category.image ? (
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="bt-category-image"
                                        loading="lazy"
                                        draggable={false}
                                    />
                                ) : (
                                    <div className="bt-category-image-fallback">
                                        <span>Bud &amp; Things</span>
                                    </div>
                                )}
                            </div>

                            <div className="bt-category-info">
                                <h3>{category.name}</h3>

                                <span>
                                    {category.productCount}{" "}
                                    {category.productCount === 1
                                        ? "product"
                                        : "products"}{" "}
                                    →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* RIGHT ARROW */}
            {canScrollRight && (
                <button
                    type="button"
                    className="bt-category-arrow bt-category-arrow-right"
                    onClick={() => scrollCategories("right")}
                    aria-label="Scroll categories right"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                    </svg>
                </button>
            )}

        </div>
    );
}
