import { getDemoProducts } from "@/data/demo-products";
import MostLovedSection from "./MostLovedSection";

export default async function MostLovedLoader() {
    const products = await getDemoProducts();

    return <MostLovedSection products={products} />;
}