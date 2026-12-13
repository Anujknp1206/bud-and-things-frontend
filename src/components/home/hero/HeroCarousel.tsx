
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = {
    id: string;
    name: string;
    image: string;
    price?: number;
};

type HeroCarouselProps = {
    slides: HeroSlide[];
};

const TRANSITION_DURATION = 900;

export default function HeroCarousel({ slides }: HeroCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [previousIndex, setPreviousIndex] = useState<number | null>(null);

    const goToSlide = (nextIndex: number) => {
        if (
            nextIndex === activeIndex ||
            nextIndex < 0 ||
            nextIndex >= slides.length
        ) {
            return;
        }

        setPreviousIndex(activeIndex);
        setActiveIndex(nextIndex);
    };

    // Automatic slide transition
    useEffect(() => {
        if (slides.length <= 1) return;

        const interval = window.setInterval(() => {
            goToSlide((activeIndex + 1) % slides.length);
        }, 5000);

        return () => window.clearInterval(interval);
    }, [activeIndex, slides.length]);

    // Remove previous image after crossfade completes
    useEffect(() => {
        if (previousIndex === null) return;

        const timeout = window.setTimeout(() => {
            setPreviousIndex(null);
        }, TRANSITION_DURATION);

        return () => window.clearTimeout(timeout);
    }, [previousIndex, activeIndex]);

    // Reset when slide collection changes
    useEffect(() => {
        setActiveIndex(0);
        setPreviousIndex(null);
    }, [slides.length]);

    if (slides.length === 0) {
        return (
            <div className="bt-hero-empty">
                <span>No product images found</span>
                <small>Add images to public/images/placeholders</small>
            </div>
        );
    }

    const activeSlide = slides[activeIndex];

    return (
        <div className="bt-hero-carousel">

            {/* PRODUCT IMAGE */}
            <div className="bt-hero-image-card bt-shine">

                {/* Previous image stays visible during transition */}
                {previousIndex !== null && slides[previousIndex] && (
                    <Image
                        src={slides[previousIndex].image}
                        alt={slides[previousIndex].name}
                        fill
                        sizes="(max-width: 768px) 80vw, 310px"
                        className="bt-hero-product-image bt-hero-image-previous"
                    />
                )}

                {/* Current image fades in */}
                <Image
                    key={activeSlide.id}
                    src={activeSlide.image}
                    alt={activeSlide.name}
                    fill
                    priority={activeIndex === 0}
                    sizes="(max-width: 768px) 80vw, 310px"
                    className={`bt-hero-product-image bt-hero-image-current ${
                        previousIndex !== null ? "is-transitioning" : ""
                    }`}
                />

                {/* PRODUCT LABEL */}
                <div className="bt-hero-product-label">
                    <span>{activeSlide.name}</span>

                    {typeof activeSlide.price === "number" && (
                        <>
                            <span className="bt-hero-label-separator">·</span>
                            <span>
                                ₹{activeSlide.price.toLocaleString("en-IN")}
                            </span>
                        </>
                    )}
                </div>
            </div>

            {/* SLIDE DOTS */}
            {slides.length > 1 && (
                <div className="bt-hero-dots" aria-label="Product slides">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            type="button"
                            className={`bt-hero-dot ${
                                activeIndex === index ? "active" : ""
                            }`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Show ${slide.name}`}
                            aria-current={
                                activeIndex === index ? "true" : undefined
                            }
                        />
                    ))}
                </div>
            )}

        </div>
    );
}
