import { useEffect, useState } from "react";
import {
  ACCESS_SECRETS,
  ACCESS_STORAGE_KEY,
  INVITATIONS,
  type GuestAccess,
} from "./access";

import AccessSection from "./sections/AccessSection";
import WeddingPage from "./pages/WeddingPage";
// import { SECTIONS } from "./routes";
// import useActiveSection from "./hooks/useActiveSection";
// import { useNavigate } from "react-router-dom";

const App = () => {
  const [guestAccess, setGuestAccess] =
    useState<GuestAccess | null>(null);

  const handleChangeCode = () => {
  localStorage.removeItem(ACCESS_STORAGE_KEY);
  setGuestAccess(null);
};

// const navigate = useNavigate();
// const activeSection = useActiveSection(SECTIONS.map((section)=>section.id),)

// useEffect(() => {
//     const section = SECTIONS.find(
//       (section) => section.id === activeSection,
//     );

//     if (section) {
//       navigate(section.path, {
//         replace: true,
//       });
//     }
//   }, [activeSection, navigate]);


useEffect(() => {
    const savedAccess = localStorage.getItem(
      ACCESS_STORAGE_KEY,
    );

    if (!savedAccess) {
      return;
    }

    try {
      const access = JSON.parse(savedAccess) as GuestAccess;

      setGuestAccess(access);
    } catch {
      localStorage.removeItem(ACCESS_STORAGE_KEY);
    }
  }, []);
 

  // Guest hasn't entered a valid code yet
  if (!guestAccess) {
    return (
      <AccessSection
        onAccessGranted={setGuestAccess}
      />
    );
  }

   const invitation = INVITATIONS.find(
  (invitation) => invitation.code === guestAccess.code,
);

if (!invitation) {
    return <AccessSection onAccessGranted={setGuestAccess} />;
  }


  // Guest has entered a valid code
  return  <WeddingPage invitation={invitation} />
  
};

export default App;