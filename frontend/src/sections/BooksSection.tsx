import { useEffect, useState } from "react";
import lordOfTheRings from "../assets/images/lordOfTheRings.jpg";
import educated from "../assets/images/educated.jpg";
import howIsLife from "../assets/images/howIsLife.jpg";
import slaughterhouse from "../assets/images/slaughterhouse.jpg";
import gentlemanInMoscow from "../assets/images/gentlemanInMoscow.jpg";
import aSongOfIceAndFire from "../assets/images/aSongOfIceAndFire.jpg";
import devotionOfSuspectX from "../assets/images/devotionOfSuspectX.jpg";
import harryPotter from "../assets/images/harryPotter.jpg";
import meReadingHarryPotter from "../assets/images/meReadingHarryPotter.jpg";
import AddBookForm from "../components/AddBookForm";
import Button from "../components/Button";

import jyChild from "../assets/images/jyChild.jpg";
import jyNow from "../assets/images/jyNow.png";
import carinaChild from "../assets/images/carinaChild.jpg";
import carinaNow from "../assets/images/carinaNow.jpg";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const shelfWood = {
  backgroundColor: "#5A3A22",
  backgroundImage: `
    repeating-linear-gradient(
      90deg,
      rgba(20, 10, 5, 0.12) 0px,
      rgba(20, 10, 5, 0.12) 1px,
      transparent 1px,
      transparent 5px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(180, 120, 70, 0.08) 0px,
      rgba(180, 120, 70, 0.08) 2px,
      transparent 2px,
      transparent 15px
    ),
    linear-gradient(180deg, rgba(100, 65, 38, 0.3) 0%, rgba(35, 20, 10, 0.35) 100%)
  `,
};

// One shape for both curated books and guest-submitted ones, so the shelf renders them identically
type ShelfItem = {
  id: string;
  title: string;
  coverImage?: string;
  thoughts?: string;
  thoughtsBy?: string;
  isKey?: boolean;
  memoryImage?: string;
  memoryCaption?: string;
};

type Book = {
  id: string;
  title: string;
  spineColor: string;
  coverImage?: string;
  thoughts: string;
  thoughtsBy: string;
  isKey?: boolean;
  memoryImage?: string;
  memoryCaption?: string;
};

type Recommendation = {
  id: string;
  bookTitle: string;
  coverImageUrl: string | null;
  thoughts: string | null;
  submittedBy: string | null;
};

const BOOKS: Book[] = [
  { id: "1", title: "Slaughterhouse V", spineColor: "#A8583F", coverImage: slaughterhouse, thoughts: "A gift by a secondary school teacher which sparked a greater interest to read more.", thoughtsBy: "jia yue" },
  { id: "2", title: "Harry Potter and the philosopher's stone", spineColor: "#8C6239", coverImage: harryPotter, thoughts: "NEED I SAY MORE", thoughtsBy: "carina", memoryImage: meReadingHarryPotter, memoryCaption: " 9 y/o me reading this for the first time on our flight to hk" },
  { id: "3", title: "How's life?", spineColor: "#4C5B72", coverImage: howIsLife, thoughts: "A great book to ground us when designing for our world.", thoughtsBy: "jia yue" },
  { id: "4", title: "Educated", spineColor: "#B98B33", coverImage: educated, thoughts: "A really interesting perspective on the privilege we do have, and how some yearn for what we take for granted.", thoughtsBy: "jia yue" },
  { id: "5", title: "Gentleman in Moscow", spineColor: "#9C5A63", coverImage: gentlemanInMoscow, thoughts: "really enjoyed the introspection on life or breakfast while the characters were trapped in a hotel", thoughtsBy: "carina" },
  { id: "6", title: "A Song of Ice and Fire", spineColor: "#3F5443", coverImage: aSongOfIceAndFire, thoughts: "Also known as The Game of Thrones, it was something I remember reading voraciously during JC days.", thoughtsBy: "jia yue" },
  { id: "7", title: "Devotion of Suspect X", spineColor: "#7A4F6B", coverImage: devotionOfSuspectX, thoughts: "i love the mystery books this author writes, you can never guess the ending", thoughtsBy: "carina",isKey: true },
  { id: "8", title: "Lord of the Rings", spineColor: "#6B7B5E", coverImage: lordOfTheRings, thoughts: "I was a nerd, and even read the Silmarilion.", thoughtsBy: "jia yue" },
];

