
import { getDemoProducts } from "@/data/demo-products";
import ProductCarousel, {
    type ProductFilter,
} from "./products/ProductCarousel";

const filters: ProductFilter[] = [
    { label: "Best sellers", value: "best-sellers" },
    { label: "Glass Candles", value: "glass-candles" },
    { label: "Moulded Candles", value: "moulded-candles" },
    { label: "Tealight Candles", value: "tealight-candles" },
    { label: "Urli Candles", value: "urli-candles" },
    { label: "Handcast Trays", value: "handcast-trays" },
];

export default async function BestSellers() {
    const allProducts = await getDemoProducts();

    const products = allProducts.filter(
        (product) => product.isBestSeller
    );

    return (
        <section className="bt-product-section bt-best-sellers">
            <div className="bt-product-section-container">

                <ProductCarousel
                    title="Best sellers"
                    products={products}
                    filters={filters}
                    defaultFilter="best-sellers"
                    viewAllHref="/shop?sort=best-sellers"
                    viewAllLabel={`See all ${products.length}`}
                    layout="stacked"
                />
            </div>
        </section>
    );
}
