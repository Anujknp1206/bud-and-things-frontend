
export type DiscoveryOption = {
    id: string;
    label: string;
    icon: string;
};

export type DiscoveryQuestion = {
    id: number;
    eyebrow: string;
    title: string;
    options: DiscoveryOption[];
};

export const discoveryQuestions: DiscoveryQuestion[] = [
    {
        id: 1,
        eyebrow: "FIND YOUR FEELING",
        title: "What would you like your space, or your moment, to feel like?",
        options: [
            {
                id: "calm",
                label: "Calm and grounded",
                icon: "calm",
            },
            {
                id: "warm",
                label: "Warm and cosy",
                icon: "warm",
            },
            {
                id: "fresh",
                label: "Fresh and uplifting",
                icon: "fresh",
            },
            {
                id: "creative",
                label: "Creative and expressive",
                icon: "creative",
            },
            {
                id: "thoughtful",
                label: "Thoughtful and gift-ready",
                icon: "thoughtful",
            },
        ],
    },
    {
        id: 2,
        eyebrow: "THE OCCASION",
        title: "What are you celebrating or shopping for?",
        options: [
            { id: "birthday", label: "Birthday", icon: "birthday" },
            { id: "anniversary", label: "Anniversary", icon: "anniversary" },
            { id: "festival", label: "Festivals", icon: "festival" },
            { id: "housewarming", label: "Housewarming", icon: "home" },
            { id: "just-because", label: "Just because", icon: "thoughtful" },
        ],
    },
    {
        id: 3,
        eyebrow: "MADE FOR SOMEONE",
        title: "Who are you choosing something special for?",
        options: [
            { id: "myself", label: "Myself", icon: "myself" },
            { id: "partner", label: "Partner", icon: "partner" },
            { id: "family", label: "Family", icon: "family" },
            { id: "friends", label: "Friends", icon: "friends" },
            { id: "colleagues", label: "Colleagues", icon: "thoughtful" },
        ],
    },
    {
        id: 4,
        eyebrow: "YOUR PERSONAL STYLE",
        title: "Which style feels most like you?",
        options: [
            { id: "minimal", label: "Minimal and simple", icon: "minimal" },
            { id: "floral", label: "Floral and delicate", icon: "floral" },
            { id: "elegant", label: "Elegant and timeless", icon: "elegant" },
            { id: "playful", label: "Playful and colourful", icon: "playful" },
            { id: "artistic", label: "Artistic and unique", icon: "creative" },
        ],
    },
    {
        id: 5,
        eyebrow: "YOUR BUDGET",
        title: "How much would you like to spend?",
        options: [
            { id: "under-500", label: "Under ₹500", icon: "budget" },
            { id: "500-1000", label: "₹500 – ₹1,000", icon: "budget" },
            { id: "1000-2000", label: "₹1,000 – ₹2,000", icon: "budget" },
            { id: "above-2000", label: "₹2,000+", icon: "budget" },
        ],
    },
];
