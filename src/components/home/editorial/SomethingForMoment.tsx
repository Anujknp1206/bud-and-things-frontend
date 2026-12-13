
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import "./SomethingForMoment.css";

type Occasion = {
    id: string;
    label: string;
};

type GiftPair = {
    id: number;
    name: string;
    description: string;
    price: number;
    occasion: string[];
    image: string;
    secondImage: string;
};

const occasions: Occasion[] = [
    { id: "all", label: "Everything" },
    { id: "charm", label: "Charming" },
    { id: "new-home", label: "New Home" },
    { id: "celebration", label: "Celebration" },
    { id: "birthday", label: "Birthday" },
    { id: "anniversary", label: "Anniversary" },
    { id: "housewarming", label: "Housewarming" },
    { id: "wedding", label: "Wedding" },
    { id: "thank-you", label: "Thank you" },
    { id: "festive", label: "Festive" },
    { id: "just-because", label: "Just because" },
];


const placeholderImage =
    "/images/placeholders/Cozy%20Candlelit%20Window%20Still%20Life.png";

const giftPairs: GiftPair[] = [
    {
        id: 1,
        name: "Morning Ritual",
        description: "Vanilla Gold · Little Moments",
        price: 528,
        occasion: ["birthday", "anniversary", "celebration"],
        image: placeholderImage,
        secondImage: placeholderImage,
    },
    {
        id: 2,
        name: "A Little Celebration",
        description: "Handmade candle · Thoughtful keepsake",
        price: 649,
        occasion: ["wedding", "festive", "birthday"],
        image: placeholderImage,
        secondImage: placeholderImage,
    },
    {
        id: 3,
        name: "Welcome Home",
        description: "Warm glow · Handmade decor",
        price: 799,
        occasion: ["new-home", "housewarming"],
        image: placeholderImage,
        secondImage: placeholderImage,
    },
    {
        id: 4,
        name: "Just Because",
        description: "A little joy for an ordinary day",
        price: 499,
        occasion: ["just-because", "thank-you", "charm"],
        image: placeholderImage,
        secondImage: placeholderImage,
    },
];


export default function SomethingForMoment() {
    const [activeOccasion, setActiveOccasion] = useState("all");
    const [addedPairs, setAddedPairs] = useState<number[]>([]);

    const filteredPairs = useMemo(() => {
        if (activeOccasion === "all") return giftPairs;

        return giftPairs.filter((pair) =>
            pair.occasion.includes(activeOccasion)
        );
    }, [activeOccasion]);

    const handleAddPair = (id: number) => {
        setAddedPairs((current) =>
            current.includes(id)
                ? current
                : [...current, id]
        );
    };

    return (
        <section className="bt-moment-section">
            <div className="bt-moment-container">

                {/* SECTION HEADING */}
                <div className="bt-moment-heading">
                    <h2>Something for the moment</h2>
                </div>

                {/* OCCASION FILTERS */}
                <div
                    className="bt-moment-filters"
                    role="group"
                    aria-label="Filter gifts by occasion"
                >
                    {occasions.map((occasion) => (
                        <button
                            key={occasion.id}
                            type="button"
                            className={`bt-moment-filter ${activeOccasion === occasion.id ? "active" : ""
                                }`}
                            onClick={() => setActiveOccasion(occasion.id)}
                            aria-pressed={activeOccasion === occasion.id}
                        >
                            {occasion.label}
                        </button>
                    ))}
                </div>

                {/* READY TO GIVE */}
                <div className="bt-moment-subheading">
                    <div>
                        <h3>Ready-to-give pairs</h3>
                        <p>
                            A candle and an object, chosen to go together,
                            for less than buying them apart.
                        </p>
                    </div>

                    <Link
                        href="/shop?collection=gift-pairs"
                        className="bt-moment-view-all"
                    >
                        Make your own →
                    </Link>
                </div>

                {/* GIFT PAIRS */}
                <div className="bt-moment-pairs">
                    {filteredPairs.length > 0 ? (
                        filteredPairs.map((pair) => (
                            <article
                                className="bt-moment-pair"
                                key={pair.id}
                            >
                                <div className="bt-moment-pair-images ">
                                    <div className="bt-moment-pair-image bt-shine">
                                        <Image
                                            src={pair.image}
                                            alt={pair.name}
                                            fill
                                            sizes="64px"
                                        />
                                    </div>

                                    <div className="bt-moment-pair-image bt-shine">
                                        <Image
                                            src={pair.secondImage}
                                            alt={`${pair.name} companion`}
                                            fill
                                            sizes="64px"
                                        />
                                    </div>
                                </div>

                                <div className="bt-moment-pair-info">
                                    <h4>{pair.name}</h4>
                                    <p>{pair.description}</p>
                                    <strong>
                                        ₹{pair.price.toLocaleString("en-IN")}
                                    </strong>
                                </div>

                                <button
                                    type="button"
                                    className={`bt-moment-add-button ${addedPairs.includes(pair.id)
                                            ? "added"
                                            : ""
                                        }`}
                                    onClick={() => handleAddPair(pair.id)}
                                >
                                    {addedPairs.includes(pair.id)
                                        ? "Added"
                                        : "Add the pair"}
                                </button>
                            </article>
                        ))
                    ) : (
                        <p className="bt-moment-empty">
                            No gift pairs available for this occasion yet.
                        </p>
                    )}
                </div>

            </div>
        </section>
    );
}
