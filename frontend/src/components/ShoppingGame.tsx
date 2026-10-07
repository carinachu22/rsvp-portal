import { useEffect, useState } from "react";

type GameItem = {
  id: string;
  emoji: string;
  name: string;
  price: number;
};

type ShoppingGameProps = {
  storeName: string;
  accentColor: string;
  items: GameItem[];
  durationSeconds?: number;
  onExit: () => void;
};

const receiptLine = (total: number) => {
  if (total === 0)
    return "Went in, came out empty-handed. Very disciplined of you.";
  if (total < 50) return "A modest haul. We respect the restraint.";
  if (total < 150) return "Now this is starting to feel familiar.";
  if (total < 300) return "Okay, now THIS is a guilty pleasure.";
  return "No self-control whatsoever. We'd do the same.";
};

const ShoppingGame = ({
  storeName,
  accentColor,
  items,
  durationSeconds = 20,
  onExit,
}: ShoppingGameProps) => {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<"playing" | "done">("playing");

  useEffect(() => {
    if (phase !== "playing") return;

    if (timeLeft <= 0) {
      setPhase("done");
      return;
    }

    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [timeLeft, phase]);

  const addToCart = (itemId: string) => {
    if (phase !== "playing") return;
    setCart((current) => ({
      ...current,
      [itemId]: (current[itemId] ?? 0) + 1,
    }));
  };

  const cartEntries = Object.entries(cart).filter(([, count]) => count > 0);
  const total = cartEntries.reduce((sum, [itemId, count]) => {
    const item = items.find((i) => i.id === itemId);
    return sum + (item ? item.price * count : 0);
  }, 0);

  const resetGame = () => {
    setCart({});
    setTimeLeft(durationSeconds);
    setPhase("playing");
  };

  return (
    <div className="flex h-full w-full flex-col items-center px-6 py-10 text-white">
      <h2 className="font-heading text-2xl sm:text-3xl">{storeName}</h2>

      {phase === "playing" && (
        <>
          <div className="mt-2 flex items-center gap-4 font-body text-sm text-white/70">
            <span>{timeLeft}s left</span>
            <span>·</span>
            <span>Cart: ${total}</span>
          </div>
          <p className="mt-1 font-body text-xs text-white/40">
            Tap what you'd grab.
          </p>

          <div className="mt-6 grid w-full max-w-sm grid-cols-3 gap-3">
            {items.map((item) => {
              const count = cart[item.id] ?? 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => addToCart(item.id)}
                  className="relative flex flex-col items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-4 transition-transform active:scale-95"
                >
                  {count > 0 && (
                    <span
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ backgroundColor: accentColor }}
                    >
                      {count}
                    </span>
                  )}
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="text-center font-body text-[11px] leading-tight text-white/80">
                    {item.name}
                  </span>
                  <span className="font-body text-[10px] text-white/50">
                    ${item.price}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {phase === "done" && (
        <div className="mt-6 w-full max-w-sm">
          <p className="text-center font-body text-sm text-white/70">
            Time's up! Here's your receipt:
          </p>

          <div className="mt-4 border border-white/15 bg-white/5 px-4 py-4">
            {cartEntries.length === 0 ? (
              <p className="text-center font-body text-xs text-white/50">
                (empty cart)
              </p>
            ) : (
              <ul className="space-y-1.5 font-body text-xs text-white/80">
                {cartEntries.map(([itemId, count]) => {
                  const item = items.find((i) => i.id === itemId);
                  if (!item) return null;
                  return (
                    <li key={itemId} className="flex justify-between">
                      <span>
                        {item.emoji} {item.name} × {count}
                      </span>
                      <span>${item.price * count}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-3 flex justify-between border-t border-white/15 pt-2 font-body text-sm font-bold text-white">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>

          <p className="mt-4 text-center font-body text-xs text-white/60">
            {receiptLine(total)}
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={resetGame}
              className="font-body text-xs underline text-white/60 transition-opacity hover:text-white/90"
            >
              Play again
            </button>
            <button
              type="button"
              onClick={onExit}
              className="font-body text-xs underline text-white/60 transition-opacity hover:text-white/90"
            >
              Back to the room
            </button>
          </div>
        </div>
      )}

      {phase === "playing" && (
        <button
          type="button"
          onClick={onExit}
          className="mt-8 font-body text-xs text-white/40 underline transition-opacity hover:text-white/70"
        >
          Leave the store
        </button>
      )}
    </div>
  );
};

export default ShoppingGame;
export type { GameItem };
