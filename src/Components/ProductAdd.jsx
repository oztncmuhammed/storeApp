import { Form } from "react-router-dom";
import ProductForm from "../Components/ProductForm";
import { redirect } from "react-router-dom";

export default function ProductAdd() {
  return <ProductForm />;
}

export async function productAction({ request, params }) {
  const data = await request.formData();

  // Basit bir id üretimi (timestamp + random)
  const productsRes = await fetch("http://localhost:5000/products");
  const products = await productsRes.json();

  // En büyük id'yi bul (sayısal olarak)
  let maxId = products.reduce((max, p) => {
    const idNum = Number(p.id);
    return idNum > max ? idNum : max;
  }, 6);

  const newId = maxId + 1;

  const eventData = {
    id: newId.toString(),
    title: data.get("name"),
    price: data.get("price"),
    image: data.get("image"),
    description: data.get("description"),
  };

  const response = await fetch("http://localhost:5000/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(eventData),
  });

  if (response.status === 403) {
    console.log("hata");
    return response;
  }

  if (!response.ok) {
    throw new Error("Ürün eklenirken bir hata oluştu.");
  }
  return redirect("/products");
}
