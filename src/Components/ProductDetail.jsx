import { useLoaderData } from "react-router-dom";

export default function ProductDetail() {
  const product = useLoaderData(); // loader’ın return ettiği veri

  return (
    <div className="container py-4">
      <div className="container py-4 mb-5">
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            marginTop: "-20px",
          }}
        >
          {product.title}
        </h2>
        <div
          style={{
            marginTop: "10px",
            backgroundColor: "#999fa4ff",
            padding: "3px",
            display: "inline-block",
            marginPadding: "1px",
          }}
        >
          <img
            src={`http://localhost:5000/images/${product.image}`}
            alt={product.title}
            style={{
              maxWidth: "290px",
              height: "auto",
            }}
          />
        </div>
        <p
          style={{
            fontSize: "16px",
            color: "#555",
            marginTop: "-150px",
            marginLeft: "400px",
            backgroundColor: "#f0f0f0ff",
          }}
        >
          {product.description}
        </p>
        <p
          className="fw-bold"
          style={{ marginLeft: "400px", backgroundColor: "#f0f0f0ff" }}
        >
          {product.price} ₺
        </p>
      </div>
    </div>
  );
}
