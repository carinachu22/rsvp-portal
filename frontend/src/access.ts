export const ACCESS_STORAGE_KEY = "wedding-access";

export type InvitedGuest = {
  id: string;
  name: string;
  invited_to_dinner: boolean;
};

export type Invitation = {
  code: string;
  hasDinnerAccess: boolean;
  lunchPlusOnesAllowed: number;
  invitedGuests: InvitedGuest[];
};
