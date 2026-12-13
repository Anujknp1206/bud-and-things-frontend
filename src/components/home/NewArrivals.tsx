
import { getDemoProducts } from "@/data/demo-products";
import ProductCarousel, {
    type ProductFilter,
} from "./products/ProductCarousel";

const filters: ProductFilter[] = [
    { label: "All", value: "all" },
    { label: "Moulded Candles", value: "moulded-candles" },
    { label: "Tealight Candles", value: "tealight-candles" },
    { label: "Handcast Trays", value: "handcast-trays" },
];

export default async function NewArrivals() {
    const allProducts = await getDemoProducts();

    const products = allProducts.filter(
        (product) => product.isNewArrival
    );

    return (
        <section className="bt-product-section bt-new-arrivals">
            <div className="bt-product-section-container">

                <ProductCarousel
                    title="New arrivals"
                    eyebrow="✦ Just poured"
                    products={products}
                    filters={filters}
                    layout="horizontal"
                    defaultFilter="all"
                />

            </div>
        </section>
    );
}
