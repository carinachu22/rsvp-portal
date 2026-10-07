import { useEffect, useState } from "react";
import type { Invitation } from "../access";
import type { LunchGuestForm, DinnerGuestForm } from "../types/rsvp";
import rsvpPhoto from "../assets/images/rsvpPhoto.png";
import Button from "../components/Button";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type RSVPSectionProps = {
  invitation: Invitation;
  guestName: string;
};

type ExistingRsvpResponse = {
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string;
  attendingMass: boolean;
  attendingLunch: boolean;
  attendingDinner: boolean;
  lunchAttendees: {
    invitedGuestId: string | null;
    name: string;
    isPlusOne: boolean;
    dietaryPreference: string | null;
  }[];
  dinnerAttendees: {
    invitedGuestId: string;
    dietaryPreference: string | null;
  }[];
};

type ViewMode = "summary" | "form";

function buildDefaultLunchGuests(invitation: Invitation): LunchGuestForm[] {
  return invitation.invitedGuests.map((g) => ({
    invitedGuestId: g.id,
    name: g.name,
    isPlusOne: false,
    selected: true,
    dietaryPreference: "",
  }));
}

function buildDefaultDinnerGuests(invitation: Invitation): DinnerGuestForm[] {
  return invitation.invitedGuests
    .filter((g) => g.invited_to_dinner)
    .map((g) => ({
      invitedGuestId: g.id,
      name: g.name,
      selected: true,
      dietaryPreference: "",
    }));
}

function buildLunchGuestsFromRsvp(
  invitation: Invitation,
  rsvp: ExistingRsvpResponse,
): LunchGuestForm[] {
  const byGuestId = new Map(
    rsvp.lunchAttendees
      .filter((a) => !a.isPlusOne)
      .map((a) => [a.invitedGuestId, a]),
  );

  const invited: LunchGuestForm[] = invitation.invitedGuests.map((g) => {
    const attendee = byGuestId.get(g.id);
    return {
      invitedGuestId: g.id,
      name: g.name,
      isPlusOne: false,
      selected: !!attendee,
      dietaryPreference: attendee?.dietaryPreference ?? "",
    };
  });

  const plusOnes: LunchGuestForm[] = rsvp.lunchAttendees
    .filter((a) => a.isPlusOne)
    .map((a) => ({
      invitedGuestId: null,
      name: a.name,
      isPlusOne: true,
      selected: true,
      dietaryPreference: a.dietaryPreference ?? "",
    }));

  return [...invited, ...plusOnes];
}

function buildDinnerGuestsFromRsvp(
  invitation: Invitation,
  rsvp: ExistingRsvpResponse,
): DinnerGuestForm[] {
  const byGuestId = new Map(
    rsvp.dinnerAttendees.map((a) => [a.invitedGuestId, a]),
  );

  return invitation.invitedGuests
    .filter((g) => g.invited_to_dinner)
    .map((g) => {
      const attendee = byGuestId.get(g.id);
      return {
        invitedGuestId: g.id,
        name: g.name,
        selected: !!attendee,
        dietaryPreference: attendee?.dietaryPreference ?? "",
      };
    });
}

