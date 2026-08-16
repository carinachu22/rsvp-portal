export const ACCESS_SECRETS = {
  MASS: "nice try",
  MASS_AND_DINNER: "why are you looking here",
} as const;

export type GuestAccess = {
  secret: Invitation["secret"];
  code: string;
};

export type InvitedGuest = {
  name: string;
  dinner: boolean;
};

export type Invitation = {
  code: string;
  secret: GuestAccess["secret"];

  guests: InvitedGuest[];

  lunchPlusOnes: number;
};

export const INVITATIONS: Invitation[] = [
  {
    code: "ABC123",
    secret: ACCESS_SECRETS.MASS,

    guests: [
      {
        name: "Carina Chu",
        dinner: false,
      },
    ],

    lunchPlusOnes: 1,
  },

  {
    code: "XYZ789",
    secret: ACCESS_SECRETS.MASS_AND_DINNER,

    guests: [
      {
        name: "Carina Chu",
        dinner: true,
      },
      {
        name: "Jia Yue Tan",
        dinner: true,
      },
    ],

    lunchPlusOnes: 1,
  },
];

export const ACCESS_STORAGE_KEY = "wedding-access";