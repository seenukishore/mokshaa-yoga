import { useEffect, useState } from "react";

function Splash({ onEnter }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const logoTimer = setTimeout(() => setStage(1), 200);
    const verseTimer = setTimeout(() => setStage(2), 600);
    const buttonTimer = setTimeout(() => setStage(3), 1800);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(verseTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  const handleEnter = () => {
    setStage(4);

    setTimeout(() => {
      onEnter();
    }, 800);
  };

  const verseLines = [
    "தன்னை அறியத் தனக்கொரு கேடில்லை",
    "தன்னை அறியாமல் தானே கெடுகின்றான்",
    "தன்னை அறியும் அறிவை அறிந்தபின்",
    "தன்னையே அர்ச்சிக்கத் தானிருந்தானே.",
  ];

  return (
    <div
      className={`fixed inset-0 z-[100] flex h-screen w-screen items-center justify-center overflow-hidden bg-mokshaa-charcoal px-4 py-2 transition-all duration-[800ms] ease-out ${
        stage === 4
          ? "pointer-events-none opacity-0 scale-105"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/splash-bg.jpg"
          alt="Yoga Background"
          loading="eager"
          className="h-full w-full object-cover scale-105 animate-[imageFade_1.5s_ease-out]"
        />
        <div className="absolute inset-0 bg-mokshaa-charcoal/80 backdrop-blur-[2px]" />
      </div>

      {/* Ambient background glow accents */}
      <div
        className={`absolute -right-20 -top-20 z-0 h-80 w-80 rounded-full bg-mokshaa-green blur-[100px] transition-opacity duration-[1200ms] ${
          stage >= 1 ? "opacity-20" : "opacity-0"
        }`}
      />

      <div
        className={`absolute -bottom-20 -left-20 z-0 h-80 w-80 rounded-full bg-mokshaa-red blur-[100px] transition-opacity duration-[1400ms] ${
          stage >= 1 ? "opacity-15" : "opacity-0"
        }`}
      />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-xl text-center my-auto">

        {/* Logo (Increased size) */}
        <div
          className={`transition-all duration-1000 ${
            stage >= 1
              ? "scale-100 opacity-100"
              : "scale-90 opacity-0"
          }`}
        >
          <img
            src="/logo.png"
            alt="Mokshaa Yoga"
            loading="eager"
            className="mx-auto mb-4 h-64 w-64 object-contain md:h-72 md:w-72 drop-shadow-md"
          />
        </div>

        {/* Tamil Verse */}
        <div
          className={`mx-auto mt-2 max-w-md transition-all duration-[1400ms] ${
            stage >= 2
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          {/* Decorative top line */}
          <div className="mx-auto mb-2 flex items-center justify-center gap-3">
            <span
              className={`h-px bg-mokshaa-green/40 transition-all duration-[1200ms] ${
                stage >= 2 ? "w-8" : "w-0"
              }`}
            />

            <span
              className={`h-1.5 w-1.5 rotate-45 bg-mokshaa-green transition-all duration-700 ${
                stage >= 2 ? "scale-100 opacity-100" : "scale-0 opacity-0"
              }`}
            />

            <span
              className={`h-px bg-mokshaa-green/40 transition-all duration-[1200ms] ${
                stage >= 2 ? "w-8" : "w-0"
              }`}
            />
          </div>

          {/* Verse container */}
          <div className="border-y border-white/10 px-4 py-3 md:px-5 md:py-3.5 bg-black/20 backdrop-blur-sm rounded-xl">

            {/* Individual verse lines */}
            <div className="space-y-0.5">
              {verseLines.map((line, index) => (
                <p
                  key={line}
                  className={`font-serif text-[13px] leading-5 text-white/90 transition-all duration-[1000ms] ease-out md:text-sm md:leading-6 ${
                    stage >= 2
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-3 opacity-0 blur-[3px]"
                  }`}
                  style={{
                    transitionDelay:
                      stage >= 2
                        ? `${index * 180}ms`
                        : "0ms",
                  }}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Author */}
            <div
              className={`mt-2 flex items-center justify-center gap-3 transition-all duration-1000 ${
                stage >= 2
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
              style={{
                transitionDelay: stage >= 2 ? "850ms" : "0ms",
              }}
            >
              <span className="h-px w-3 bg-mokshaa-green/40" />

              <p className="text-[10px] tracking-[0.12em] text-mokshaa-green md:text-xs font-medium">
                — மகான் திருமூலர்
              </p>

              <span className="h-px w-3 bg-mokshaa-green/40" />
            </div>
          </div>
        </div>

        {/* Enter button */}
        <div
          className={`mt-4 transition-all duration-700 ${
            stage >= 3
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={handleEnter}
            className="rounded-full bg-mokshaa-green px-6 py-2 text-xs font-medium text-mokshaa-charcoal shadow-lg transition-transform duration-300 hover:scale-105 md:text-sm"
          >
            Enter the studio →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Splash;