const RSVPSection = ({ invitation, guestName }: RSVPSectionProps) => {
  const [loadingExisting, setLoadingExisting] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("form");
  const [hasExistingRsvp, setHasExistingRsvp] = useState(false);

  const [massAttending, setMassAttending] = useState<boolean | null>(null);
  const [lunchAttending, setLunchAttending] = useState<boolean | null>(null);
  const [dinnerAttending, setDinnerAttending] = useState<boolean | null>(null);

  const [email, setEmail] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [lunchGuests, setLunchGuests] = useState<LunchGuestForm[]>(() =>
    buildDefaultLunchGuests(invitation),
  );
  const [dinnerGuests, setDinnerGuests] = useState<DinnerGuestForm[]>(() =>
    buildDefaultDinnerGuests(invitation),
  );

  const dinnerAvailable = invitation.hasDinnerAccess;

  // Check for an existing RSVP on mount, and hydrate the form if one exists
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/rsvp/${invitation.code}`);

        if (res.status === 404) {
          // No RSVP yet — keep the defaults already in state
          setViewMode("form");
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to load existing RSVP");
        }

        const data: ExistingRsvpResponse = await res.json();
        if (cancelled) return;

        setEmail(data.submitterEmail);
        setMassAttending(data.attendingMass);
        setLunchAttending(data.attendingLunch);
        setDinnerAttending(data.attendingDinner);
        setLunchGuests(buildLunchGuestsFromRsvp(invitation, data));
        setDinnerGuests(buildDinnerGuestsFromRsvp(invitation, data));
        setHasExistingRsvp(true);
        setViewMode("summary");
      } catch {
        // Couldn't check — proceed with a blank form rather than blocking the guest
        setViewMode("form");
      } finally {
        if (!cancelled) setLoadingExisting(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [invitation]);

  const toggleLunchGuest = (index: number) => {
    setLunchGuests((current) =>
      current.map((guest, i) =>
        i === index ? { ...guest, selected: !guest.selected } : guest,
      ),
    );
  };

  const toggleDinnerGuest = (index: number) => {
    setDinnerGuests((current) =>
      current.map((guest, i) =>
        i === index ? { ...guest, selected: !guest.selected } : guest,
      ),
    );
  };

  const addLunchPlusOne = () => {
    const currentPlusOnes = lunchGuests.filter((g) => g.isPlusOne).length;
    if (currentPlusOnes >= invitation.lunchPlusOnesAllowed) return;

    setLunchGuests((current) => [
      ...current,
      {
        invitedGuestId: null,
        name: "",
        isPlusOne: true,
        selected: true,
        dietaryPreference: "",
      },
    ]);
  };

  const removeLunchPlusOne = (index: number) => {
    setLunchGuests((current) => current.filter((_, i) => i !== index));
  };

  const updateLunchGuest = (
    index: number,
    field: "name" | "dietaryPreference",
    value: string,
  ) => {
    setLunchGuests((current) =>
      current.map((guest, i) =>
        i === index ? { ...guest, [field]: value } : guest,
      ),
    );
  };

  const updateDinnerGuest = (
    index: number,
    field: "dietaryPreference",
    value: string,
  ) => {
    setDinnerGuests((current) =>
      current.map((guest, i) =>
        i === index ? { ...guest, [field]: value } : guest,
      ),
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");

    if (massAttending === null) {
      setSubmitError("Please let us know if you're attending Mass.");
      return;
    }
    if (lunchAttending === null) {
      setSubmitError("Please let us know if you're attending lunch.");
      return;
    }
    if (dinnerAvailable && dinnerAttending === null) {
      setSubmitError("Please let us know if you're attending dinner.");
      return;
    }

    const selectedLunchGuests = lunchAttending
      ? lunchGuests.filter((g) => g.selected)
      : [];
    const selectedDinnerGuests = dinnerAttending
      ? dinnerGuests.filter((g) => g.selected)
      : [];

    if (selectedLunchGuests.some((g) => g.isPlusOne && !g.name.trim())) {
      setSubmitError("Please enter a name for each +1 guest.");
      return;
    }

    const body = {
      submitterName: guestName,
      submitterEmail: email,
      attendingMass: massAttending,
      lunchAttendees: selectedLunchGuests.map((g) =>
        g.isPlusOne
          ? {
              name: g.name,
              isPlusOne: true,
              dietaryPreference: g.dietaryPreference,
            }
          : {
              invitedGuestId: g.invitedGuestId,
              isPlusOne: false,
              dietaryPreference: g.dietaryPreference,
            },
      ),
      dinnerAttendees: selectedDinnerGuests.map((g) => ({
        invitedGuestId: g.invitedGuestId,
        dietaryPreference: g.dietaryPreference,
      })),
    };

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/rsvp/${invitation.code}`, {
        method: hasExistingRsvp ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errBody = await res.json();
        setSubmitError(
          errBody.errors?.join(" ") || errBody.error || "Something went wrong.",
        );
        return;
      }

      setHasExistingRsvp(true);
      setViewMode("summary");
    } catch {
      setSubmitError(
        "Couldn't reach the server. Please check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingExisting) {
    return (
      <section className="flex flex-col items-center bg-primary px-4 py-8 text-secondary sm:px-8 sm:py-12">
        <div className="w-full max-w-sm animate-pulse border border-secondary/30 px-5 py-6 sm:px-7 sm:py-8">
          <div className="flex flex-col items-center">
            <div className="mb-2 h-10 w-10 rounded-full bg-secondary/10" />
            <div className="h-6 w-32 bg-secondary/10" />
            <div className="mt-2 h-3 w-48 bg-secondary/10" />
          </div>
          <div className="mt-8 space-y-3">
            <div className="mx-auto h-3 w-24 bg-secondary/10" />
            <div className="h-7 w-full bg-secondary/10" />
            <div className="h-7 w-full bg-secondary/10" />
            <div className="h-7 w-full bg-secondary/10" />
          </div>
        </div>
        <p className="mt-4 font-body text-xs text-secondary/60">
          Checking for your RSVP...
        </p>
      </section>
    );
  }
  if (viewMode === "summary") {
    const attendingLunchGuests = lunchGuests.filter((g) => g.selected);
    const attendingDinnerGuests = dinnerGuests.filter((g) => g.selected);

    return (
      <section className="flex flex-col items-center bg-primary px-4 py-8 text-secondary sm:px-8 sm:py-12">
        <div className="w-full max-w-sm border border-secondary px-5 py-6 sm:px-7 sm:py-8">
          <div className="flex flex-col items-center text-center">
            <img src={rsvpPhoto} alt="" className="w-40 sm:w-36" />
            <h1 className="mt-2 font-heading text-2xl text-secondary sm:text-3xl">
              you've already RSVP'd!
            </h1>
            <p className="mt-2 font-body text-xs text-secondary/70">
              Here's what we have recorded
            </p>
          </div>

          <div className="mt-6 space-y-5 font-body text-sm">
            <div>
              <p className="text-xs text-secondary/60">Submitted by</p>
              <p className="mt-0.5">{guestName}</p>
              <p className="text-xs text-secondary/70">{email}</p>
            </div>

            <div>
              <p className="text-xs text-secondary/60">Mass</p>
              <p className="mt-0.5">
                {massAttending ? "Attending" : "Not attending"}
              </p>
            </div>

            <div>
              <p className="text-xs text-secondary/60">Lunch</p>
              {lunchAttending && attendingLunchGuests.length > 0 ? (
                <p className="mt-0.5">
                  {attendingLunchGuests
                    .map((g) => (g.isPlusOne ? `${g.name} (+1)` : g.name))
                    .join(", ")}
                </p>
              ) : (
                <p className="mt-0.5">Not attending</p>
              )}
            </div>

            {dinnerAvailable && (
              <div>
                <p className="text-xs text-secondary/60">Dinner</p>
                {dinnerAttending && attendingDinnerGuests.length > 0 ? (
                  <p className="mt-0.5">
                    {attendingDinnerGuests.map((g) => g.name).join(", ")}
                  </p>
                ) : (
                  <p className="mt-0.5">Not attending</p>
                )}
              </div>
            )}
          </div>

          <div className="mt-7">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setViewMode("form")}
              className="h-10 w-full font-body text-xs"
            >
              Edit RSVP
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-screen flex-col items-center bg-primary px-4 py-8 text-secondary sm:px-8 sm:py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-secondary px-5 py-6 sm:px-7 sm:py-8"
      >
        {/* ================= HEADER ================= */}
        <div className="flex flex-col items-center">
          <img src={rsvpPhoto} alt="" className="w-24 sm:w-28" />
          <h1 className="mt-2 font-heading text-3xl text-secondary">RSVP!!!</h1>
          <p className="mt-2 text-center font-body text-xs text-secondary">
            {hasExistingRsvp
              ? "You've already responded — feel free to make changes below."
              : "Kindly respond by 12 Dec 2026"}
          </p>
        </div>

        {/* ================= YOUR DETAILS ================= */}
        <div className="mt-7">
          <h2 className="text-center font-heading text-2xl text-secondary">
            your details
          </h2>

          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email Address*"
            className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 text-center font-body text-xs text-secondary outline-none placeholder:text-secondary/70 focus:border-secondary"
            required
          />
        </div>

        {/* ================= MASS ================= */}
        <div className="mt-7 text-center">
          <h2 className="font-heading text-2xl text-secondary">mass</h2>
          <p className="mt-2 font-body text-secondary">
            Are you joining us for the mass?
          </p>

          <div className="mt-2 px-10 flex gap-2">
            <Button
              type="button"
              variant={massAttending === true ? "secondary" : "primary"}
              onClick={() => setMassAttending(true)}
              className="flex-1"
            >
              {massAttending === true && "✓ "}Yes
            </Button>
            <Button
              type="button"
              variant={massAttending === false ? "secondary" : "primary"}
              onClick={() => setMassAttending(false)}
              className="flex-1"
            >
              {massAttending === false && "✓ "}No
            </Button>
          </div>
        </div>

        {/* ================= LUNCH ================= */}
        <div className="mt-7 text-center">
          <h2 className="font-heading text-2xl text-secondary">lunch</h2>
          <p className="mt-2 font-body text-secondary">joining for lunch?</p>

          <div className="mt-2 px-10 flex gap-2">
            <Button
              type="button"
              variant={lunchAttending === true ? "secondary" : "primary"}
              onClick={() => setLunchAttending(true)}
              className="flex-1"
            >
              {lunchAttending === true && "✓ "}Yes
            </Button>
            <Button
              type="button"
              variant={lunchAttending === false ? "secondary" : "primary"}
              onClick={() => setLunchAttending(false)}
              className="flex-1"
            >
              {lunchAttending === false && "✓ "}No
            </Button>
          </div>

          {lunchAttending && (
            <div className="mt-4 text-left">
              <p className="font-body text-xs text-secondary">
                Who will be joining us?
              </p>

              <div className="mt-2 space-y-3">
                {lunchGuests.map((guest, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 font-body text-xs text-secondary">
                        <input
                          type="checkbox"
                          checked={guest.selected}
                          onChange={() => toggleLunchGuest(index)}
                        />
                        {guest.isPlusOne ? "+1 guest" : guest.name}
                      </label>

                      {guest.isPlusOne && (
                        <Button
                          type="button"
                          onClick={() => removeLunchPlusOne(index)}
                          className="font-body text-[10px] underline"
                        >
                          Remove
                        </Button>
                      )}
                    </div>

                    {guest.selected && guest.isPlusOne && (
                      <input
                        type="text"
                        value={guest.name}
                        onChange={(event) =>
                          updateLunchGuest(index, "name", event.target.value)
                        }
                        placeholder="Name"
                        className="mt-1 h-7 w-full border-b border-secondary/30 bg-transparent px-1 font-body text-xs text-secondary outline-none placeholder:text-secondary/60"
                      />
                    )}

                    {guest.selected && (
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
                    )}
                  </div>
                ))}
              </div>

              {lunchGuests.filter((g) => g.isPlusOne).length <
                invitation.lunchPlusOnesAllowed && (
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
            <h2 className="font-heading text-2xl text-secondary">dinner</h2>
            <p className="mt-2 font-body text-secondary">wine and dine?</p>

            <div className="mt-2 flex gap-2 px-10">
              <Button
                type="button"
                variant={dinnerAttending === true ? "secondary" : "primary"}
                onClick={() => setDinnerAttending(true)}
                className="flex-1"
              >
                {dinnerAttending === true && "✓ "}YES!!!
              </Button>
              <Button
                type="button"
                variant={dinnerAttending === false ? "secondary" : "primary"}
                onClick={() => setDinnerAttending(false)}
                className="flex-1"
              >
                {dinnerAttending === false && "✓ "}Nahhh
              </Button>
            </div>

            {dinnerAttending && (
              <div className="mt-4 text-left">
                <p className="font-body text-xs text-secondary">
                  Who will be joining us?
                </p>

                <div className="mt-2 space-y-3">
                  {dinnerGuests.map((guest, index) => (
                    <div key={index}>
                      <label className="flex items-center gap-2 font-body text-xs text-secondary">
                        <input
                          type="checkbox"
                          checked={guest.selected}
                          onChange={() => toggleDinnerGuest(index)}
                        />
                        {guest.name}
                      </label>

                      {guest.selected && (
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
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= SUBMIT ================= */}
        <div className="mt-7 flex justify-center">
          {submitError && (
            <p className="mb-2 text-center font-body text-xs text-red-600">
              {submitError}
            </p>
          )}

          <Button
            type="submit"
            variant="secondary"
            className="h-10 disabled:opacity-50"
          >
            {submitting
              ? "Submitting..."
              : hasExistingRsvp
                ? "Update RSVP"
                : "SUBMIT"}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default RSVPSection;
