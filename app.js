import React from "https://cdn.skypack.dev/react";
import { createRoot } from "https://cdn.skypack.dev/react-dom/client";

function App() {
  return (
    <div>
      <header>
        <div className="logo">
          ZZ_CBD
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#059669" width="28" height="28">
            <path d="M12 2C10 8 4 9 4 15c0 3.31 2.69 6 6 6 1.66 0 3.14-.67 4.24-1.76A6.004 6.004 0 0020 15c0-6-6-7-8-13z" />
          </svg>
        </div>
        <nav>
          <a href="#novedades">Novedades</a> |
          <a href="#tienda">Tienda</a> |
          <a href="#info">Sobre Nosotros</a>
        </nav>
      </header>

      <main style={{ padding: "2rem", textAlign: "center" }}>
        <h1>Bienvenido a ZZ_CBD</h1>
        <p>Tu tienda de confianza en productos naturales de CBD.</p>
      </main>

      <footer>© 2025 ZZ_CBD. Todos los derechos reservados.</footer>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