const SHELF_ROWS = 4; // fixed — this is what keeps cabinet height constant on mobile
const SLOT_WIDTH_PX = 86; // w-20 (80px) + gap-1.5 (6px)
const DOOR_SWING_MS = 1000; // add this back near your other top-level constants

// Column-major: item 0 → row 0, item 1 → row 1, item 2 → row 2, item 3 → row 3,
// item 4 → row 0 (next column), etc. This is what makes new books extend sideways.
function distributeToShelfRows<T>(items: T[]): T[][] {
  const rowsArr: T[][] = Array.from({ length: SHELF_ROWS }, () => []);
  items.forEach((item, i) => {
    rowsArr[i % SHELF_ROWS].push(item);
  });
  return rowsArr;
}

function bookToShelfItem(book: Book): ShelfItem {
  return {
    id: book.id,
    title: book.title,
    coverImage: book.coverImage,
    thoughts: book.thoughts,
    thoughtsBy: book.thoughtsBy,
    isKey: book.isKey,
    memoryImage: book.memoryImage,
    memoryCaption: book.memoryCaption,
  };
}

function recommendationToShelfItem(rec: Recommendation): ShelfItem {
  return {
    id: `rec-${rec.id}`, // prefixed so it can never collide with a curated book's id
    title: rec.bookTitle,
    coverImage: rec.coverImageUrl ?? undefined,
    thoughts: rec.thoughts ?? undefined,
    thoughtsBy: rec.submittedBy ?? "a guest",
  };
}

