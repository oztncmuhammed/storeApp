import { redirect, useNavigate, useSubmit } from "react-router-dom";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const submit = useSubmit();
  const navigate = useNavigate();

  const handleDelete = (e) => {
    submit(
      { id: product.id },
      { method: "delete", action: `/products/${product.id}` }
    );
  };

  const handleClick = (e) => {
    if (e.target.tagName.toLowerCase() === "button") {
      return; // Butona tıklanıyorsa navigasyonu engelle
    }
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div
        className="card h-100 shadow-sm rounded-3"
        style={{ cursor: "pointer" }}
        onClick={handleClick}
      >
        <img
          src={
            product.image &&
            (product.image.startsWith("http://") ||
              product.image.startsWith("https://"))
              ? product.image
              : `http://localhost:5000/images/${product.image}`
          }
          className="card-img-top"
          alt={product.title}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text text-muted">
            {product.description.slice(0, 100)}...
          </p>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <span className="fw-bold text-primary">{product.price} ₺</span>
            <button className="btn btn-sm btn-outline-primary">
              Sepete Ekle
            </button>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={handleDelete}
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function productDeleteAction({ request, params }) {
  const data = await request.formData();
  const id = data.get("id");

  // Burada ürün silme işlemini gerçekleştirin
  // Örneğin, bir API isteği yapabilirsiniz
  await fetch(`http://localhost:5000/products/${id}`, {
    method: "DELETE",
  });

  return redirect("/products");
}
