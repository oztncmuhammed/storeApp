import NotFoundPage from "../error/NotFoundPage";

export async function productsLoader({ params }) {
  const productId = params.productId;
  try {
    let url = "http://localhost:5000/products";
    if (productId) {
      url += `/${productId}`;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error("Ürünler yüklenemedi");
    const data = await res.json();
    return data;
  } catch (error) {}
}
