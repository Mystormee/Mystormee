"use client";

import { auth, db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Subscribe() {
  const router = useRouter();

  const activate = async () => {
    const user = auth.currentUser;

    await updateDoc(doc(db, "users", user!.uid), {
      subscriptionActive: true,
      plan: "premium",
    });

    router.push("/dashboard");
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Abonnement 800 DA / mois</h1>

      <button onClick={activate}>S'abonner</button>
    </div>
  );
}