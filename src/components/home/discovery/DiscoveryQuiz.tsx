
"use client";

import { useState } from "react";
import {
    discoveryQuestions,
    type DiscoveryOption,
} from "./discoveryQuestions";

import "./DiscoveryQuiz.css";

function OptionIcon({ type }: { type: string }) {
    const icons: Record<string, string> = {
        calm: "≋",
        warm: "☼",
        fresh: "⚯",
        creative: "✧",
        thoughtful: "♧",
        birthday: "✦",
        anniversary: "♡",
        festival: "✺",
        home: "⌂",
        myself: "◉",
        partner: "♡",
        family: "♧",
        friends: "✧",
        minimal: "◇",
        floral: "❀",
        elegant: "✧",
        playful: "✿",
        budget: "₹",
    };

    return (
        <span className="bt-discovery-option-icon" aria-hidden="true">
            {icons[type] || "✧"}
        </span>
    );
}

export default function DiscoveryQuiz() {
    const question = discoveryQuestions[0];

    const [selectedOption, setSelectedOption] = useState<string | null>(
        null
    );

    const handleSelect = (option: DiscoveryOption) => {
        setSelectedOption(option.id);
    };

    return (
        <section className="bt-discovery-section">
            <div className="bt-discovery-background-decoration" aria-hidden="true">
                <span className="bt-discovery-star star-one">✦</span>
                <span className="bt-discovery-star star-two">✧</span>
                <span className="bt-discovery-star star-three">·</span>
                <span className="bt-discovery-star star-four">✦</span>
                <span className="bt-discovery-star star-five">·</span>
                <span className="bt-discovery-star star-six">✧</span>
            </div>

            <div className="bt-discovery-inner">
                {/* LEFT: QUESTION */}
                <div className="bt-discovery-heading">
                    <div className="bt-discovery-eyebrow">
                        <span className="bt-discovery-eyebrow-icon">◆</span>

                        <span>{question.eyebrow}</span>

                        <span className="bt-discovery-step">
                            · 1 OF 5
                        </span>
                    </div>

                    <h2>{question.title}</h2>
                </div>

                {/* RIGHT: OPTIONS */}
                <div
                    className="bt-discovery-options"
                    role="group"
                    aria-label="Choose how you want your space to feel"
                >
                    {question.options.map((option) => (
                        <button
                            key={option.id}
                            type="button"
                            className={`bt-discovery-option ${
                                selectedOption === option.id
                                    ? "selected"
                                    : ""
                            }`}
                            onClick={() => handleSelect(option)}
                            aria-pressed={selectedOption === option.id}
                        >
                            <OptionIcon type={option.icon} />

                            <span>{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
