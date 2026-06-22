"use client";

import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      const user = auth.currentUser;

      if (!user) return router.push("/login");

      const snap = await getDoc(doc(db, "users", user.uid));

      const data = snap.data();

      const now = new Date();
      const start = new Date(data.trialStart);

      const diff = (now.getTime() - start.getTime()) / (1000 * 60 * 60);

      if (diff > 24 && !data.subscriptionActive) {
        router.push("/subscribe");
      }

      setLoading(false);
    };

    check();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard Vendeur</h1>

      <button onClick={() => router.push("/seller")}>
        Ajouter Produit
      </button>
    </div>
  );
}