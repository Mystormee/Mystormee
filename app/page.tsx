"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div style={{ fontFamily: "Arial", background: "#fff", color: "#111" }}>
      
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
          borderBottom: "1px solid #eee",
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>My Stormee</h2>

        <nav style={{ display: "flex", gap: "25px" }}>
          <a href="#" style={{ textDecoration: "none", color: "#111" }}>
            Accueil
          </a>
          <a href="#" style={{ textDecoration: "none", color: "#111" }}>
            Boutique
          </a>
          <a href="#" style={{ textDecoration: "none", color: "#111" }}>
            Vendre
          </a>
          <a href="#" style={{ textDecoration: "none", color: "#111" }}>
            Contact
          </a>
        </nav>

        <button
          onClick={() => router.push("/login")}
          style={{
            background: "#A8D5A2",
            border: "none",
            padding: "10px 18px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Se connecter
        </button>
      </header>

      {/* HERO */}
      <section
        style={{
          background: "#A8D5A2",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "52px", marginBottom: "20px" }}>
          Build your fashion store with My Stormee
        </h1>

        <p
          style={{
            fontSize: "18px",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          Une plateforme pour vendre vêtements, maquillage et accessoires
          en Algérie.
        </p>

        <button
          onClick={() => router.push("/register")}
          style={{
            marginTop: "30px",
            background: "#111",
            color: "#fff",
            padding: "15px 30px",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
          }}
        >
          🚀 Start Selling
        </button>
      </section>

      {/* FEATURES */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          padding: "60px 40px",
          textAlign: "center",
        }}
      >
        <div>
          <h3>🚀 Easy Setup</h3>
          <p>Create your store in minutes</p>
        </div>

        <div>
          <h3>💰 Sell Anywhere</h3>
          <p>Reach customers across Algeria</p>
        </div>

        <div>
          <h3>📦 Manage Orders</h3>
          <p>Simple dashboard for sellers</p>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "#111",
          color: "#fff",
          textAlign: "center",
          padding: "70px 20px",
        }}
      >
        <h2>Start your business today</h2>

        <p>Join My Stormee and build your online store</p>

        <button
          onClick={() => router.push("/register")}
          style={{
            marginTop: "20px",
            background: "#A8D5A2",
            color: "#111",
            border: "none",
            padding: "15px 25px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🛍️ Create Store
        </button>
      </section>

      {/* PRICING */}
      <section
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2>Plans & Pricing</h2>
        <div
          style={{
            maxWidth: "400px",
            margin: "30px auto",
            border: "1px solid #ddd",
            borderRadius: "20px",
            padding: "30px",
          }}
        >
          <h3>🆓 Essai Gratuit</h3>
          <p>24 heures gratuites</p>

          <hr style={{ margin: "20px 0" }} />

          <h3>💎 Premium</h3>
          <h1>800 DA / mois</h1>

          <p>Produits illimités</p>
          <p>Tableau de bord vendeur</p>
          <p>Gestion des commandes</p>

          <button
            onClick={() => router.push("/register")}
            style={{
              marginTop: "20px",
              background: "#111",
              color: "#fff",
              border: "none",
              padding: "15px 25px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Commencer Maintenant
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          borderTop: "1px solid #eee",
        }}
      >
        © 2026 My Stormee - Marketplace Platform
      </footer>
    </div>
  );
}