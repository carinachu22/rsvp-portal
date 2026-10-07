export type LunchGuestForm = {
  invitedGuestId: string | null; // null = this is a +1
  name: string;
  isPlusOne: boolean;
  selected: boolean;
  dietaryPreference: string;
};

export type DinnerGuestForm = {
  invitedGuestId: string;
  name: string;
  selected: boolean;
  dietaryPreference: string;
};
