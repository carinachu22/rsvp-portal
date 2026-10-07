import { useState } from "react";
import { ACCESS_STORAGE_KEY, type Invitation } from "../access";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type AccessSectionProps = {
  onAccessGranted: (access: Invitation) => void;
};

const AccessSection = ({ onAccessGranted }: AccessSectionProps) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const enteredCode = code.trim().toUpperCase();

    try {
      const res = await fetch(`${API_BASE_URL}/invitations/${enteredCode}`);

      if (!res.ok) {
        setError("Hmm, that code doesn't seem right. Please try again.");
        return;
      }

      const data = await res.json();

      const access: Invitation = {
        code: enteredCode,
        hasDinnerAccess: data.hasDinnerAccess,
        lunchPlusOnesAllowed: data.lunchPlusOnesAllowed,
        invitedGuests: data.invitedGuests,
      };

      localStorage.setItem(ACCESS_STORAGE_KEY, enteredCode);
      onAccessGranted(access);
    } catch {
      setError(
        "Something went wrong. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-primary px-6 text-secondary">
      <div className="flex w-full max-w-xs flex-col items-center text-center">
        <h1 className="font-heading text-4xl">Carina & Jia Yue</h1>
        <p className="mt-8 font-heading text-2xl">welcome!</p>

        <form onSubmit={handleSubmit} className="mt-8 flex w-full flex-col">
          <label htmlFor="invitation-code" className="font-body text-sm">
            Invitation Code
          </label>

          <input
            id="invitation-code"
            type="text"
            value={code}
            onChange={(event) => {
              setCode(event.target.value.toUpperCase());
              setError("");
            }}
            placeholder="Enter your code"
            autoComplete="off"
            className="mt-2 h-9 bg-input px-3 text-center font-body text-sm text-primary outline-none placeholder:text-primary/70 focus:ring-1 placeholder:normal-case focus:ring-secondary"
          />

          {error && <p className="mt-3 font-body text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 h-9 bg-secondary font-body text-sm text-primary transition-opacity hover:opacity-90 active:opacity-75 disabled:opacity-50"
          >
            {loading ? "Checking..." : "Enter"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default AccessSection;
