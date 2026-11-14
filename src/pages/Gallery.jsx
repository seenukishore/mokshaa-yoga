import { useEffect, useState } from "react";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

const categories = ["All", "Studio", "Yoga", "Event", "Community", "Retreat", "Korean Students"];

const images = [
  {
    id: 1,
    src: "/gallery/studio-01.jpg",
    category: "Studio",
    alt: "Mokshaa Yoga studio",
  },
  {
    id: 2,
    src: "/gallery/studio-02.jpg",
    category: "Studio",
    alt: "Mokshaa Yoga studio interior",
  },
  {
    id: 3,
    src: "/gallery/studio-03.jpg",
    category: "Studio",
    alt: "Mokshaa Yoga studio space",
  },
  {
    id: 4,
    src: "/gallery/studio-04.jpg",
    category: "Studio",
    alt: "Mokshaa Yoga studio",
  },

  {
    id: 5,
    src: "/gallery/yoga-01.jpg",
    category: "Yoga",
    alt: "Yoga practice at Mokshaa Yoga",
  },
  {
    id: 6,
    src: "/gallery/yoga-02.jpg",
    category: "Yoga",
    alt: "Yoga practice at Mokshaa Yoga",
  },
  {
    id: 7,
    src: "/gallery/yoga-03.jpg",
    category: "Yoga",
    alt: "Yoga practice at Mokshaa Yoga",
  },
  {
    id: 8,
    src: "/gallery/yoga-04.jpg",
    category: "Yoga",
    alt: "Yoga practice at Mokshaa Yoga",
  },
  {
    id: 9,
    src: "/gallery/yoga-05.jpg",
    category: "Yoga",
    alt: "Yoga practice at Mokshaa Yoga",
  },

  {
    id: 10,
    src: "/gallery/event-01.jpg",
    category: "Event",
    alt: "Mokshaa Yoga event",
  },
  {
    id: 11,
    src: "/gallery/event-02.jpg",
    category: "Event",
    alt: "Mokshaa Yoga event",
  },
  {
    id: 12,
    src: "/gallery/event-03.jpg",
    category: "Event",
    alt: "Mokshaa Yoga event",
  },

  {
    id: 13,
    src: "/gallery/community-01.jpg",
    category: "Community",
    alt: "Mokshaa Yoga community",
  },
  {
    id: 14,
    src: "/gallery/community-02.jpg",
    category: "Community",
    alt: "Mokshaa Yoga community",
  },
  {
    id: 15,
    src: "/gallery/community-03.jpg",
    category: "Community",
    alt: "Mokshaa Yoga community",
  },
  {
    id: 16,
    src: "/gallery/community-04.jpg",
    category: "Community",
    alt: "Mokshaa Yoga community",
  },

  // --- RETREAT (9 Photos) ---
  { id: 101, src: "/gallery/retreat-01.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 1" },
  { id: 102, src: "/gallery/retreat-02.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 2" },
  { id: 103, src: "/gallery/retreat-03.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 3" },
  { id: 104, src: "/gallery/retreat-04.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 4" },
  { id: 105, src: "/gallery/retreat-05.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 5" },
  { id: 106, src: "/gallery/retreat-06.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 6" },
  { id: 107, src: "/gallery/retreat-07.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 7" },
  { id: 108, src: "/gallery/retreat-08.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 8" },
  { id: 109, src: "/gallery/retreat-09.jpg", category: "Retreat", alt: "Mokshaa Yoga Retreat moment 9" },

  // --- KOREAN STUDENTS (6 Photos) ---
  { id: 201, src: "/gallery/korean-01.jpg", category: "Korean Students", alt: "Korean Student at Mokshaa Yoga 1" },
  { id: 202, src: "/gallery/korean-02.jpg", category: "Korean Students", alt: "Korean Student at Mokshaa Yoga 2" },
  { id: 203, src: "/gallery/korean-03.jpg", category: "Korean Students", alt: "Korean Student at Mokshaa Yoga 3" },
  { id: 204, src: "/gallery/korean-04.jpg", category: "Korean Students", alt: "Korean Student at Mokshaa Yoga 4" },
  { id: 205, src: "/gallery/korean-05.jpg", category: "Korean Students", alt: "Korean Student at Mokshaa Yoga 5" },
  { id: 206, src: "/gallery/korean-06.jpg", category: "Korean Students", alt: "Korean Student at Mokshaa Yoga 6" },
];

