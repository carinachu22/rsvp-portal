import { useState } from "react";
import ShoppingGame, { type GameItem } from "../components/ShoppingGame";
import lordOfTheRings from "../assets/images/lordOfTheRings.jpg";
import educated from "../assets/images/educated.jpg";
import howIsLife from "../assets/images/howIsLife.jpg";
import slaughterhouse from "../assets/images/slaughterhouse.jpg";
import gentlemanInMoscow from "../assets/images/gentlemanInMoscow.jpg";
import aSongOfIceAndFire from "../assets/images/aSongOfIceAndFire.jpg";
import devotionOfSuspectX from "../assets/images/devotionOfSuspectX.jpg";
import harryPotter from "../assets/images/harryPotter.jpg";
import meReadingHarryPotter from "../assets/images/meReadingHarryPotter.jpg";

const LEGO_ITEMS: GameItem[] = [
  { id: "l1", emoji: "🧱", name: "Classic Brick Set", price: 49 },
  { id: "l2", emoji: "🏰", name: "Castle Set", price: 129 },
  { id: "l3", emoji: "🚀", name: "Space Set", price: 89 },
  { id: "l4", emoji: "🦖", name: "Dino Set", price: 69 },
  { id: "l5", emoji: "🚗", name: "Speed Champions", price: 39 },
  { id: "l6", emoji: "🏙️", name: "City Set", price: 99 },
];

const GROCERY_ITEMS: GameItem[] = [
  { id: "g1", emoji: "🧀", name: "Fancy Cheese", price: 18 },
  { id: "g2", emoji: "🍫", name: "Belgian Chocolate", price: 12 },
  { id: "g3", emoji: "🥐", name: "Fresh Croissants", price: 8 },
  { id: "g4", emoji: "🍣", name: "Sushi Platter", price: 35 },
  { id: "g5", emoji: "🍷", name: "A Good Bottle", price: 45 },
  { id: "g6", emoji: "🍰", name: "Cake, Obviously", price: 25 },
];

type Book = {
  id: string;
  title: string;
  spineColor: string;
  coverImage?: string;
  thoughts: string;
  thoughtsBy: string;
  isKey?: boolean; // this book opens the secret room instead of showing its detail
  memoryImage?:string;
  memoryCaption?: string;
};

// Replace with your actual 8 books. Move `isKey: true` to whichever book you want to act as the door key.
const BOOKS: Book[] = [
  { id: "1", title: "Slaughterhouse V", spineColor: "#A8583F", coverImage: slaughterhouse, thoughts: "A gift by a secondary school which sparked a greater interest to read more.", thoughtsBy: "jia yue" },
  { id: "2", title: "Lord of the Rings",  spineColor: "#6B7B5E", coverImage: lordOfTheRings, thoughts: "I was a nerd, and even read the Silmarilion.",thoughtsBy: "jia yue" },
  { id: "3", title: "How's life?", spineColor: "#4C5B72", coverImage:howIsLife, thoughts: "A great book to ground us when designing for our world.",thoughtsBy: "jia yue" },
  { id: "4", title: "Educated", spineColor: "#B98B33", coverImage: educated, thoughts: "A really interesting perspective on the privilege we do have, and how some yearn for what we take for granted.",thoughtsBy: "jia yue" },
  { id: "5", title: "Gentleman in Moscow", spineColor: "#9C5A63", coverImage: gentlemanInMoscow,thoughts: "really enjoyed the introspection on life or breakfast while the characters were trapped in a hotel",thoughtsBy: "carina" },
  { id: "6", title: "A Song of Ice and Fire", spineColor: "#3F5443", coverImage: aSongOfIceAndFire,thoughts: "Also known as The Game of Thrones, it was something I remember reading voraciously during JC days.",thoughtsBy: "jia yue"},
  { id: "7", title: "Devotion of Suspect X", spineColor: "#7A4F6B", coverImage: devotionOfSuspectX, thoughts: "i love the mystery books this author writes, you can never guess the ending",thoughtsBy: "carina" },
  { id: "8", title: "Harry Potter and the philosopher's stone",  spineColor: "#8C6239", coverImage: harryPotter, thoughts: "NEED I SAY MORE",thoughtsBy: "carina", memoryImage: meReadingHarryPotter,
  memoryCaption: " 9 y/o me reading this for the first time on our flight to hk", },
];

