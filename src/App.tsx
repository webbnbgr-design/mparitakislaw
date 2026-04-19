import { motion } from "motion/react";
import { 
  Scale, 
  Shield, 
  BookOpen, 
  MapPin, 
  Phone, 
  Star, 
  Award,
  ChevronRight,
  Clock,
  ExternalLink,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const practiceAreas = [
  {
    title: "Ποινικό Δίκαιο",
    description: "Εξειδικευμένη υπεράσπιση σε κάθε στάδιο της ποινικής διαδικασίας. Κακουργήματα, πλημμελήματα και οικονομικό έγκλημα.",
    icon: <Shield className="w-8 h-8" />,
    featured: true
  },
  {
    title: "Αστικό Δίκαιο",
    description: "Διαφορές ακινήτων, οικογενειακό δίκαιο, διαζύγια και κληρονομικές υποθέσεις με απόλυτη εχεμύθεια.",
    icon: <Scale className="w-8 h-8" />,
    featured: false
  },
  {
    title: "Εμπορικό Δίκαιο",
    description: "Νομική υποστήριξη επιχειρήσεων, συμβάσεις και επίλυση εμπορικών διαφορών.",
    icon: <Award className="w-8 h-8" />,
    featured: false
  },
  {
    title: "Τροχαία Ατυχήματα",
    description: "Διεκδίκηση αποζημιώσεων από τροχαία ατυχήματα και ασφαλιστικές διαφορές.",
    icon: <Clock className="w-8 h-8" />,
    featured: false
  }
];

const stats = [
  { label: "Θετικές Κριτικές", value: "153+", icon: <Star className="fill-legal-gold text-legal-gold" /> },
  { label: "Δείκτης Ικανοποίησης", value: "9.1/10", icon: <Award className="text-legal-gold" /> },
  { label: "Αξιολόγηση Google", value: "5.0/5.0", icon: <Star className="fill-legal-gold text-legal-gold" /> },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-legal-gold selection:text-white bg-legal-bg text-legal-text grid-pattern">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled ? "bg-legal-bg/95 backdrop-blur-md py-4 shadow-2xl border-legal-border" : "bg-transparent py-6 border-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-tighter font-bold text-legal-gold uppercase leading-none">Κ. ΜΠΑΡΙΤΑΚΗΣ</span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-legal-muted">ΔΙΚΗΓΟΡΙΚΟ ΓΡΑΦΕΙΟ</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {["Αρχική", "Βιογραφικό", "Τομείς Δικαίου", "Μαρτυρίες", "Επικοινωνία"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`} 
                className="text-[11px] uppercase tracking-[0.2em] font-medium text-legal-muted transition-colors hover:text-legal-gold"
              >
                {item}
              </a>
            ))}
            <a 
              href="tel:+306978196825" 
              className="px-6 py-2 border border-legal-gold text-[10px] font-bold tracking-[0.2em] uppercase text-legal-gold hover:bg-legal-gold hover:text-legal-bg transition-all"
            >
              ΚΛΗΣΗ
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-legal-gold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-legal-bg border-b border-legal-border p-8 flex flex-col gap-6 md:hidden"
          >
            {["Αρχική", "Βιογραφικό", "Τομείς Δικαίου", "Μαρτυρίες", "Επικοινωνία"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`} 
                className="text-legal-text text-lg font-serif border-b border-legal-border pb-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="αρχική" className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="line-decor" />
            <h1 className="text-6xl md:text-8xl font-serif text-legal-text leading-[1.1] mb-8">
              <span className="text-legal-gold italic">Επιστημονική</span> <br /> 
              Εξειδίκευση, <br />
              Μάχη για τη <br />
              <span className="text-legal-gold font-bold">Δικαιοσύνη.</span>
            </h1>
            <p className="text-legal-muted text-lg max-w-lg mb-10 leading-relaxed font-light">
              Με μεταπτυχιακές σπουδές (LLM) στο Ποινικό Δίκαιο, προσφέρουμε στρατηγική υπεράσπιση και απόλυτη αφοσίωση σε κάθε υπόθεση. Η φήμη μας χτίζεται πάνω στην ακεραιότητα και το αποτέλεσμα.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#επικοινωνία" className="bg-legal-gold text-legal-bg px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white transition-all text-center">
                Κλείστε Ραντεβού
              </a>
              <a href="tel:+306978196825" className="border border-legal-gold text-legal-gold px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-legal-gold hover:text-legal-bg transition-all text-center">
                Άμεση Επικοινωνία
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative"
          >
            <div className="bg-legal-card border-l-4 border-legal-gold p-12 shadow-2xl space-y-8">
              <div>
                <div className="text-6xl font-serif text-legal-gold font-bold mb-1 italic">9.1/10</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-legal-muted">Δείκτης Ικανοποίησης Πελατών</div>
              </div>
              <div className="h-[1px] bg-legal-border w-full"></div>
              <div>
                <div className="text-6xl font-serif text-legal-gold font-bold mb-1 italic">153+</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-legal-muted">Θετικές Κριτικές (5/5 Αστέρια)</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-6">
              <div className="bg-legal-card p-8 border border-legal-border text-center">
                <div className="text-[10px] uppercase text-legal-muted mb-2 tracking-widest">Ακαδημαϊκό Υπόβαθρο</div>
                <div className="text-sm font-semibold text-legal-gold">Πανεπιστήμιο Λευκωσίας</div>
              </div>
              <div className="bg-legal-card p-8 border border-legal-border text-center">
                <div className="text-[10px] uppercase text-legal-muted mb-2 tracking-widest">Μεταπτυχιακό (LLM)</div>
                <div className="text-sm font-semibold text-legal-gold">Ευρωπαϊκό Πανεπιστήμιο</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section id="βιογραφικό" className="py-32 border-y border-legal-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="line-decor mx-auto lg:mx-0" />
            <h2 className="text-5xl font-serif text-legal-text mb-8 leading-tight italic">Ο Κωνσταντίνος <br /> Μπαριτάκης</h2>
            <div className="space-y-6 text-legal-muted leading-relaxed font-light">
              <p>
                Ο Κωνσταντίνος Μπαριτάκης είναι δικηγόρος Ηρακλείου με βαθιά ακαδημαϊκή γνώση και πολυετή εμπειρία στη μάχιμη δικηγορία. Είναι κάτοχος Μεταπτυχιακού Διπλώματος (LLM) στο <span className="text-legal-gold font-semibold italic">Ποινικό Δίκαιο</span>.
              </p>
              <p>
                Ολοκλήρωσε τις σπουδές του στο Πανεπιστήμιο Λευκωσίας και συνέχισε την εξειδίκευσή του στο Ευρωπαϊκό Πανεπιστήμιο Κύπρου, αποκτώντας τα εφόδια για να διαχειρίζεται περίπλοκες νομικές υποθέσεις με στρατηγική σκέψη και αποτελεσματικότητα.
              </p>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row gap-10 justify-center lg:justify-start">
              <div className="flex gap-4 items-center">
                <Award className="text-legal-gold w-8 h-8" />
                <div className="text-left">
                  <h4 className="font-serif font-bold text-legal-text uppercase text-xs tracking-widest">LLM Criminal Law</h4>
                  <p className="text-[10px] text-legal-muted">Master of Laws</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <BookOpen className="text-legal-gold w-8 h-8" />
                <div className="text-left">
                  <h4 className="font-serif font-bold text-legal-text uppercase text-xs tracking-widest">U. of Nicosia</h4>
                  <p className="text-[10px] text-legal-muted">Bachelor of Laws</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative">
             <div className="aspect-video bg-legal-card border border-legal-border overflow-hidden relative group">
                <img 
                  src="https://picsum.photos/seed/legal_dark/1200/800" 
                  alt="Legal Strategy" 
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity grayscale"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="text-center p-10 border border-legal-gold/20 backdrop-blur-sm">
                      <Scale className="w-12 h-12 text-legal-gold mx-auto mb-6" />
                      <p className="text-xl font-serif text-white italic">"Δικαιοσύνη σημαίνει να δίνεις στον καθένα αυτό που του οφείλεται."</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="τομείς-δικαίου" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center mb-20">
            <div className="line-decor" />
            <h2 className="text-5xl font-serif text-legal-text text-center">Τομείς Εξειδίκευσης</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-legal-border border border-legal-border">
            {practiceAreas.map((area, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-legal-bg p-12 hover:bg-legal-card transition-colors group"
              >
                <div className="mb-8 text-legal-gold group-hover:scale-110 transition-transform duration-500">
                  {area.icon}
                </div>
                <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-legal-gold mb-4">{area.title}</h3>
                <p className="text-xs text-legal-muted leading-relaxed font-light">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials/Stats Bar */}
      <section id="μαρτυρίες" className="py-32 border-t border-legal-border bg-legal-card/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="line-decor" />
              <h2 className="text-5xl font-serif text-legal-text mb-8 italic">Τι λένε οι πελάτες μας</h2>
              <p className="text-legal-muted text-lg font-light leading-relaxed mb-10">
                 Η εμπιστοσύνη των εντολέων μας είναι η μεγαλύτερη επιτυχία μας. Κάθε υπόθεση αντιμετωπίζεται με τη σοβαρότητα που της αναλογεί.
              </p>
              <div className="flex gap-2 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-legal-gold text-legal-gold" />)}
              </div>
              <a href="#" className="text-[10px] uppercase tracking-[0.2em] font-bold text-legal-gold hover:text-white transition-colors">Περισσότερες Κριτικές →</a>
            </div>

            <div className="space-y-6">
              {[
                { name: "Μ. Παπαδάκης", text: "Άψογος επαγγελματίας με βαθιά γνώση του ποινικού δικαίου. Με καθοδήγησε σωστά από την πρώτη στιγμή." },
                { name: "Ε. Γεωργίου", text: "Εξαιρετική συνεργασία και ειλικρίνεια. Ένα γραφείο που εμπνέει εμπιστοσύνη σε δύσκολες στιγμές." },
              ].map((review, i) => (
                <motion.div 
                  key={i}
                  className="p-10 border border-legal-border bg-legal-bg hover:border-legal-gold transition-colors"
                >
                  <p className="text-legal-muted text-sm mb-6 leading-relaxed italic">"{review.text}"</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-legal-gold">{review.name}</p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="επικοινωνία" className="py-32 border-t border-legal-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <div className="line-decor" />
            <h2 className="text-5xl font-serif text-legal-text mb-12">Στοιχεία Επικοινωνίας</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="space-y-2">
                <h3 className="text-[11px] uppercase tracking-widest text-legal-gold font-bold">Διεύθυνση</h3>
                <p className="text-xs text-legal-muted leading-relaxed font-light">Δικαιοσύνης 51, Ηράκλειο <br /> Τ.Κ. 71201, Κρήτη</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-[11px] uppercase tracking-widest text-white font-bold">Τηλέφωνο</h3>
                <p className="text-xs text-legal-muted leading-relaxed font-light">697 819 6825</p>
              </div>

              <div className="space-y-2 border-l border-legal-border pl-8">
                <h3 className="text-[11px] uppercase tracking-widest text-white font-bold">Ωράριο</h3>
                <p className="text-xs text-legal-muted leading-relaxed font-light">Δευ - Παρ: 09:00 - 21:00<br />Σάβ - Κυρ: Κλειστά</p>
              </div>
            </div>

            <div className="mt-16">
               <a 
                href={`https://www.google.com/maps/search/?api=1&query=Δικαιοσύνης+51+Ηράκλειο`} 
                target="_blank"
                className="inline-flex items-center gap-4 bg-legal-gold text-legal-bg px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white transition-all"
              >
                ΟΔΗΓΙΕΣ ΧΑΡΤΗ <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="bg-legal-card p-12 border border-legal-border relative overflow-hidden flex flex-col justify-center">
             <div className="absolute top-0 right-0 p-12 opacity-5 translate-x-1/4 -translate-y-1/4">
                <MapPin className="w-96 h-96" />
             </div>
             <h3 className="text-3xl font-serif text-legal-gold mb-6 italic relative z-10">Στο κέντρο της Δικαιοσύνης</h3>
             <p className="text-legal-muted mb-8 relative z-10 leading-relaxed font-light">
                Το γραφείο μας βρίσκεται σε κεντρικό σημείο του Ηρακλείου, πλησίον των δικαστηρίων, εξασφαλίζοντας εύκολη πρόσβαση για τους εντολείς μας.
             </p>
             <div className="flex gap-4 relative z-10">
                <div className="w-12 h-1 bg-legal-gold" />
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-legal-bg py-12 border-t border-legal-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-serif text-xl tracking-tighter font-bold text-white uppercase italic">Κ. ΜΠΑΡΙΤΑΚΗΣ</span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-legal-gold">Professional Excellence in Legal Practice</span>
          </div>
          
          <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-legal-muted text-center">
            © {new Date().getFullYear()} Baritakis Law Office | LLM Criminal Law
          </div>

          <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-legal-muted text-center">
            ΔIΚΑΙΟΣΥΝΗΣ 51, ΗΡΑΚΛΕΙΟ
          </div>
        </div>
      </footer>
    </div>
  );
}