function Gallery() {
  usePageMeta(
    "Gallery — Mokshaa Yoga",
    "Explore moments from Mokshaa Yoga, including the studio, yoga practice, events, community, retreat and Korean students."
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((image) => image.category === activeCategory);

  const currentIndex = selectedImage
    ? filteredImages.findIndex((image) => image.id === selectedImage.id)
    : -1;

  const showPrevious = () => {
    if (currentIndex === -1) return;

    const previousIndex =
      currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;

    setSelectedImage(filteredImages[previousIndex]);
  };

  const showNext = () => {
    if (currentIndex === -1) return;

    const nextIndex =
      currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;

    setSelectedImage(filteredImages[nextIndex]);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, currentIndex, filteredImages]);

  return (
    <main className="bg-mokshaa-ivory">
      {/* Hero */}
      <section className="px-8 py-20 md:px-12 lg:px-16">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
          05 / In The Studio
        </p>

        <h1 className="mb-6 max-w-3xl font-mokshaa-serif text-5xl leading-tight md:text-6xl">
          Moments from
          <span className="italic"> Mokshaa.</span>
        </h1>

        <p className="max-w-xl text-lg leading-8 text-mokshaa-charcoal/70">
          A glimpse into the space, practice, experiences, retreats, students and community
          that make Mokshaa Yoga what it is.
        </p>
      </section>

      {/* Gallery */}
      <section className="px-8 pb-24 md:px-12 lg:px-16">
        {/* Filters */}
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-3 border-b border-mokshaa-charcoal/10 pb-6">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm transition-all duration-300 ${
                    active
                      ? "bg-mokshaa-charcoal text-white"
                      : "border border-mokshaa-charcoal/15 text-mokshaa-charcoal/70 hover:border-mokshaa-charcoal/40 hover:text-mokshaa-charcoal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Image Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((image, index) => (
            <Reveal
              key={image.id}
              delay={(index % 6) * 80}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(image)}
                className="group block w-full overflow-hidden rounded-2xl bg-mokshaa-charcoal/5 text-left"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-mokshaa-serif text-2xl">
              No images found.
            </p>
          </div>
        )}

        {/* Bottom Note */}
        <Reveal>
          <div className="mt-16 border-t border-mokshaa-charcoal/10 pt-8">
            <p className="max-w-xl text-sm leading-6 text-mokshaa-charcoal/60">
              More moments from Mokshaa Yoga will be added as our
              journey continues.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-mokshaa-charcoal/90 px-4 py-8 md:px-8"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition-colors duration-300 hover:bg-white/10 md:right-8 md:top-8"
          >
            ×
          </button>

          {/* Previous */}
          {filteredImages.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition-colors duration-300 hover:bg-white/10 md:left-8"
            >
              ←
            </button>
          )}

          {/* Image */}
          <div
            className="relative max-h-[85vh] max-w-6xl animate-[lightboxIn_0.3s_ease-out]"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              key={selectedImage.id}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <div className="mt-4 flex items-center justify-between gap-4 text-sm text-white/60">
              <span>{selectedImage.category}</span>

              <span>
                {currentIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </div>

          {/* Next */}
          {filteredImages.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-2xl text-white transition-colors duration-300 hover:bg-white/10 md:right-8"
            >
              →
            </button>
          )}
        </div>
      )}
    </main>
  );
}

export default Gallery;