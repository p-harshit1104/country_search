
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";

function App() {
  return (
    <div>
      
      <Home />
      <footer className="footer mt-auto py-3">
        <div className="container text-center">
          <span className="text-muted">© 2025 Country Explorer</span>
          <ul className="nav justify-content-center mt-3">
            <li className="nav-item"><a className="nav-link" href="#"><i className="bi bi-twitter"></i></a></li>
            <li className="nav-item"><a className="nav-link" href="#"><i className="bi bi-instagram"></i></a></li>
            <li className="nav-item"><a className="nav-link" href="#"><i className="bi bi-facebook"></i></a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
