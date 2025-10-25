import { Outlet, useNavigation } from "react-router-dom";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

export default function MainLayout({}) {
  const navigation = useNavigation();

  return (
    <div className="container mx-auto p-4">
      <header>
        <Navbar />
      </header>
      <main className="container my-4">
        {navigation.state == "loading" && (
          <span>
            <i className="fa-solid fa-spinner"></i> Loading...
          </span>
        )}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
