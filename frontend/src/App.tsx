import { useEffect, useState } from "react";
import { ACCESS_STORAGE_KEY, type Invitation } from "./access";

import AccessSection from "./sections/AccessSection";
import WeddingPage from "./pages/WeddingPage";

const App = () => {
  const [guestAccess, setGuestAccess] = useState<Invitation | null>(null);

  const handleChangeCode = () => {
    localStorage.removeItem(ACCESS_STORAGE_KEY);
    setGuestAccess(null);
  };

  useEffect(() => {
    const savedAccess = localStorage.getItem(ACCESS_STORAGE_KEY);

    if (!savedAccess) {
      return;
    }

    try {
      const access = JSON.parse(savedAccess) as Invitation;
      setGuestAccess(access);
    } catch {
      localStorage.removeItem(ACCESS_STORAGE_KEY);
    }
  }, []);

  if (!guestAccess) {
    return <AccessSection onAccessGranted={setGuestAccess} />;
  }

  return <WeddingPage invitation={guestAccess} />;
};

export default App;