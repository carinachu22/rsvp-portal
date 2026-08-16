import { useState } from "react";
import {
  ACCESS_STORAGE_KEY,
  INVITATIONS,
  type GuestAccess,
} from "../access";

type AccessSectionProps = {
  onAccessGranted: (access: GuestAccess) => void;
};

const AccessSection = ({
  onAccessGranted,
}: AccessSectionProps) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enteredCode = code.trim().toUpperCase();

    const invitation = INVITATIONS.find(
  (invitation) => invitation.code === enteredCode,
);

if (!invitation) {
  setError("Hmm, that code doesn't seem right. Please try again.");
  return;
}

const access: GuestAccess = {
  secret: invitation.secret,
  code: invitation.code,
};

localStorage.setItem(
  ACCESS_STORAGE_KEY,
  JSON.stringify(access),
);

onAccessGranted(access);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-primary px-6 text-secondary">
      <div className="flex w-full max-w-xs flex-col items-center text-center">
        <h1 className="font-heading text-4xl">
          Carina & Jia Yue
        </h1>

        <p className="mt-8 font-heading text-2xl">
          welcome!
        </p>

        <p className="mt-4 font-body text-sm sm:text-base">
          Please enter your invitation code
          <br />
          to continue
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex w-full flex-col"
        >
          <label
            htmlFor="invitation-code"
            className="font-body text-sm"
          >
            Invitation Code
          </label>

          <input
            id="invitation-code"
            type="text"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setError("");
            }}
            placeholder="Enter your code"
            autoComplete="off"
            className="mt-2 h-9 bg-input px-3 text-center font-body text-sm text-primary outline-none placeholder:text-primary/70 focus:ring-1 focus:ring-secondary"
          />

          {error && (
            <p className="mt-3 font-body text-xs">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 h-9 bg-secondary font-body text-sm text-primary transition-opacity hover:opacity-90 active:opacity-75"
          >
            Enter
          </button>
        </form>
      </div>
    </main>
  );
};

export default AccessSection;