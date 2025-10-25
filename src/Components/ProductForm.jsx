import { Form } from "react-router-dom";

export default function ProductForm({ data }) {
  return (
    <div className="container py-4">
      <h2 className="mb-4">Yeni Ürün Ekleme Sayfası</h2>

      <Form method="post" className="card p-4 shadow-sm">
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Ürün Adı
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label">
            Fiyat
          </label>
          <input
            type="number"
            step="0.01"
            id="price"
            name="price"
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="image" className="form-label">
            Resim (URL)
          </label>
          <input
            type="text"
            id="image"
            name="image"
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Açıklama
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            className="form-control"
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Ürün Ekle
        </button>
      </Form>
    </div>
  );
}
