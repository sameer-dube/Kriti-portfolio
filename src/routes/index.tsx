import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import heroImg from "@/assets/hero.png.jpeg";
import kriti2Img from "@/assets/kriti2.jpeg";
import kriti3Img from "@/assets/kriti3.jpeg";
import kriti4Img from "@/assets/kriti4.jpeg";
import kriti5Img from "@/assets/kriti5.jpeg";
import kriti6Img from "@/assets/kriti6.jpeg";
import kriti7Img from "@/assets/kriti7.jpeg";
import kriti8Img from "@/assets/kriti8.jpeg";
import kriti9Img from "@/assets/kriti9.jpeg";
import kriti10Img from "@/assets/kriti10.jpeg";
import kriti11Img from "@/assets/kriti11.jpeg";
import kriti12Img from "@/assets/kriti12.jpeg";
import kriti13Img from "@/assets/kriti13.jpeg";
import kriti14Img from "@/assets/kriti14.jpeg";
import kriti15Img from "@/assets/kriti15.jpeg";
import kriti16Img from "@/assets/kriti16.jpeg";
import kriti17Img from "@/assets/kriti17.jpeg";
import kriti18Img from "@/assets/kriti18.jpeg";
import meher1Img from "@/assets/meher1.jpeg";
import meher2Img from "@/assets/meher2.jpeg";
import meher3Img from "@/assets/meher3.jpeg";
const heroAsset = { url: heroImg };
import AnimatedContent from "@/components/animations/AnimatedContent";
import ClickSpark from "@/components/animations/ClickSpark";
import Ribbons from "@/components/animations/Ribbons";
import PixelTransition from "@/components/animations/PixelTransition";
import CircularGallery from "@/components/animations/CircularGallery";
import InfiniteMenu from "@/components/animations/InfiniteMenu";
import InfiniteMenuSphere from "@/components/animations/InfiniteMenuSphere";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAME = "Kriti";

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const galleryItems = [
    { image: kriti2Img, text: "Sunshine" },
    { image: kriti3Img, text: "Chaos" },
    { image: kriti4Img, text: "Bloom" },
    { image: kriti5Img, text: "Joy" },
    { image: kriti6Img, text: "Vibe" },
    { image: kriti7Img, text: "Glow" },
    { image: kriti8Img, text: "Sparkle" },
    { image: kriti9Img, text: "Aura" },
    { image: kriti10Img, text: "Serenity" },
    { image: kriti11Img, text: "Drama" },
    { image: kriti12Img, text: "Radiance" },
    { image: kriti13Img, text: "Dreamer" },
  ];

  return (
    <ClickSpark sparkColor="#c98b6b">
      <main className="relative bg-background text-foreground overflow-x-hidden">
        {/* ============ HERO ============ */}
        <section
          ref={heroRef}
          className="relative h-screen w-full overflow-hidden"
        >
          {/* Blurred background image */}
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            className="absolute inset-0"
          >
            <img
              src={heroAsset.url}
              alt={`${NAME} in a garden`}
              className="h-full w-full object-cover"
              style={{ filter: "blur(6px) brightness(0.85)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/80" />
          </motion.div>

          {/* Ribbons */}
          <Ribbons />

          {/* Nav */}
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={mounted ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
          >
            <span className="font-display text-2xl italic text-primary-foreground drop-shadow-md">
              {NAME[0]}.
            </span>
            <div className="hidden md:flex items-center gap-8 text-sm tracking-wider uppercase text-primary-foreground/90 drop-shadow">
              <a href="#story" className="hover:text-accent transition">Story</a>
              <a href="#moments" className="hover:text-accent transition">Moments</a>
              <a href="#gallery" className="hover:text-accent transition">Gallery</a>
              <a href="#note" className="hover:text-accent transition">A Note</a>
            </div>
          </motion.nav>

          {/* Hero title */}
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-primary-foreground/90 uppercase tracking-[0.4em] text-xs md:text-sm drop-shadow"
            >
              A portrait in motion
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[18vw] md:text-[12rem] leading-none italic text-primary-foreground mt-4 drop-shadow-2xl"
            >
              {NAME}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.2 }}
              className="max-w-lg text-primary-foreground/90 text-base md:text-lg font-light mt-6 drop-shadow"
            >
              Somewhere between a garden and a smile - this is a tiny tribute to the girl who is 90% drama, 10% chaos, and somehow still my favorite person.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.6 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary-foreground/80 text-xs tracking-widest uppercase"
            >
              <div className="flex flex-col items-center gap-2">
                <span>Scroll</span>
                <span className="w-px h-10 bg-primary-foreground/60 animate-pulse" />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ============ STORY ============ */}
        <section id="story" className="relative py-32 px-6 md:px-16">
          <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-center">
            <AnimatedContent className="md:col-span-7" x={-40}>
              {/*<p className="uppercase tracking-[0.3em] text-xs text-accent-foreground/80 mb-6">
                Chapter one
              </p>*/}
              <h2 className="font-display italic text-5xl md:text-7xl leading-tight text-primary mb-8">
                to my best friend, Kriti.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                my favorite problem: thanks for being the human version of a notification I can never turn off.
                She's a little crazy, but that's exactly what makes her so wonderful. She tells me everything, and somehow I never get tired of listening.
              </p>
            </AnimatedContent>

            <AnimatedContent className="md:col-span-5" delay={0.2} x={40}>
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/30 rounded-3xl blur-2xl" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={kriti2Img}
                    alt={NAME}
                    className="w-full h-[520px] object-cover"
                  />
                </div>
              </div>
            </AnimatedContent>
          </div>
        </section>

        {/* ============ INFINITE MENU MARQUEE ============ 
        <section className="relative py-16 border-y border-border/60 bg-secondary/40">
          <InfiniteMenu
            items={["grace", "sunlight", "frangipani", "warmth", "laughter", "kindness"]}
            speed={50}
          />
        </section>*/}

        {/* ============ MOMENTS / PIXEL TRANSITION ============ */}
        <section id="moments" className="py-32 px-6 md:px-16">
          <div className="max-w-6xl mx-auto">
            <AnimatedContent>
              {/*<p className="uppercase tracking-[0.3em] text-xs text-accent-foreground/80 mb-4 text-center">
                Chapter two
              </p>*/}
              <h2 className="font-display italic text-5xl md:text-7xl text-primary text-center mb-4">
                Moments, mid-bloom.
              </h2>
              <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16">
                Hover a card. Watch it dissolve into another version of the same
                afternoon.
              </p>
            </AnimatedContent>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  title: "Double trouble", 
                  sub: "The best kind", 
                  image: meher1Img,
                  hoverMessage: "Two peas in a pod, always causing beautiful chaos together."
                },
                { 
                  title: "Inside jokes", 
                  sub: "Never ending", 
                  image: meher3Img,
                  hoverMessage: "That look when we both know exactly what the other is thinking."
                },
                { 
                  title: "Better together", 
                  sub: "Always", 
                  image: meher2Img,
                  hoverMessage: "Some memories are just better when they're shared."
                },
              ].map((m, i) => (
                <AnimatedContent key={i} delay={i * 0.15}>
                  <div className="rounded-2xl overflow-hidden bg-card shadow-lg border border-border/50">
                    <PixelTransition
                      firstContent={
                        <img
                          src={m.image}
                          alt={m.title}
                          className="w-full h-full object-cover"
                        />
                      }
                      secondContent={
                        <div className="w-full h-full flex flex-col items-center justify-center bg-primary text-primary-foreground p-6 text-center">
                          <p className="text-xs uppercase tracking-widest opacity-70 mb-2">
                            {m.title}
                          </p>
                          <p className="font-display italic text-xl md:text-2xl mt-2 leading-snug">
                            {m.hoverMessage}
                          </p>
                        </div>
                      }
                      gridSize={12}
                      pixelColor="oklch(0.42 0.09 40)"
                      aspectRatio="120%"
                    />
                    <div className="p-5">
                      <p className="font-display italic text-2xl text-primary">
                        {m.title}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {m.sub}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CIRCULAR GALLERY ============ */}
        <section id="gallery" className="relative py-32 bg-primary text-primary-foreground overflow-hidden">
          <AnimatedContent>
            <p className="uppercase tracking-[0.3em] text-xs text-accent mb-4 text-center">
              Chapter three
            </p>
            <h2 className="font-display italic text-5xl md:text-7xl text-center mb-4">
              A carousel of afternoons.
            </h2>
            <p className="text-center text-primary-foreground/70 max-w-xl mx-auto mb-12 px-6">
              Drag it, or let it drift.
            </p>
          </AnimatedContent>
          <div style={{ height: '600px', position: 'relative' }}>
            <CircularGallery
              items={galleryItems}
              bend={3}
              textColor="#ffffff"
              borderRadius={0.05}
              scrollEase={0.02}
              fontUrl="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap"
              font="bold 30px Orbitron"
            />
          </div>
        </section>

        {/* ============ NOTE ============ */}
        <section id="note" className="relative py-40 px-6 md:px-16 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <Ribbons colors={["#c98b6b", "#e8bda3", "#f5d4bd"]} />
          </div>
          <div className="relative max-w-3xl mx-auto text-center">
            <AnimatedContent>
              <p className="uppercase tracking-[0.3em] text-xs text-accent-foreground/80 mb-6">
                A small note
              </p>
              <blockquote className="font-display italic text-4xl md:text-6xl leading-[1.1] text-primary">
                “To the friend who turns the ordinary into something worth
                remembering — thank you for existing so beautifully.”
              </blockquote>
              <p className="mt-10 text-sm tracking-[0.3em] uppercase text-muted-foreground">
                — with love, always
              </p>
            </AnimatedContent>
          </div>
        </section>

        {/* ============ INFINITE MENU SPHERE ============ */}
        <section className="relative py-32 bg-background border-t border-border/60 overflow-hidden">
          <div className="max-w-6xl mx-auto mb-16 text-center">
            <AnimatedContent>
              <p className="uppercase tracking-[0.3em] text-xs text-accent-foreground/80 mb-4 text-center">
                Memories
              </p>
              <h2 className="font-display italic text-5xl md:text-7xl text-primary text-center">
                A closer look.
              </h2>
            </AnimatedContent>
          </div>
          <div style={{ height: '750px', position: 'relative' }}>
            <InfiniteMenuSphere items={[
              { image: heroImg, link: '#', title: 'Grace', description: 'Just her being effortlessly her.' },
              { image: kriti2Img, link: '#', title: 'Sunshine', description: 'A smile that rivals the sun.' },
              { image: kriti3Img, link: '#', title: 'Chaos', description: 'The calm before the beautiful chaos.' },
              { image: kriti4Img, link: '#', title: 'Bloom', description: 'Blooming brighter every day.' },
              { image: kriti5Img, link: '#', title: 'Joy', description: 'Pure, unadulterated joy.' },
              { image: kriti6Img, link: '#', title: 'Vibe', description: 'Main character energy always.' },
              { image: kriti7Img, link: '#', title: 'Glow', description: 'That golden hour glow, but it\'s just her.' },
              { image: kriti8Img, link: '#', title: 'Sparkle', description: 'Eyes holding a million tiny stars.' },
              { image: kriti9Img, link: '#', title: 'Aura', description: 'An aura that draws you right in.' },
              { image: kriti10Img, link: '#', title: 'Serenity', description: 'A rare quiet moment.' },
              { image: kriti11Img, link: '#', title: 'Drama', description: 'Queen of the theatrical sigh.' },
              { image: kriti12Img, link: '#', title: 'Radiance', description: 'Lighting up the whole room.' },
              { image: kriti13Img, link: '#', title: 'Dreamer', description: 'Lost in her own beautiful world.' },
              { image: kriti14Img, link: '#', title: 'Spirit', description: 'A spirit that cannot be contained.' },
              { image: kriti15Img, link: '#', title: 'Magic', description: 'Leaving a little magic wherever she goes.' },
              { image: kriti16Img, link: '#', title: 'Charm', description: 'Impossible to say no to.' },
              { image: kriti17Img, link: '#', title: 'Muse', description: 'A walking piece of art.' },
              { image: kriti18Img, link: '#', title: 'Wildflower', description: 'Growing beautifully, wherever she blooms.' },
              { image: meher1Img, link: '#', title: 'Bond', description: 'Double the trouble, double the fun.' },
              { image: meher2Img, link: '#', title: 'Together', description: 'Moments made better shared.' },
              { image: meher3Img, link: '#', title: 'Laughter', description: 'Inside jokes that never end.' },
            ]} />
          </div>
        </section>

        <footer className="py-10 text-center text-xs text-muted-foreground tracking-widest uppercase border-t border-border/60">
          Made with warmth · {new Date().getFullYear()}
        </footer>
      </main>
    </ClickSpark>
  );
}
