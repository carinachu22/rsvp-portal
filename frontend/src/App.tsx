import { useEffect, useState } from "react";
import { ACCESS_STORAGE_KEY, type Invitation } from "./access";

import AccessSection from "./sections/AccessSection";
import WeddingPage from "./pages/WeddingPage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const App = () => {
  const [guestAccess, setGuestAccess] = useState<Invitation | null>(null);
  const [loading, setLoading] = useState(true);

  const handleChangeCode = () => {
    localStorage.removeItem(ACCESS_STORAGE_KEY);
    setGuestAccess(null);
  };

  useEffect(() => {
    const savedCode = localStorage.getItem(ACCESS_STORAGE_KEY);

    if (!savedCode) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/invitations/${savedCode}`);

        if (!res.ok) {
          throw new Error("Invalid or expired code");
        }

        const data = await res.json();

        setGuestAccess({
          code: savedCode,
          hasDinnerAccess: data.hasDinnerAccess,
          lunchPlusOnesAllowed: data.lunchPlusOnesAllowed,
          invitedGuests: data.invitedGuests,
        });
      } catch {
        localStorage.removeItem(ACCESS_STORAGE_KEY);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center bg-primary px-6 text-secondary">
        <p className="animate-pulse font-heading text-2xl">C & J</p>
        <p className="mt-3 font-body text-xs text-secondary/60">
          Loading your invitation...
        </p>
      </main>
    );
  }

  if (!guestAccess) {
    return <AccessSection onAccessGranted={setGuestAccess} />;
  }

  return (
    <WeddingPage invitation={guestAccess} onChangeCode={handleChangeCode} />
  );
};

export default App;
