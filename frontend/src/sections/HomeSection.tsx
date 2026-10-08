import gettingMarriedPhoto from "../assets/images/gettingMarriedPhoto.png";
import Button from "../components/Button";
import type { InvitedGuest } from "../access";


type HomeSectionProps = {
  guests: InvitedGuest[]
};

const HomePage = ({ guests }: HomeSectionProps) => {
  const handleSectionNavigate = (sectionId: any) => {
    const section = document.getElementById(sectionId);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

function formatGuestNames(guests: InvitedGuest[]): string {
  if (guests.length === 1) {
    return guests[0].name;
  }
  return guests.map((guest) => guest.name).join(" & ");
}

const guestNames = formatGuestNames(guests)
  return (
    <section className="flex flex-col items-center justify-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      <p className="font-body text-center text-secondary">HELLO {guestNames}!!</p>

      <p className="mt-3 mb-10 max-w-xs text-center font-body text-secondary">
        We'd love to invite you to come celebrate with us on a momentous day!!!
      </p>

      <h1 className="font-heading text-3xl">Carina & Jia Yue</h1>

      <img src={gettingMarriedPhoto} alt="" className="mb-8 w-72" />

      <p className="font-heading text-3xl">3 April 2027</p>

      <p className="mt-2 font-body text-secondary">Save the date!</p>

      <div className="mt-8 flex gap-2">
        <Button
          variant="primary"
          onClick={() => {
            handleSectionNavigate("mass");
          }}
        >
          Details
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            handleSectionNavigate("rsvp");
          }}
        >
          RSVP
        </Button>

        
      </div>
    </section>
  );
};

export default HomePage;
