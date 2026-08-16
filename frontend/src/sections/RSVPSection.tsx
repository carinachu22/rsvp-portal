import { useState } from "react";
import type { Invitation } from "../access";
import type { RSVP, RSVPGuest } from "../types/rsvp";
import rsvpPhoto from "../assets/images/rsvpPhoto.png";
import Button from "../components/Button";

type RSVPSectionProps = {
  invitation: Invitation;
};

const RSVPSection = ({ invitation }: RSVPSectionProps) => {
  const [massAttending, setMassAttending] =
    useState<boolean | null>(null);

  const [lunchAttending, setLunchAttending] =
    useState<boolean | null>(null);

  const [dinnerAttending, setDinnerAttending] =
    useState<boolean | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const [lunchGuests, setLunchGuests] = useState<RSVPGuest[]>(
    invitation.guests.map((guest) => ({
      name: guest.name,
      dietaryPreference: "",
    })),
  );

  const [dinnerGuests, setDinnerGuests] = useState<RSVPGuest[]>(
    invitation.guests
      .filter((guest) => guest.dinner)
      .map((guest) => ({
        name: guest.name,
        dietaryPreference: "",
      })),
  );

  const dinnerAvailable = invitation.guests.some(
    (guest) => guest.dinner,
  );

  const addLunchPlusOne = () => {
    if (
      lunchGuests.length >=
      invitation.guests.length + invitation.lunchPlusOnes
    ) {
      return;
    }

    setLunchGuests((current) => [
      ...current,
      {
        name: "",
        dietaryPreference: "",
      },
    ]);
  };

  const removeLunchPlusOne = (index: number) => {
    if (index < invitation.guests.length) {
      return;
    }

    setLunchGuests((current) =>
      current.filter(
        (_, guestIndex) => guestIndex !== index,
      ),
    );
  };

  const updateLunchGuest = (
    index: number,
    field: keyof RSVPGuest,
    value: string,
  ) => {
    setLunchGuests((current) =>
      current.map((guest, guestIndex) =>
        guestIndex === index
          ? {
              ...guest,
              [field]: value,
            }
          : guest,
      ),
    );
  };

  const updateDinnerGuest = (
    index: number,
    field: keyof RSVPGuest,
    value: string,
  ) => {
    setDinnerGuests((current) =>
      current.map((guest, guestIndex) =>
        guestIndex === index
          ? {
              ...guest,
              [field]: value,
            }
          : guest,
      ),
    );
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const rsvp: RSVP = {
      mass: {
        attending: massAttending === true,
      },

      lunch: {
        attending: lunchAttending === true,
        guests: lunchGuests,
      },

      dinner: {
        attending: dinnerAttending === true,
        guests: dinnerGuests,
      },
    };

    console.log({
      name,
      email,
      contactNumber,
      rsvp,
    });
  };

  return (
    <section className="flex min-h-screen flex-col items-center bg-primary px-4 py-8 text-secondary sm:px-8 sm:py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-secondary px-5 py-6 sm:px-7 sm:py-8"
      >
        {/* ================= HEADER ================= */}

        <div className="flex flex-col items-center">
          <img
            src={rsvpPhoto}
            alt=""
            className="w-24 sm:w-28"
          />

          <h1 className="mt-2 font-heading text-3xl text-secondary">
            RSVP!!!
          </h1>

          <p className="mt-2 text-center font-body text-xs text-secondary">
            Kindly respond by 12 Dec 2026
          </p>
        </div>

        {/* ================= YOUR DETAILS ================= */}

        <div className="mt-7">
          <h2 className="text-center font-heading text-2xl text-secondary">
            your details
          </h2>

          {/* Name */}
          <input
            type="text"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            placeholder="Name*"
            className="mt-2 h-7 w-full border-b border-secondary/30 bg-transparent px-1 text-center font-body text-xs text-secondary outline-none placeholder:text-secondary/70 focus:border-secondary"
            required
          />

          {/* Email */}
          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            placeholder="Email Address*"
            className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 text-center font-body text-xs text-secondary outline-none placeholder:text-secondary/70 focus:border-secondary"
            required
          />

          {/* Contact */}
          <input
            type="tel"
            value={contactNumber}
            onChange={(event) =>
              setContactNumber(event.target.value)
            }
            placeholder="Contact Number*"
            className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 text-center font-body text-xs text-secondary outline-none placeholder:text-secondary/70 focus:border-secondary"
            required
          />
        </div>

        {/* ================= MASS ================= */}

        <div className="mt-7 text-center">
          <h2 className="font-heading text-2xl text-secondary">
            mass
          </h2>

          <p className="mt-2 font-body text-secondary">
            Are you joining us for the mass?
          </p>

          <div className="mt-2 flex gap-1">
             <Button
                type="button"
                variant={
                  massAttending === true ? "secondary" : "primary"
                }
                onClick={() => setMassAttending(true)}
                className="h-10 flex-1 text-xs"
              >
                {massAttending === true && "✓ "}
                Yes
              </Button>

              <Button
                type="button"
                variant={
                  massAttending === false ? "secondary" : "primary"
                }
                onClick={() => setMassAttending(false)}
                className="h-10 flex-1 text-xs"
              >
                {massAttending === false && "✓ "}
                No
              </Button>
          </div>
        </div>

        {/* ================= LUNCH ================= */}

        <div className="mt-7 text-center">
          <h2 className="font-heading text-2xl text-secondary">
            lunch
          </h2>

          <p className="mt-2 font-body text-secondary">
            joining for lunch?
          </p>

          <div className="mt-2 flex gap-1">
            <Button
              type="button"
              variant={
                lunchAttending === true ? "secondary" : "primary"
              }
              onClick={() => setLunchAttending(true)}
              className="h-10 flex-1 text-xs"
            >
              {lunchAttending === true && "✓ "}
              Yes
            </Button>

            <Button
              type="button"
              variant={
                lunchAttending === false ? "secondary" : "primary"
              }
              onClick={() => setLunchAttending(false)}
              className="h-10 flex-1 text-xs"
            >
              {lunchAttending === false && "✓ "}
              No
            </Button>
          </div>

          {/* Lunch guests */}
          {lunchAttending && (
            <div className="mt-4 text-left">
              <p className="font-body text-xs text-secondary">
                Who will be joining us?
              </p>

              <div className="mt-2 space-y-3">
                {lunchGuests.map((guest, index) => {
                  const isPlusOne =
                    index >= invitation.guests.length;

                  return (
                    <div key={index}>
                      <div className="flex items-center justify-between">
                        <p className="font-body text-xs text-secondary">
                          {isPlusOne
                            ? "+1 guest"
                            : guest.name}
                        </p>

                        {isPlusOne && (
                          <Button
                            type="button"
                            onClick={() => removeLunchPlusOne(index)}
                            className="font-body text-[10px] underline"
                          >
                            Remove
                          </Button>
                        )}
                      </div>

                      {isPlusOne && (
                        <input
                          type="text"
                          value={guest.name}
                          onChange={(event) =>
                            updateLunchGuest(
                              index,
                              "name",
                              event.target.value,
                            )
                          }
                          placeholder="Name"
                          className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 font-body text-xs text-secondary outline-none placeholder:text-secondary/60"
                        />
                      )}

                      <input
                        type="text"
                        value={guest.dietaryPreference}
                        onChange={(event) =>
                          updateLunchGuest(
                            index,
                            "dietaryPreference",
                            event.target.value,
                          )
                        }
                        placeholder="Dietary preference"
                        className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 font-body text-xs text-secondary outline-none placeholder:text-secondary/60"
                      />
                    </div>
                  );
                })}
              </div>

              {lunchGuests.length <
                invitation.guests.length +
                  invitation.lunchPlusOnes && (
                <Button
                  type="button"
                  onClick={addLunchPlusOne}
                  className="mt-2 font-body text-xs underline"
                >
                  + Add guest
                </Button>
              )}
            </div>
          )}
        </div>

        {/* ================= DINNER ================= */}

        {dinnerAvailable && (
          <div className="mt-7 text-center">
            <h2 className="font-heading text-2xl text-secondary">
              dinner
            </h2>

            <p className="mt-2 font-body text-secondary">
              wine and dine?
            </p>

            <div className="mt-2 flex gap-1">
              <Button
                type="button"
                variant={
                  dinnerAttending === true ? "secondary" : "primary"
                }
                onClick={() => setDinnerAttending(true)}
                className="h-10 flex-1 text-xs"
              >
                {dinnerAttending === true && "✓ "}
                Count me in
              </Button>

              <Button
                type="button"
                variant={
                  dinnerAttending === false ? "secondary" : "primary"
                }
                onClick={() => setDinnerAttending(false)}
                className="h-10 flex-1 text-xs"
              >
                {dinnerAttending === false && "✓ "}
                Nahhh
              </Button>
            </div>

            {/* Dinner guests */}
            {dinnerAttending && (
              <div className="mt-4 text-left">
                <p className="font-body text-xs text-secondary">
                  Who will be joining us?
                </p>

                <div className="mt-2 space-y-3">
                  {dinnerGuests.map((guest, index) => (
                    <div key={index}>
                      <p className="font-body text-xs text-secondary">
                        {guest.name}
                      </p>

                      <input
                        type="text"
                        value={guest.dietaryPreference}
                        onChange={(event) =>
                          updateDinnerGuest(
                            index,
                            "dietaryPreference",
                            event.target.value,
                          )
                        }
                        placeholder="Dietary preference"
                        className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 font-body text-xs text-secondary outline-none placeholder:text-secondary/60"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= SUBMIT ================= */}

        <div className="mt-7">
          <Button
            type="submit"
            variant="primary"
            className="h-10 w-full font-body text-xs"
          >
            Submit
          </Button>
        </div>
      </form>
    </section>
  );
};

export default RSVPSection;