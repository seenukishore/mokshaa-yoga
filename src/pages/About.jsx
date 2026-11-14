import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import Reveal from "../components/Reveal";

function About() {
  usePageMeta(
    "About Mokshaa Yoga — Neelankarai, Chennai",
    "Learn about Mokshaa Yoga in Neelankarai, Chennai, its approach to yoga and its experienced Yoga Acharyas."
  );

  return (
    <main className="bg-mokshaa-ivory">
      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="max-w-4xl px-8 py-20 md:px-12 lg:px-16">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
            02 / The Studio
          </p>

          <h1 className="mb-6 font-mokshaa-serif text-5xl leading-tight md:text-6xl">
            Discover the
            <span className="italic"> Mokshaa journey.</span>
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-mokshaa-charcoal/70">
            A welcoming space to explore yoga, movement, breath,
            mindfulness, and a deeper connection with yourself.
          </p>
        </Reveal>
      </section>

      {/* =====================================================
          HIGHLIGHTS (Staggered Reveal)
      ====================================================== */}
      <section className="border-y border-mokshaa-charcoal/10 px-8 py-12 md:px-12 lg:px-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          {[
            { stat: "20+", label: "Years of teaching experience" },
            { stat: "2", label: "Yoga Acharyas" },
            { stat: "Chennai", label: "Neelankarai studio" },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 120}>
              <div className="transition-transform duration-500 hover:translate-y-[-2px]">
                <p className="mb-2 font-mokshaa-serif text-4xl text-mokshaa-charcoal">
                  {item.stat}
                </p>
                <p className="text-xs leading-5 text-mokshaa-charcoal/60">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE (Centered Story with Background Image)
      ====================================================== */}
      <Reveal>
        <section className="relative px-8 py-24 text-center md:px-12 lg:px-16 overflow-hidden">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/yoga-meditation.jpg"
              alt="Mokshaa Yoga Studio Background"
              className="h-full w-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-mokshaa-charcoal/85 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-green">
              Who We Are
            </p>

            <h2 className="mb-8 font-mokshaa-serif text-4xl text-white md:text-5xl">
              More than a
              <span className="italic text-mokshaa-green"> practice.</span>
            </h2>

            <div className="space-y-6">
              <Reveal delay={100}>
                <p className="text-base leading-8 text-white/80 transition-colors duration-300 hover:text-white">
                  Mokshaa Yoga is a professionally established yoga and wellness centre 
                  based in Neelankarai, Chennai, dedicated to preserving, practising, and 
                  promoting the authentic principles of yoga. With a strong foundation in 
                  traditional yogic teachings, the centre aims to make yoga accessible and 
                  meaningful to people of all ages, abilities, and backgrounds.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p className="text-base leading-8 text-white/80 transition-colors duration-300 hover:text-white">
                  We believe that yoga is not merely a form of physical exercise, but a 
                  holistic discipline that integrates body, breath, mind, and awareness. 
                  Through regular classes, specialised wellness programmes, and teacher 
                  development, Mokshaa Yoga strives to create a supportive community 
                  contributing to a healthier, balanced, and more mindful way of life.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <p className="text-base leading-8 text-white/80 transition-colors duration-300 hover:text-white">
                  Guided by experienced Yoga Acharyas, the studio combines traditional 
                  yogic wisdom with a practical approach suited to contemporary lifestyles, 
                  ensuring safe, proper alignment and personalized attention for every student.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          PHILOSOPHY (With Pulse Glow Animation)
      ====================================================== */}
      <Reveal>
        <section className="bg-mokshaa-charcoal px-8 py-20 text-white md:px-12 lg:px-16">
          <p className="mb-10 text-center text-xs uppercase tracking-[0.25em] text-white/50">
            Our Philosophy
          </p>

          <div className="mx-auto grid max-w-4xl gap-12 text-center md:grid-cols-3">
            {[
              { title: "Love", desc: "A practice rooted in care, acceptance, and connection." },
              { title: "Compassion", desc: "Meeting yourself and others with patience and understanding." },
              { title: "Self Realization", desc: "Using practice as a path towards greater awareness and inner understanding." },
            ].map((phil, idx) => (
              <Reveal key={phil.title} delay={idx * 150}>
                <div className="group rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1">
                  <div className="mx-auto mb-5 h-3 w-3 rounded-full bg-mokshaa-green shadow-[0_0_12px_rgba(163,230,53,0.6)] transition-transform duration-300 group-hover:scale-125" />

                  <h3 className="mb-3 font-mokshaa-serif text-2xl">
                    {phil.title}
                  </h3>

                  <p className="text-sm leading-6 text-white/60">
                    {phil.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* =====================================================
          OUR TEACHERS
      ====================================================== */}
      <section className="px-8 py-20 md:px-12 lg:px-16">
        <Reveal>
          <div className="mb-10">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
              The Teachers
            </p>

            <h2 className="font-mokshaa-serif text-4xl">
              Guided by
              <span className="italic"> experience.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Maheswari */}
          <Reveal delay={0}>
            <div className="rounded-2xl border border-mokshaa-charcoal/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
              <p className="mb-3 text-xs uppercase tracking-wider text-mokshaa-charcoal/40">
                Founder & Director
              </p>

              <h3 className="font-mokshaa-serif text-2xl">
                Maheswari Satheesh
              </h3>

              <p className="mt-2 text-sm text-mokshaa-charcoal/60">
                E-RYT 500 · YACEP · Yoga Acharya
              </p>

              <p className="mt-5 text-sm leading-6 text-mokshaa-charcoal/70">
                Experienced yoga teacher with more than two decades
                of teaching experience.
              </p>
            </div>
          </Reveal>

          {/* Satheesh */}
          <Reveal delay={150}>
            <div className="nested-card rounded-2xl border border-mokshaa-charcoal/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
              <p className="mb-3 text-xs uppercase tracking-wider text-mokshaa-charcoal/40">
                Co-Founder & Managing Director
              </p>

              <h3 className="font-mokshaa-serif text-2xl">
                Satheesh Santhanam
              </h3>

              <p className="mt-2 text-sm text-mokshaa-charcoal/60">
                E-RYT 500 · YACEP · Yoga Acharya
              </p>

              <p className="mt-5 text-sm leading-6 text-mokshaa-charcoal/70">
                Experienced yoga teacher with more than two decades
                of teaching experience.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <Link
            to="/instructors"
            className="mt-8 inline-block text-sm underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
          >
            Meet our instructors →
          </Link>
        </Reveal>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <Reveal>
        <section className="bg-mokshaa-green px-8 py-20 text-center">
          <h2 className="mx-auto mb-6 max-w-2xl font-mokshaa-serif text-4xl md:text-5xl">
            Begin your
            <span className="italic"> journey.</span>
          </h2>

          <Link
            to="/contact"
            className="inline-block rounded-full bg-mokshaa-charcoal px-8 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            Get in Touch
          </Link>
        </section>
      </Reveal>
    </main>
  );
}

export default About;