import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

function Home() {
  usePageMeta(
    "Mokshaa Yoga — Elevate your Inner world | Chennai",
    "Mokshaa Yoga in Neelankarai, Chennai. Explore yoga programmes, classes, teacher training, events and ways to begin your practice."
  );

  const reviews = [
    {
      name: "Prajita Nair",
      role: "Virtual Classes Student (UK)",
      text: "As I am based in UK, I joined virtual classes offered by Mokshaa Yoga. Following medical treatment for my spine, my primary goals were to rebuild muscle mass and regain strength.",
      time: "5 months ago",
    },
    {
      name: "Kristen Rudisill",
      role: "In-Person Student",
      text: "I love coming to Chennai so I can take in-person yoga classes at Mokshaa Yoga! The online option is good for when I’m not here. The masters are really knowledgeable and adjust the poses and exercises for different levels.",
      time: "a year ago",
    },
    {
      name: "Mona Priya",
      role: "Regular Practitioner",
      text: "Wonderful teachers and lovely atmosphere to learn yoga for lifetime. Got rid of my Allergic Rhinitis after doing regular Pranayama and reversed my thyroid levels.",
      time: "a year ago",
    },
    {
      name: "Shaik Sushma",
      role: "Student (4 months)",
      text: "I've been attending this yoga class for the past four months, and it has been an absolutely life-changing experience. Sir and Ma’am are incredibly experienced and dedicated.",
      time: "a year ago",
    },
    {
      name: "Senthil kumar",
      role: "Neelankarai Centre",
      text: "I recently started attending classes at this Mokshaa yoga center Neelankarai, and the experience has been incredible. The instructors are highly skilled and attentive.",
      time: "2 years ago",
    },
    {
      name: "Parul Sharma",
      role: "Student",
      text: "It has helped me improve mobility, flexibility and general wellbeing. The instructors are excellent teachers, highly experienced, skilled and helpful.",
      time: "a year ago",
    },
  ];

  return (
    <main className="bg-mokshaa-ivory overflow-hidden">
      {/* Pure CSS seamless marquee animation */}
      <style>{`
        @keyframes smoothMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-smooth-marquee {
          display: flex;
          width: max-content;
          animation: smoothMarquee 35s linear infinite;
        }
        .animate-smooth-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* =====================================================
          HERO SECTION WITH BRIGHT BACKGROUND VIDEO
      ====================================================== */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-8 py-24 md:px-12 lg:px-16 overflow-hidden">
        {/* Background Video & Lighter Overlay for Brightness */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover scale-105 brightness-110 contrast-105"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-mokshaa-charcoal/45 backdrop-blur-[1px]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl w-full mx-auto text-center md:text-left">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-green font-semibold">
            Mokshaa Yoga · Neelankarai, Chennai
          </p>

          <h1 className="mb-6 font-serif text-5xl leading-tight md:text-6xl text-white drop-shadow-md">
            Find your balance.
            <br />
            <span className="italic text-mokshaa-green">Calm your mind.</span>
          </h1>

          <p className="mb-8 max-w-xl text-white/90 text-base md:text-lg leading-relaxed mx-auto md:mx-0 drop-shadow">
            A welcoming space to explore yoga, movement, breath, and a more
            mindful way of living.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
            <Link
              to="/programs"
              className="inline-flex items-center rounded-full bg-mokshaa-green px-7 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Explore Programs →
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center rounded-full border border-white/40 px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20"
            >
              Discover Mokshaa
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          VALUE PROPS
      ====================================================== */}
      <section className="border-t border-mokshaa-charcoal/10 bg-white">
        <div className="grid md:grid-cols-3 md:divide-x md:divide-mokshaa-charcoal/10">
          {[
            {
              n: "01",
              title: "Practice with care",
              body: "A calm environment where your practice can develop at your own pace.",
            },
            {
              n: "02",
              title: "Learn with experience",
              body: "Guidance from experienced yoga teachers with a long-standing teaching practice.",
            },
            {
              n: "03",
              title: "Make space for yourself",
              body: "A practice that can become part of your everyday routine, both on and off the mat.",
            },
          ].map((item, index) => (
            <Reveal key={item.n} delay={index * 120}>
              <div className="border-b border-mokshaa-charcoal/10 p-8 last:border-b-0 md:border-b-0">
                <p className="mb-2 text-xs text-mokshaa-charcoal/40">
                  {item.n}
                </p>
                <h3 className="mb-2 font-serif text-xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-mokshaa-charcoal/70">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================================
          ABOUT PREVIEW
      ====================================================== */}
      <Reveal>
        <section className="relative border-t border-mokshaa-charcoal/10 py-24 px-8 md:px-12 lg:px-16 overflow-hidden">
          {/* Background Image & Dark Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/about-bg.jpg"
              alt="Mokshaa Yoga Studio"
              className="h-full w-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-mokshaa-charcoal/80 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-green">
              01 / The Studio
            </p>

            <h2 className="mb-4 font-serif text-4xl md:text-5xl text-white">
              A space for your
              <span className="italic text-mokshaa-green"> practice.</span>
            </h2>

            <p className="mb-6 max-w-xl leading-8 text-white/80 text-base md:text-lg">
              Mokshaa Yoga is guided by experienced teachers with decades of
              experience sharing yoga and its practices in a calm and serene environment.
            </p>

            <Link
              to="/about"
              className="inline-block text-sm text-mokshaa-green underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Discover our story →
            </Link>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          SEAMLESS SLIDING REVIEWS SECTION
      ====================================================== */}
      <Reveal>
        <section className="border-t border-mokshaa-charcoal/10 py-20 bg-white/30 overflow-hidden">
          <div className="mb-12 text-center px-8">
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
              Community Voices
            </p>
            <h2 className="font-serif text-4xl md:text-5xl">
              Words from our
              <span className="italic"> practitioners.</span>
            </h2>
          </div>

          {/* Sliding Cards Track */}
          <div className="relative w-full overflow-hidden">
            <div className="animate-smooth-marquee gap-6 px-3">
              {[...reviews, ...reviews].map((review, index) => (
                <div
                  key={index}
                  className="flex w-[320px] sm:w-[380px] flex-shrink-0 flex-col justify-between rounded-2xl border border-mokshaa-charcoal/10 bg-white p-6 shadow-sm transition-transform duration-300 hover:scale-[1.02]"
                >
                  <div>
                    {/* Stars */}
                    <div className="mb-4 flex text-mokshaa-green">
                      {"★★★★★".split("").map((star, i) => (
                        <span key={i} className="text-base">★</span>
                      ))}
                    </div>

                    <p className="mb-6 text-sm leading-6 text-mokshaa-charcoal/80 line-clamp-4">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="border-t border-mokshaa-charcoal/10 pt-4">
                    <p className="font-serif text-base font-medium text-mokshaa-charcoal">
                      {review.name}
                    </p>
                    <div className="flex items-center justify-between text-xs text-mokshaa-charcoal/50 mt-1">
                      <span className="truncate max-w-[200px]">{review.role}</span>
                      <span>{review.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          INSTRUCTORS PREVIEW
      ====================================================== */}
      <Reveal>
        <section className="border-t border-mokshaa-charcoal/10 px-8 py-20 md:px-12 lg:px-16">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
            02 / Learn With
          </p>

          <h2 className="mb-10 font-serif text-4xl">
            Meet the people behind
            <span className="italic"> Mokshaa.</span>
          </h2>

          <div className="grid max-w-3xl gap-6 md:grid-cols-2">
            <Reveal delay={0}>
              <div className="rounded-xl border border-mokshaa-charcoal/10 p-6 bg-white">
                <p className="mb-2 text-xs uppercase tracking-wider text-mokshaa-charcoal/40">
                  Founder & Director
                </p>
                <h3 className="mb-1 font-serif text-xl">
                  Maheswari Satheesh
                </h3>
                <p className="text-sm text-mokshaa-charcoal/60">
                  E-RYT 500 · YACEP · Yoga Acharya
                </p>
                <p className="mt-4 text-sm leading-6 text-mokshaa-charcoal/70">
                  Over 22 years of experience teaching and sharing yoga.
                </p>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="rounded-xl border border-mokshaa-charcoal/10 p-6 bg-white">
                <p className="mb-2 text-xs uppercase tracking-wider text-mokshaa-charcoal/40">
                  Co-Founder & Managing Director
                </p>
                <h3 className="mb-1 font-serif text-xl">
                  Satheesh Santhanam
                </h3>
                <p className="text-sm text-mokshaa-charcoal/60">
                  E-RYT 500 · YACEP · Yoga Acharya
                </p>
                <p className="mt-4 text-sm leading-6 text-mokshaa-charcoal/70">
                  Over 20 years of experience teaching and sharing yoga.
                </p>
              </div>
            </Reveal>
          </div>

          <Link
            to="/instructors"
            className="mt-8 inline-block text-sm text-mokshaa-charcoal underline underline-offset-4"
          >
            Meet the full team →
          </Link>
        </section>
      </Reveal>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}
      <Reveal>
        <section className="bg-mokshaa-green px-8 py-20 text-center">
          <h2 className="mx-auto mb-6 max-w-2xl font-serif text-4xl md:text-5xl">
            Begin your
            <span className="italic"> journey.</span>
          </h2>

          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-mokshaa-green px-7 py-3 text-sm font-medium text-mokshaa-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            Get in Touch
          </Link>
        </section>
      </Reveal>
    </main>
  );
}

export default Home;