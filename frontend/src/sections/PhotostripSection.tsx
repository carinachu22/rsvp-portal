import { useEffect, useRef, useState } from "react";
// import photoOne from "../assets/images/stripPhotoOne.jpg"; // add your real photos, then reference them below
import engagedPhoto from "../assets/images/engagedPhoto.jpg"
import yataPhoto from "../assets/images/yataPhoto.jpg"
import projectorPhoto from "../assets/images/projectorPhoto.jpg"
import graduatedPhoto from "../assets/images/graduatedPhoto.jpg"
import ldrOverPhoto from "../assets/images/ldrLegoPhoto.jpg"


type StripPhoto = {
  id: string;
  src?: string;
};

// Replace with your 4 photos. Any without a src show a placeholder frame.
const PHOTOS: StripPhoto[] = [
  { id: "1", src: engagedPhoto },
  { id: "2" , src: graduatedPhoto },
  { id: "3", src: ldrOverPhoto },
  { id: "4" , src: yataPhoto },
];

const PhotoStripSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [runId, setRunId] = useState(0); // 0 = not started; each increment replays the animation

  // Start the print the first time the section is mostly on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRunId((current) => (current === 0 ? 1 : current));
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16"
    >
      <h1 className="font-heading text-3xl sm:text-4xl">photobooth</h1>

      {/* Booth slot */}
      <div className="mt-10 w-64">
        <div className="h-3 w-full rounded-full bg-secondary shadow-md" />
      </div>

      {/* Clip area: the strip is hidden above this box's top edge, so it appears to emerge from the slot */}
      <div className="w-52 overflow-hidden pb-6">
        <div
          key={runId}
          className="mx-auto w-40 bg-white px-2 pb-3 pt-2 shadow-lg"
          style={{
            transform: "translateY(-100%)",
            animation: runId > 0 ? "strip-slide 7s cubic-bezier(0.25, 0.1, 0.25, 1) forwards" : undefined,
          }}
        >
          <div className="space-y-2">
            {PHOTOS.map((photo, index) =>
              photo.src ? (
                <img
                  key={photo.id}
                  src={photo.src}
                  alt={`Photobooth photo ${index + 1}`}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div
                  key={photo.id}
                  className="flex aspect-[4/3] w-full items-center justify-center bg-secondary/15 font-body text-[10px] text-secondary/50"
                >
                  photo {index + 1}
                </div>
              ),
            )}
          </div>

          <p className="mt-3 text-center font-heading text-xs text-secondary">
            Carina & Jia Yue
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhotoStripSection;