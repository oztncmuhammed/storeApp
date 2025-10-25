import { Link } from "react-router-dom";
import { SlBasket } from "react-icons/sl";
import { IoSearchSharp } from "react-icons/io5";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4 text-primary" to="/products">
          Store<span className="text-dark">App</span>
        </Link>
        {/* Toggler/Hamburger menü */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Ana Sayfa
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/clothes">
                Kıyafetler
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/shoes">
                Ayakkabılar
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                Hakkımızda
              </Link>
            </li>
          </ul>

          {/* Actions */}
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-primary">
              <IoSearchSharp />
            </button>
            <button className="btn btn-outline-primary position-relative">
              <SlBasket />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"></span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
