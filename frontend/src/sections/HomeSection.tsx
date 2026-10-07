import gettingMarriedPhoto from "../assets/images/gettingMarriedPhoto.png";
import Button from "../components/Button";

type HomeSectionProps = {
  guestName: string;
};

const HomePage = ({ guestName }: HomeSectionProps) => {
  const handleSectionNavigate = (sectionId: any) => {
    const section = document.getElementById(sectionId);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <section className="flex flex-col items-center justify-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      <p className="font-body text-sm">HELLO {guestName}!!!!!</p>

      <p className="mt-3 mb-10 max-w-xs text-center font-body text-sm">
        We'd love to invite you to come celebrate with us on a MOMENTOUS day
      </p>

      <h1 className="font-heading text-2xl">Carina & Jia Yue</h1>

      <img src={gettingMarriedPhoto} alt="" className="mb-2 w-52" />

      <p className="font-heading text-lg">3 April 2027</p>

      <p className="mt-2 font-body text-sm">Save the date!</p>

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
