import Products from "../components/Products";
import { products } from "../data/products";

export default function NewArrivals() {
  const list = products.filter((p) => p.isNew);

  return <Products list={list} title="New Arrivals" sub="JUST IN" />;
}