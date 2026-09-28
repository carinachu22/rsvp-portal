import { useEffect } from "react";
import type { Invitation } from "../access";
import Navbar from "../components/Navbar";
import useActiveSection from "../hooks/useActiveSection";
import DinnerSection from "../sections/DinnerSection";
import FAQSection from "../sections/FAQSection";
import HomeSection from "../sections/HomeSection";
import MassSection from "../sections/MassSection";
import RSVPSection from "../sections/RSVPSection";
import BooksSection from "../sections/BooksSection";
import PhotostripSection from "../sections/PhotostripSection";
import { useNavigate } from "react-router-dom";
import { SECTIONS } from "../routes";

const WeddingPage = ({
  invitation,
  onChangeCode,
}: {
  invitation: Invitation;
  onChangeCode: () => void;
}) => {

const showDinner = invitation.hasDinnerAccess;
const guestName = invitation.invitedGuests[0]?.name ?? "there";

  const sectionIds = [
    "home",
    "mass",
    ...(showDinner ? ["dinner"] : []),
    "rsvp",
    "faq",
  ];


  const navigate = useNavigate();
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
      const section = SECTIONS.find(
        (section) => section.id === activeSection,
      );

      if (section) {
        navigate(section.path, {
          replace: true,
        });
      }
    }, [activeSection, navigate]);



  return (
    <>
       <Navbar
          activeSection={activeSection}
          showDinner={showDinner}
          guestName={guestName}
          onChangeCode={onChangeCode}
        />
      <div>
        <section id="home" className="scroll-mt-14 md:scroll-mt-16">
          <HomeSection guestName={guestName} />
        </section>

         <section id="books" className="scroll-mt-14 md:scroll-mt-16">
          <PhotostripSection />
        </section>

        <section id="books" className="scroll-mt-14 md:scroll-mt-16">
          <BooksSection />
        </section>

        <section id="mass" className="scroll-mt-14 md:scroll-mt-16">
          <MassSection />
        </section>

        {showDinner && (
          <section id="dinner" className="scroll-mt-14 md:scroll-mt-16">
            <DinnerSection />
          </section>
        )}

        <section id="rsvp" className="scroll-mt-14 md:scroll-mt-16">
          <RSVPSection invitation={invitation} guestName={guestName} />
        </section>

        <section id="faq" className="scroll-mt-14 md:scroll-mt-16">
          <FAQSection invitation={invitation} />
        </section>
      </div>
    </>
  );
};

export default WeddingPage