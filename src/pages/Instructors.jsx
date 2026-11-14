import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

const instructors = [
  {
    name: "Maheswari Satheesh",
    role: "Yoga Acharya · Founder & Director",
    experience: "22+ years teaching experience",
    image: "/instructors/maheswari.jpg",
    photoAvailable: true,

    credentials: [
      "E-RYT 500 (Yoga Alliance, USA)",
      "YACEP — Continuing Education Provider",
      "TTC Yoga Siromani (2004)",
      "ATTC Yoga Acharya (2010)",
    ],

    focus: [
      "Traditional Hatha Yoga",
      "Therapeutic Yoga",
      "Pranayama & Meditation",
    ],

    bio:
      "With over two decades of experience in yoga, Maheswari brings a traditional and attentive approach to teaching. As the Founder & Director of Mokshaa Yoga, her practice focuses on helping students develop a deeper and more mindful relationship with yoga.",
  },

  {
    name: "Satheesh Santhanam",
    role: "Yoga Acharya · Co-Founder & Managing Director",
    experience: "20+ years teaching experience",
    image: "/instructors/satheesh.jpg",
    photoAvailable: true,

    credentials: [
      "E-RYT 500 (Yoga Alliance, USA)",
      "YACEP — Continuing Education Provider",
      "TTC Yoga Siromani (2008)",
      "ATTC Yoga Acharya (2010)",
      "Diploma in Yoga (2011) — Annamalai University",
    ],

    focus: [
      "Traditional Hatha Yoga",
      "Therapeutic Yoga",
      "Pranayama & Meditation",
    ],

    bio:
      "With over two decades of teaching experience, Satheesh brings a traditional approach to yoga with individual attention for students. As the Co-Founder & Managing Director of Mokshaa Yoga, he works with students through guided and personalised yoga practice.",
  },
];

function Instructors() {
  usePageMeta(
    "Our Yoga Teachers — Mokshaa Yoga",
    "Meet the Yoga Acharyas at Mokshaa Yoga in Neelankarai, Chennai."
  );

  return (
    <main className="bg-mokshaa-ivory">
      {/* HERO */}
      <section className="max-w-3xl px-8 py-20 md:px-12 lg:px-16">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
          04 / Learn With
        </p>

        <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
          Meet the people
          <span className="italic"> behind the practice.</span>
        </h1>

        <p className="max-w-2xl text-lg leading-8 text-mokshaa-charcoal/70">
          Learn from experienced yoga teachers who bring years of
          practice, teaching and individual attention to every student.
        </p>
      </section>

      {/* INSTRUCTOR PROFILES */}
      <section className="space-y-24 px-8 pb-24 md:px-12 lg:px-16">
        {instructors.map((instructor, index) => (
          <Reveal key={instructor.name} delay={index * 150}>
            <article
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                index % 2 === 1
                  ? "md:[&>*:first-child]:order-2"
                  : ""
              }`}
            >
              {/* PHOTO / PLACEHOLDER WITH IMAGE-FITTED OUTLINE */}
              <div className="mx-auto w-full max-w-xs aspect-[4/5] overflow-hidden rounded-2xl border border-mokshaa-charcoal/20 bg-mokshaa-charcoal/5 shadow-sm md:max-w-sm">
                {instructor.photoAvailable ? (
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="text-center">
                      <p className="font-mokshaa-serif text-2xl italic text-mokshaa-charcoal/40">
                        Mokshaa Yoga
                      </p>

                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/30">
                        Instructor Photo
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* CONTENT */}
              <div>
                <p className="mb-4 text-xs text-mokshaa-charcoal/40">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h2 className="mb-2 font-mokshaa-serif text-3xl md:text-4xl">
                  {instructor.name}
                </h2>

                <p className="text-sm text-mokshaa-charcoal/60">
                  {instructor.role}
                </p>

                <p className="mb-8 mt-1 text-sm text-mokshaa-charcoal/60">
                  {instructor.experience}
                </p>

                {/* BIO */}
                <p className="mb-8 max-w-xl leading-7 text-mokshaa-charcoal/70">
                  {instructor.bio}
                </p>

                {/* SPECIAL FOCUS */}
                <div className="mb-8">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50">
                    Areas of Focus
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {instructor.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-mokshaa-green/30 px-3 py-1 text-xs text-mokshaa-charcoal"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CREDENTIALS */}
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mokshaa-charcoal/50">
                    Credentials
                  </p>

                  <ul className="space-y-2 text-sm leading-6 text-mokshaa-charcoal/70">
                    {instructor.credentials.map((credential) => (
                      <li key={credential}>
                        <span className="mr-2 text-mokshaa-charcoal/40">
                          —
                        </span>
                        {credential}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* CTA (Wrapped in Reveal) */}
      <Reveal>
        <section className="bg-mokshaa-green px-8 py-20 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
            Begin Your Practice
          </p>

          <h2 className="mx-auto mb-6 max-w-2xl font-mokshaa-serif text-4xl md:text-5xl">
            Curious about
            <span className="italic"> yoga?</span>
          </h2>

          <p className="mx-auto mb-8 max-w-md text-sm leading-6 text-mokshaa-charcoal/70">
            Get in touch with Mokshaa Yoga to enquire about
            classes and trial sessions.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-mokshaa-charcoal px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            Enquire About a Trial →
          </Link>
        </section>
      </Reveal>
    </main>
  );
}

export default Instructors;