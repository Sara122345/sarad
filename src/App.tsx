import { motion, useScroll, useTransform } from "motion/react";
import { 
  Music, 
  Camera, 
  BookOpen, 
  MapPin, 
  ArrowUpRight, 
  Instagram, 
  Mail, 
  Linkedin,
  Heart,
  Sparkles,
  Stethoscope
} from "lucide-react";
import { useRef, ReactNode } from "react";

const SectionTitle = ({ children, number }: { children: ReactNode; number: string }) => (
  <div className="flex items-baseline gap-4 mb-12">
    <span className="font-mono text-xs opacity-40 uppercase tracking-widest">{number}</span>
    <h2 className="font-serif italic text-4xl md:text-6xl">{children}</h2>
  </div>
);

const HobbyCard = ({ icon: Icon, title, description, color }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40 ${color}`} />
    <Icon className="w-8 h-8 mb-6 text-white/60 group-hover:text-white transition-colors" />
    <h3 className="text-xl font-medium mb-3">{title}</h3>
    <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">{description}</p>
  </motion.div>
);

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  return (
    <div ref={containerRef} className="min-h-screen font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-between items-center mix-blend-difference">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-serif italic text-2xl"
        >
          S.D.
        </motion.span>
        <div className="flex gap-8 text-xs uppercase tracking-[0.2em] font-medium">
          <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
          <a href="#hobbies" className="hover:opacity-50 transition-opacity">Hobbies</a>
          <a href="#contact" className="hover:opacity-50 transition-opacity">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-20 overflow-hidden">
        <motion.div style={{ opacity, scale }} className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] opacity-40 mb-4 block">
              Jai Hind College • FYBDS
            </span>
            <h1 className="text-[12vw] md:text-[10vw] font-serif leading-[0.85] tracking-tighter mb-8">
              Sara <br />
              <span className="italic ml-[10vw]">Dixit</span>
            </h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-md text-lg md:text-xl font-light leading-relaxed"
          >
            Aspiring dental surgeon, creative soul, and a student of life. 
            Finding beauty in the intersection of science and art.
          </motion.div>
        </motion.div>

        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
          <span className="font-mono text-[10px] uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 md:px-20 max-w-7xl mx-auto">
        <SectionTitle number="01">The Journey</SectionTitle>
        <div className="grid md:grid-cols-2 gap-20 items-start">
          <div className="space-y-8">
            <p className="text-2xl md:text-3xl font-light leading-snug">
              Currently navigating my first year of <span className="font-serif italic">Bachelor of Dental Surgery</span> at the prestigious Jai Hind College.
            </p>
            <p className="text-white/50 leading-relaxed">
              My academic path is driven by a fascination with human anatomy and the precision of dental science. Beyond the clinics and textbooks, I believe in a holistic approach to life—where the discipline of medicine meets the freedom of creative expression.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                <Stethoscope className="w-4 h-4" />
                <span>Dental Surgery</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white/5 group">
            <img 
              src="https://picsum.photos/seed/dentist/800/1000" 
              alt="Aesthetic workspace" 
              className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <span className="font-mono text-xs uppercase tracking-widest opacity-60">Academic Focus</span>
              <h4 className="text-xl font-serif italic">Clinical Excellence</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-32 px-6 md:px-20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle number="02">Interests</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <HobbyCard 
              icon={Music}
              title="Singing"
              description="Melodies that speak when words fail. Exploring various genres from classical to contemporary."
              color="bg-blue-500"
            />
            <HobbyCard 
              icon={Sparkles}
              title="Dancing"
              description="Rhythm in motion. A way to express energy and find balance through movement."
              color="bg-purple-500"
            />
            <HobbyCard 
              icon={BookOpen}
              title="Journaling"
              description="Capturing thoughts, dreams, and the quiet moments of life on paper."
              color="bg-emerald-500"
            />
            <HobbyCard 
              icon={Camera}
              title="Exploring"
              description="Wandering through new streets and cultures, finding inspiration in the unknown."
              color="bg-orange-500"
            />
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 px-6 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-7xl font-serif italic mb-8 max-w-4xl mx-auto leading-tight">
            "Crafting smiles, <br /> 
            <span className="text-stroke">one dream at a time.</span>"
          </h2>
          <div className="flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <Heart key={i} className="w-4 h-4 text-white/20" />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="py-20 px-6 md:px-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-serif italic">Let's connect.</h2>
            <p className="text-white/40 max-w-sm">
              Open for collaborations, creative projects, or just a friendly chat about dentistry and art.
            </p>
            <div className="flex gap-6">
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:sara@example.com" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">Navigation</span>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Home</a></li>
                <li><a href="#about" className="hover:opacity-50 transition-opacity">About</a></li>
                <li><a href="#hobbies" className="hover:opacity-50 transition-opacity">Hobbies</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">Location</span>
              <p className="text-sm">
                Jai Hind College<br />
                Mumbai, India
              </p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest opacity-30">
          <span>© 2024 Sara Dixit</span>
          <span>Built with passion</span>
        </div>
      </footer>
    </div>
  );
}
