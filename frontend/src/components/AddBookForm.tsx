import { useState } from "react";
import Button from "../components/Button";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type AddBookFormProps = {
  onClose: () => void;
  onSubmitted: () => void;
};

const AddBookForm = ({ onClose, onSubmitted }: AddBookFormProps) => {
  const [bookTitle, setBookTitle] = useState("");
  const [thoughts, setThoughts] = useState("");
  const [submittedBy, setSubmittedBy] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!bookTitle.trim()) {
      setError("Please enter a book title.");
      return;
    }

    const formData = new FormData();
    formData.append("bookTitle", bookTitle);
    formData.append("thoughts", thoughts);
    formData.append("isAnonymous", String(isAnonymous));
    if (!isAnonymous && submittedBy.trim()) {
      formData.append("submittedBy", submittedBy.trim());
    }
    if (file) {
      formData.append("coverImage", file);
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/book-recommendations`, {
        method: "POST",
        body: formData, // no Content-Type header — the browser sets the multipart boundary itself
      });

      if (!res.ok) {
        throw new Error("Failed to submit");
      }

      setDone(true);
      onSubmitted();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/40 px-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm border border-secondary bg-primary px-5 py-6 sm:px-7 sm:py-8"
        onClick={(e) => e.stopPropagation()}
      >
        {done ? (
          <div className="flex flex-col items-center text-center">
            <h2 className="font-heading text-xl text-secondary">Thanks!</h2>
            <p className="mt-2 font-body text-sm text-secondary/70">
              Your book has been added to the shelf.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 font-body text-xs underline opacity-60 transition-opacity hover:opacity-100"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-center font-heading text-xl text-secondary">
              add your favourite
            </h2>

            <input
              type="text"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="Book title*"
              className="mt-4 h-8 w-full border-b border-secondary/30 bg-transparent px-1 font-body text-sm outline-none placeholder:text-secondary/50 focus:border-secondary"
              required
            />

            <textarea
              value={thoughts}
              onChange={(e) => setThoughts(e.target.value)}
              placeholder="Why do you love it?"
              rows={3}
              className="mt-3 w-full resize-none border border-secondary/30 bg-transparent px-2 py-1.5 font-body text-sm outline-none placeholder:text-secondary/50 focus:border-secondary"
            />

            <label className="mt-3 block font-body text-sm text-secondary/70">
              Upload the book cover (for the aesthetics)
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="mt-1 block w-full font-body text-xs text-secondary file:cursor-pointer file:border-0 file:bg-transparent file:font-body file:text-xs file:text-secondary file:underline"
              />
            </label>

            <label className="mt-3 flex items-center gap-2 font-body text-sm">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
              />
              Submit anonymously
            </label>

            {!isAnonymous && (
              <input
                type="text"
                value={submittedBy}
                onChange={(e) => setSubmittedBy(e.target.value)}
                placeholder="Your name (optional but it'll be cool if you leave it)"
                className="mt-3 h-8 w-full border-b border-secondary/30 bg-transparent px-1 font-body text-xs outline-none placeholder:text-secondary/50 focus:border-secondary"
              />
            )}

            {isAnonymous && (<p className = "font-body text-xs">boo</p>)}


            {error && (
              <p className="mt-3 font-body text-xs text-red-600">{error}</p>
            )}

            <div className="mt-5 flex justify-center gap-4">
              <Button
                variant="primary"
                onClick={onClose}
                >
                Cancel
              </Button>
              <Button
                type= "submit"
                variant="secondary"
                >
                {submitting ? "Adding..." : "Add it"}

            </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddBookForm;
