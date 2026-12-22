import Products from "../components/Products";
import { products } from "../data/products";

export default function Deals() {
  const list = [...products].sort((a, b) => b.discount - a.discount).slice(0, 10);

  return <Products list={list} title="Today's Deals" sub="BIGGEST OFFERS" />;
}