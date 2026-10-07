import { useState, useEffect } from "react";

interface InvitedGuest {
  id: string;
  name: string;
  invited_to_dinner: boolean;
}

interface InvitationData {
  hasDinnerAccess: boolean;
  lunchPlusOnesAllowed: number;
  invitedGuests: InvitedGuest[];
}

const API_BASE_URL = "http://localhost:3001";

export function useInvitation(code: string | null) {
  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) return;

    setLoading(true);
    setError(null);

    fetch(`${API_BASE_URL}/invitations/${code}`)
      .then(async (res) => {
        if (!res.ok) {
          const body = await res.json();
          throw new Error(body.error || "Something went wrong");
        }
        return res.json();
      })
      .then((data: InvitationData) => setInvitation(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [code]);

  return { invitation, loading, error };
}