const BooksSection = () => {
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const [doorOpening, setDoorOpening] = useState(false);
  const [roomVisible, setRoomVisible] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const fetchRecommendations = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/book-recommendations`);
      if (res.ok) setRecommendations(await res.json());
    } catch {
      // non-critical — the shelf still works without this list
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const shelfItems: ShelfItem[] = [
    ...BOOKS.map(bookToShelfItem),
    ...recommendations.map(recommendationToShelfItem),
  ];

  const openItem = shelfItems.find((item) => item.id === openItemId) ?? null;
  const rows = distributeToShelfRows(shelfItems);

  const columnCount = Math.ceil(shelfItems.length / SHELF_ROWS);

    const handleItemTap = (item: ShelfItem) => {
    if (item.isKey) {
        setDoorOpening(true);
        window.setTimeout(() => setRoomVisible(true), DOOR_SWING_MS);
        return;
    }
    setOpenItemId(item.id);
    };

  const handleLeaveRoom = () => {
  setRoomVisible(false);
  setDoorOpening(false);
};

  return (
    <section className="relative flex min-h-screen flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      <h1 className="font-heading text-3xl sm:text-4xl">our shelf</h1>
      <p className="mt-2 max-w-xs text-center font-body text-secondary">
        A few books we love, add yours too!
      </p>
      <p className="mt-2 max-w-xs text-center font-body text-secondary italic">
        "When I found out that you read, you ticked a big green box" - jia yue 2022
      </p>

      {/* Perspective wrapper — required for the 3D door-swing to render correctly */}
      <div className="mt-8 w-full max-w-xs" style={{ perspective: "1200px" }}>
  <div
    className="w-full rounded-sm border-[6px] p-3 shadow-md transition-transform ease-in-out"
    style={{
      borderColor: "#7A4E28",
      ...shelfWood,
      transformOrigin: "left center",
      transformStyle: "preserve-3d",
      transitionDuration: `${DOOR_SWING_MS}ms`,
      transform: doorOpening ? "rotateY(-100deg)" : "rotateY(0deg)",
    }}
  >
    {/* Scrollable viewport — the frame around it stays fixed, only this scrolls */}
    <div
      className="overflow-x-auto [&::-webkit-scrollbar]:hidden"
      style={{ scrollbarWidth: "none" }}
    >
      <div
        className="min-w-full"
        style={{ width: `${columnCount * SLOT_WIDTH_PX}px` }}
      >
        {rows.map((rowItems, rowIndex) => (
          <div key={rowIndex} className={rowIndex > 0 ? "mt-3" : ""}>
            <div
              className="flex min-h-[140px] w-full items-end justify-start gap-1.5 rounded-[2px] px-2 pt-2"
              style={{
                ...shelfWood,
                boxShadow: "inset 0 10px 14px rgba(0,0,0,0.6), inset 0 -2px 4px rgba(0,0,0,0.3)",
              }}
            >
              {rowItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleItemTap(item)}
                  className="group flex h-32 w-20 shrink-0 items-end justify-center overflow-hidden rounded-[1px] shadow-[1px_2px_4px_rgba(0,0,0,0.5)] transition-transform duration-200 ease-out hover:-translate-y-1 active:-translate-y-1"
                  aria-label={item.isKey ? `Take out ${item.title} — ?` : `Take out ${item.title}`}
                >
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={`${item.title} cover`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-secondary/80 px-1.5 text-center">
                      <span className="font-heading text-[10px] leading-tight text-primary">
                        {item.title}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div
              className="mt-1 h-3 w-full rounded-[1px]"
              style={{
                background: "linear-gradient(180deg, #8A5A32 0%, #5C3A1E 55%, #2E1B0E 100%)",
                boxShadow: "0 4px 5px rgba(0,0,0,0.5), 0 2px 0 rgba(0,0,0,0.35)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  </div>
</div>


      <Button
        variant="primary"
        type="button"
        onClick={() => setShowAddForm(true)}
        className="mt-4"
      >
        + Add your favourite book
      </Button>

      {showAddForm && (
        <AddBookForm onClose={() => setShowAddForm(false)} onSubmitted={fetchRecommendations} />
      )}
      {/* Secret midnight room — full screen, fades in after the door finishes swinging */}
{roomVisible && (
  <div
    className="fixed inset-0 z-[60] flex flex-col items-center overflow-y-auto px-6 text-center animate-[room-fade_0.5s_ease-out]"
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

    <div className="relative z-10 flex w-full max-w-md flex-col items-center py-10">
  <h2 className="font-heading text-2xl text-white sm:text-3xl">
    these 2 kids met each other
  </h2>

  <div className="mt-6 flex gap-4">
    <img
      src={jyChild}
      alt="Jia Yue as a kid"
      className="h-44 w-34 rotate-[2deg] border-4 border-white object-cover shadow-md"
    />
    <img
      src={carinaChild}
      alt="Carina as a kid"
      className="h-44 w-34 rotate-[-2deg] border-4 border-white object-cover shadow-md"
    />
  </div>

  <h2 className="mt-12 font-heading text-2xl text-white sm:text-3xl">
    now, they are grown up but the same!
  </h2>

  <div className="mt-6 flex gap-4">
    <img
      src={jyNow}
      alt="Jia Yue now"
      className="h-44 w-34 rotate-[2deg] border-4 border-white object-cover shadow-md"
    />
    <img
      src={carinaNow}
      alt="Carina now"
      className="h-44 w-34 rotate-[-2deg] border-4 border-white object-cover shadow-md"
    />
  </div>

  <button
    type="button"
    onClick={handleLeaveRoom}
    className="mt-10 font-body text-xs text-white/40 underline transition-opacity hover:text-white/70"
  >
    Leave the room
  </button>
</div>
  </div>
)}

      {/* Detail overlay — shared by curated books and guest submissions */}
      {openItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/40 px-6"
          onClick={() => setOpenItemId(null)}
        >
          <div
            className="w-full max-w-sm animate-[book-open_0.25s_ease-out] border border-secondary bg-primary px-5 py-6 sm:px-7 sm:py-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              {openItem.coverImage ? (
                <img
                  src={openItem.coverImage}
                  alt={`${openItem.title} cover`}
                  className="h-48 w-32 object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-48 w-32 flex-col items-center justify-center bg-secondary/80 px-3 text-center shadow-sm">
                  <span className="font-heading text-sm text-primary">{openItem.title}</span>
                </div>
              )}

              <h2 className="mt-4 font-heading text-lg">{openItem.title}</h2>

              {openItem.thoughts && (
                <p className="mt-3 font-body text-sm leading-relaxed">{openItem.thoughts}</p>
              )}
              {openItem.thoughtsBy && (
                <p className="mt-1 font-body text-xs text-secondary/60"> -{openItem.thoughtsBy}</p>
              )}

              {openItem.memoryImage && (
                <div className="mt-5 flex flex-col items-center">
                  <img
                    src={openItem.memoryImage}
                    alt={openItem.memoryCaption ?? `A photo with ${openItem.title}`}
                    className="h-40 w-32 rotate-[-2deg] border-4 border-white object-cover shadow-md"
                  />
                  {openItem.memoryCaption && (
                    <p className="mt-2 max-w-[160px] text-center font-body text-[11px] italic text-secondary/60">
                      {openItem.memoryCaption}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BooksSection;