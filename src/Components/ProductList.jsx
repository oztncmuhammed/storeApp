// ProductList.jsx
import { useLoaderData } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const products = useLoaderData();

  if (!products || !Array.isArray(products) || products.length === 0) {
    return <p>Ürün bulunamadı.</p>;
  }

  return (
    <div className="row">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
