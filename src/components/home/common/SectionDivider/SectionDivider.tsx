
import "./SectionDivider.css";

type SectionDividerProps = {
    className?: string;
};

export default function SectionDivider({
    className = "",
}: SectionDividerProps) {
    return (
        <div
            className={`bt-section-divider ${className}`}
            role="separator"
            aria-hidden="true"
        >
            <span className="bt-section-divider-line" />
        </div>
    );
}
