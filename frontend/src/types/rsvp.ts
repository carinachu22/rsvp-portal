export type RSVPGuest = {
  name: string;
  dietaryPreference: string;
};

export type RSVP = {
  mass: {
    attending: boolean;
  };

  lunch: {
    attending: boolean;
    guests: RSVPGuest[];
  };

  dinner: {
    attending: boolean;
    guests: RSVPGuest[];
  };
};