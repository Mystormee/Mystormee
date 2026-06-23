"use client";

import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const user = auth.currentUser;

      if (!user) {
        router.push("/login");
        return;
      }

      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        router.push("/login");
        return;
      }

      const data = snap.data();

      // 🔴 حماية من undefined
      if (!data || !data.trialStart) {
        router.push("/login");
        return;
      }

      const subscriptionActive = data?.subscriptionActive === true;

      const now = new Date();
      if (!data || !data.trialStart) {
  router.push("/login");
  return;
}
    const start = new Date(data?.trialStart ?? new Date());

      const diffHours =
        (now.getTime() - start.getTime()) / (1000 * 60 * 60);

      // ❌ إذا انتهى الوقت وما عندوش اشتراك
      if (diffHours > 24 && !subscriptionActive) {
        router.push("/payment");
        return;
      }

      setLoading(false);
    };

    checkUser();
  }, [router]);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}