const BOOKS_PER_ROW = 3;
const ROW_COUNT = 3;
const DOOR_SWING_MS = 1000;

function chunkIntoRows(books: Book[]): Book[][] {
  const rows: Book[][] = [];
  for (let i = 0; i < ROW_COUNT; i++) {
    rows.push(books.slice(i * BOOKS_PER_ROW, (i + 1) * BOOKS_PER_ROW));
  }
  return rows;
}

const woodTexture = {
  backgroundColor: "#C9986A",
  backgroundImage: `
    repeating-linear-gradient(
      90deg,
      rgba(90, 58, 30, 0.06) 0px,
      rgba(90, 58, 30, 0.06) 1px,
      transparent 1px,
      transparent 5px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(255, 235, 205, 0.08) 0px,
      rgba(255, 235, 205, 0.08) 2px,
      transparent 2px,
      transparent 14px
    ),
    linear-gradient(180deg, rgba(255, 245, 225, 0.15) 0%, rgba(90, 58, 30, 0.1) 100%)
  `,
};

const BooksSection = () => {
  const [openBookId, setOpenBookId] = useState<string | null>(null);
  const [doorOpening, setDoorOpening] = useState(false);
  const [roomVisible, setRoomVisible] = useState(false);
  const [roomView, setRoomView] = useState<"story" | "lego" | "grocery">("story");


  const openBook = BOOKS.find((b) => b.id === openBookId) ?? null;
  const rows = chunkIntoRows(BOOKS);

  const handleBookTap = (book: Book) => {
    if (book.isKey) {
      setDoorOpening(true);
      window.setTimeout(() => {
        setRoomVisible(true);
      }, DOOR_SWING_MS);
      return;
    }
    setOpenBookId(book.id);
  };

  const handleLeaveRoom = () => {
  setRoomVisible(false);
  setDoorOpening(false);
  setRoomView("story"); // reset so the next visit starts at the story again
};

  return (
    <section className="relative flex min-h-screen flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      {/* Title */}
      <h1 className="font-heading text-3xl sm:text-4xl">our shelf</h1>
      <p className="mt-3 max-w-xs text-center font-body text-sm">
        A few books we love. Take one out to see why.
      </p>

      {/* Perspective wrapper — required for the 3D door-swing to render correctly */}
      <div className="mt-12 w-full max-w-xs" style={{ perspective: "1200px" }}>
        {/* Wooden cabinet frame — this is what "swings open" */}
        <div
          className="w-full rounded-sm border-[6px] p-3 shadow-md transition-transform ease-in-out"
          style={{
            borderColor: "#7A4E28",
            ...woodTexture,
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            transitionDuration: `${DOOR_SWING_MS}ms`,
            transform: doorOpening ? "rotateY(-100deg)" : "rotateY(0deg)",
          }}
        >
          {rows.map((rowBooks, rowIndex) => (
            <div key={rowIndex} className={rowIndex > 0 ? "mt-3" : ""}>
              <div
                className="flex min-h-[130px] items-end justify-start gap-2 rounded-[2px] px-2 pt-2"
                style={{
                  ...woodTexture,
                  boxShadow: "inset 0 6px 10px rgba(50, 30, 10, 0.3), inset 0 -2px 4px rgba(50, 30, 10, 0.15)",
                }}
              >
                {rowBooks.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => handleBookTap(book)}
                    className="group flex h-32 w-9 shrink-0 items-end justify-center rounded-t-[2px] pb-2 shadow-sm transition-transform duration-200 ease-out hover:-translate-y-1 active:-translate-y-1"
                    style={{ backgroundColor: book.spineColor }}
                    aria-label={book.isKey ? `Take out ${book.title} — ?` : `Take out ${book.title}`}
                  >
                    <span
                      className="font-heading text-[10px] text-primary [writing-mode:vertical-rl]"
                      style={{ transform: "rotate(180deg)" }}
                    >
                      {book.title}
                    </span>
                  </button>
                ))}
              </div>

              <div
                className="mt-1 h-3 w-full rounded-[1px]"
                style={{
                  background: "linear-gradient(180deg, #E0B888 0%, #A9754A 60%, #7A4E28 100%)",
                  boxShadow: "0 3px 4px rgba(50,30,10,0.3), 0 2px 0 rgba(50,30,10,0.2)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Regular book detail overlay (unrelated to the secret room) */}
      {openBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/40 px-6"
          onClick={() => setOpenBookId(null)}
        >
          <div
            className="w-full max-w-sm animate-[book-open_0.25s_ease-out] border border-secondary bg-primary px-5 py-6 sm:px-7 sm:py-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              {openBook.coverImage ? (
                <img
                  src={openBook.coverImage}
                  alt={`${openBook.title} cover`}
                  className="h-48 w-32 object-cover shadow-sm"
                />
              ) : (
                <div
                  className="flex h-48 w-32 flex-col items-center justify-center px-3 text-center shadow-sm"
                  style={{ backgroundColor: openBook.spineColor }}
                >
                  <span className="font-heading text-sm text-primary">{openBook.title}</span>
                </div>
              )}

              <p className="mt-4 font-body text-sm leading-relaxed">{openBook.thoughts}</p>
              <p className="mt-1 font-body text-xs text-secondary/60"> - {openBook.thoughtsBy}</p>
              {openBook.memoryImage && (
                <div className="mt-5 flex flex-col items-center">
                    <img
                    src={openBook.memoryImage}
                    alt={openBook.memoryCaption ?? `A photo with ${openBook.title}`}
                    className="h-40 w-32 rotate-[-2deg] border-4 border-white object-cover shadow-md"
                    />
                    {openBook.memoryCaption && (
                    <p className="mt-2 max-w-[160px] text-center font-body text-[11px] italic text-secondary/60">
                        {openBook.memoryCaption}
                    </p>
                    )}
                </div>
                )}

              <button
                type="button"
                onClick={() => setOpenBookId(null)}
                className="mt-6 font-body text-xs underline opacity-60 transition-opacity hover:opacity-100"
              >
                Put it back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Secret midnight room — full screen, fades in after the door finishes swinging */}
      {roomVisible && (
  <div
    className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center animate-[room-fade_0.5s_ease-out]"
    style={{
      background: "radial-gradient(ellipse at 50% 30%, #1a2340 0%, #0a0e1f 60%, #05070f 100%)",
    }}
  >
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() > 0.8 ? "2px" : "1px",
            height: Math.random() > 0.8 ? "2px" : "1px",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: 0.3 + Math.random() * 0.5,
          }}
        />
      ))}
    </div>

    <div className="relative z-10 flex h-full w-full max-w-md flex-col items-center justify-center">
      {roomView === "story" && (
        <>
          <h2 className="font-heading text-2xl text-white sm:text-4xl">You've discovered</h2>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">our guilty pleasures...</h2>

            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-white/70">
            Jia Yue and Carina are usually quite thrifty. But there are some things we will spend
            a lot on...
          </p>

          <div className="mt-10 flex w-full gap-4">
            <button
              type="button"
              onClick={() => setRoomView("lego")}
              className="flex flex-1 flex-col items-center gap-2 border border-white/20 bg-white/5 px-3 py-6 transition-colors hover:bg-white/10"
            >
              <span className="text-3xl">🧱</span>
              <span className="font-body text-xs text-white/80">Lego store</span>
            </button>

            <button
              type="button"
              onClick={() => setRoomView("grocery")}
              className="flex flex-1 flex-col items-center gap-2 border border-white/20 bg-white/5 px-3 py-6 transition-colors hover:bg-white/10"
            >
              <span className="text-3xl">🛒</span>
              <span className="font-body text-xs text-white/80">Grocery store</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleLeaveRoom}
            className="mt-10 font-body text-xs text-white/40 underline transition-opacity hover:text-white/70"
          >
            Leave the room
          </button>
        </>
      )}

      {roomView === "lego" && (
        <ShoppingGame
          storeName="the lego store"
          accentColor="#B98B33"
          items={LEGO_ITEMS}
          onExit={() => setRoomView("story")}
        />
      )}

      {roomView === "grocery" && (
        <ShoppingGame
          storeName="the grocery store"
          accentColor="#6B7B5E"
          items={GROCERY_ITEMS}
          onExit={() => setRoomView("story")}
        />
      )}
    </div>
  </div>
)}
    </section>
  );
};

export default BooksSection;