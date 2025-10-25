import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-light text-dark pt-5 pb-3 mt-5 shadow-sm">
      <div className="container">
        <div className="row">
          {/* Brand */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-primary">
              Store<span className="text-dark">App</span>
            </h5>
            <p className="text-muted">
              Kaliteli kıyafet ve ayakkabıları uygun fiyatlarla sunuyoruz. Moda
              sizinle başlar!
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Hızlı Linkler</h6>
            <ul className="list-unstyled">
              <li>
                <Link className="text-dark text-decoration-none" to="/">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link className="text-dark text-decoration-none" to="/clothes">
                  Kıyafetler
                </Link>
              </li>
              <li>
                <Link className="text-dark text-decoration-none" to="/shoes">
                  Ayakkabılar
                </Link>
              </li>
              <li>
                <Link className="text-dark text-decoration-none" to="/about">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link
                  className="text-dark text-decoration-none"
                  to="/addproduct"
                >
                  Yeni Ürün EKle
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Bizi Takip Edin</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-dark fs-5">
                <FaFacebook />
              </a>
              <a href="#" className="text-dark fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-dark fs-5">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

        <hr />
        <p className="text-center text-muted mb-0">
          © {new Date().getFullYear()} StoreApp. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
