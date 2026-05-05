import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Check, HelpCircle, Mail, MapPin, Clock, ExternalLink, Phone, ArrowRight, X, MessageCircle } from "lucide-react";
import { REVIEWS, PRICING, FAQS, WORKSHOP_DATA, GALLERY } from "../types";

export function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-editorial-bg flex flex-col items-center justify-center p-8 transition-colors duration-500"
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-display font-black text-editorial-text mb-2 uppercase tracking-tighter">Hindustan</h1>
        <p className="text-accent text-[10px] uppercase font-mono tracking-[0.5em]">Motorcycle Repair Studio</p>
      </motion.div>
      
      <div className="w-full max-w-xs h-0.5 bg-surface-color relative overflow-hidden">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_15px_rgba(var(--accent-rgb),0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 font-mono text-[8px] text-gray-500 uppercase tracking-widest">
        INITIALIZING SENSORS / {progress}%
      </div>
    </motion.div>
  );
}

export function FloatingActions() {
  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
      {/* Sticky Book Now Button */}
      <motion.a
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        href="#book"
        className="bg-accent text-black px-6 py-4 rounded-full font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl flex items-center gap-3 border border-white/10"
      >
        <Check size={16} />
        Book Now
      </motion.a>

      <div className="flex gap-4 self-end">
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={`https://wa.me/${WORKSHOP_DATA.phone.replace(/\D/g, '')}?text=Hello, I need bike service`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20 hover:bg-green-600 transition-colors"
        >
          <MessageCircle size={28} />
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={`tel:${WORKSHOP_DATA.phone.replace(/\D/g, '')}`}
          className="w-14 h-14 bg-accent rounded-full flex items-center justify-center text-black shadow-lg shadow-accent/20 hover:bg-white transition-colors"
        >
          <Phone size={28} />
        </motion.a>
      </div>
    </div>
  );
}

export function GallerySection() {
  return (
    <section className="min-h-screen py-20 md:py-0 flex flex-col justify-center px-8 md:px-32 relative">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-12 md:mb-24">
          <span className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-accent font-black mb-4 block">Visuals / Portfolio</span>
          <h2 className="text-5xl md:text-7xl font-display font-black text-editorial-text leading-tight uppercase tracking-tighter transition-colors">THE STUDIO<br/>IN MOTION</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GALLERY.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden aspect-video bg-surface-color border border-border-color"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-12 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-accent text-[10px] uppercase font-mono tracking-widest mb-2">0{i+1}</span>
                <h3 className="text-3xl font-display font-black text-white uppercase mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm font-light max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.description}</p>
              </div>
              <div className="absolute top-8 right-8 w-12 h-12 border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45">
                <ArrowRight size={20} className="text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="min-h-screen py-20 md:py-0 flex flex-col justify-center px-8 md:px-32">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="max-w-5xl w-full"
      >
        <span className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-accent font-black mb-4 block">Archive / Testimonials</span>
        <h2 className="text-5xl md:text-7xl font-display font-black text-editorial-text mb-12 md:mb-20 leading-tight uppercase tracking-tighter">VOICES OF<br/>THE DISTRICT</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {REVIEWS.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="backdrop-blur-xl bg-surface-color border border-border-color p-10 relative group hover:border-accent/40 transition-all"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" className="text-accent" />
                ))}
              </div>
              <p className="text-gray-500 dark:text-gray-300 light:text-gray-700 text-lg mb-8 leading-relaxed font-light italic transition-colors">"{review.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-mono text-xs">
                  {review.name[0]}
                </div>
                <span className="text-[12px] uppercase tracking-widest font-black text-editorial-text">{review.name}</span>
              </div>
              
              <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden pointer-events-none">
                 <div className="absolute top-4 right-[-40px] rotate-45 bg-accent/10 py-1 px-12 font-mono text-[8px] uppercase tracking-widest text-accent">Verified User</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export function PricingSection() {
  const [activePlan, setActivePlan] = useState<number | null>(null);

  return (
    <section className="min-h-screen py-20 md:py-0 flex flex-col justify-center px-8 md:px-32 items-end relative overflow-hidden">
      <div className="absolute -right-64 top-1/4 text-[20vw] font-black text-editorial-text opacity-5 select-none pointer-events-none tracking-tighter uppercase whitespace-nowrap hidden md:block">
        PRICING
      </div>
      
      <motion.div 
         initial={{ opacity: 0 }}
         whileInView={{ opacity: 1 }}
         className="max-w-4xl text-left md:text-right z-10 w-full"
      >
        <span className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-accent font-black mb-4 block">Curation / Tiers</span>
        <h2 className="text-5xl md:text-7xl font-display font-black text-editorial-text mb-12 md:mb-20 leading-tight uppercase tracking-tighter transition-colors">SERVICE<br/>ARCHITECTURE</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING.map((plan, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -15, scale: 1.02 }}
              onClick={() => setActivePlan(activePlan === i ? null : i)}
              className={`backdrop-blur-2xl border p-10 text-left group transition-all cursor-pointer relative overflow-hidden shadow-2xl ${
                activePlan === i ? "border-accent bg-accent/10" : "bg-surface-color border-border-color hover:border-accent/50"
              }`}
            >
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-mono text-accent mb-6">{plan.title}</h3>
              <div className="text-5xl font-display font-black mb-8 text-editorial-text tracking-tighter transition-colors">{plan.price}</div>
              
              <AnimatePresence>
                {activePlan === i && (
                  <motion.ul 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-4 mb-10"
                  >
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-gray-500 dark:text-gray-300 transition-colors">
                        <div className="w-1 h-1 bg-accent rounded-full" /> {f}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>

              <button className={`w-full py-4 text-[12px] font-black uppercase tracking-[0.3em] transition-all relative overflow-hidden group ${
                activePlan === i ? "bg-accent text-selection-text" : "border-2 border-border-color text-editorial-text hover:border-accent transition-colors"
              }`}>
                <span className="relative z-10">{activePlan === i ? "Book Now" : "Details"}</span>
                {activePlan === i && (
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute inset-0 bg-white/20 skew-x-12"
                  />
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export function BookingForm() {
  const [formData, setFormData] = useState({ 
    name: "", 
    phone: "", 
    service: "Basic", 
    date: "", 
    problem: "" 
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.phone) newErrors.phone = "Phone is required";
    if (!formData.problem) newErrors.problem = "Problem details required";
    if (!formData.date) newErrors.date = "Preferred date required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Construct WhatsApp message
    const message = `Hello, I want to book a bike service. My details are:\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nBike Problem: ${formData.problem}\nPreferred Date: ${formData.date}`;
    const whatsappUrl = `https://wa.me/${WORKSHOP_DATA.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

    // Show success message first
    setIsSuccess(true);

    // After a delay, open WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 2000);
  };

  if (isSuccess) {
    return (
      <section className="h-screen flex items-center justify-center px-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="text-center max-w-xl p-20 backdrop-blur-3xl bg-surface-color border border-accent/20 rounded-2xl shadow-2xl"
        >
          <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(var(--accent-rgb),0.4)]">
            <Check size={48} className="text-selection-text" />
          </div>
          <h2 className="text-5xl font-display font-black text-editorial-text uppercase mb-6 tracking-tighter">Booking Received!</h2>
          <p className="text-gray-500 dark:text-gray-400 light:text-gray-600 font-mono text-[12px] uppercase tracking-[0.3em] mb-12 leading-relaxed">
            Professional calibration scheduled. We will call you shortly to confirm your slot.
          </p>
          <div className="text-accent font-mono text-[10px] animate-pulse uppercase tracking-widest">Redirecting to WhatsApp...</div>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="book" className="min-h-screen py-20 md:py-32 flex flex-col justify-center px-8 md:px-32 relative overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-start max-w-7xl mx-auto w-full relative z-10">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
        >
          <span className="text-[12px] md:text-[14px] uppercase tracking-[0.5em] text-accent font-black mb-6 block">Reservation System</span>
          <h2 className="text-5xl md:text-8xl font-display font-black text-editorial-text mb-6 md:mb-10 tracking-tighter leading-[0.75] uppercase transition-colors">ENGINEERED<br/>ACCESS</h2>
          <p className="text-gray-500 dark:text-gray-400 light:text-gray-600 text-sm md:text-lg font-light leading-relaxed max-w-md mb-8 md:mb-12 transition-colors">
            Secure your slot in our high-end mechanical studio. We specialize in precision engineering and aesthetic restoration.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-center">
              <div className="w-12 h-12 rounded-full border border-border-color flex items-center justify-center text-accent font-black">1</div>
              <div>
                <h4 className="text-editorial-text font-black uppercase text-sm tracking-widest transition-colors">Select Protocol</h4>
                <p className="text-gray-500 text-xs mt-1">Choose your service tier</p>
              </div>
            </div>
            <div className="flex gap-6 items-center">
              <div className="w-12 h-12 rounded-full border border-border-color flex items-center justify-center text-accent font-black">2</div>
              <div>
                <h4 className="text-editorial-text font-black uppercase text-sm tracking-widest transition-colors">Diagnostic Info</h4>
                <p className="text-gray-500 text-xs mt-1">Tell us about your machine</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="backdrop-blur-3xl bg-surface-color border border-border-color p-12 md:p-16 rounded-2xl shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Full Name</label>
              <input 
                type="text"
                placeholder="John Doe"
                className={`w-full bg-editorial-bg/10 border ${errors.name ? "border-red-500" : "border-border-color"} p-5 text-sm focus:border-accent outline-none text-editorial-text transition-all`}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              {errors.name && <p className="text-red-500 text-[8px] uppercase tracking-widest">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Phone Number</label>
              <input 
                type="tel"
                placeholder="+91"
                className={`w-full bg-editorial-bg/10 border ${errors.phone ? "border-red-500" : "border-border-color"} p-5 text-sm focus:border-accent outline-none text-editorial-text transition-all`}
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
              {errors.phone && <p className="text-red-500 text-[8px] uppercase tracking-widest">{errors.phone}</p>}
            </div>
          </div>

          <div className="space-y-8 mb-8">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Service Tier</label>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {PRICING.map((plan) => (
                  <button
                    key={plan.title}
                    type="button"
                    onClick={() => setFormData({...formData, service: plan.title})}
                    className={`p-4 border text-[10px] font-black uppercase tracking-widest transition-all ${formData.service === plan.title ? "border-accent bg-accent/10 text-accent" : "border-border-color text-gray-500 hover:border-accent/40"}`}
                  >
                    {plan.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Preferred Date</label>
              <input 
                type="date"
                className={`w-full bg-editorial-bg/10 border ${errors.date ? "border-red-500" : "border-border-color"} p-5 text-sm focus:border-accent outline-none text-editorial-text transition-all dark:invert dark:brightness-200`}
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
              {errors.date && <p className="text-red-500 text-[8px] uppercase tracking-widest">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Bike Problem / Requirements</label>
              <textarea 
                rows={4}
                placeholder="Describe your machine's condition..."
                className={`w-full bg-editorial-bg/10 border ${errors.problem ? "border-red-500" : "border-border-color"} p-5 text-sm focus:border-accent outline-none text-editorial-text transition-all resize-none`}
                value={formData.problem}
                onChange={(e) => setFormData({...formData, problem: e.target.value})}
              />
              {errors.problem && <p className="text-red-500 text-[8px] uppercase tracking-widest">{errors.problem}</p>}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-accent text-selection-text p-6 text-[14px] font-black uppercase tracking-[0.4em] shadow-[0_20px_50px_rgba(var(--accent-rgb),0.4)] hover:bg-selection-bg hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-4 group"
          >
            Confirm Reservation
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="h-screen flex flex-col justify-center px-12 md:px-32 items-end relative overflow-hidden">
       <div className="absolute -left-64 top-1/2 -translate-y-1/2 text-[20vw] font-black text-white/5 select-none pointer-events-none tracking-tighter uppercase -rotate-90">
        ANSWERS
      </div>

      <motion.div 
         initial={{ opacity: 0 }}
         whileInView={{ opacity: 1 }}
         className="max-w-4xl text-right z-10"
      >
        <span className="text-[12px] uppercase tracking-[0.4em] text-accent font-black mb-4 block">Archive / Guidance</span>
        <h2 className="text-7xl font-display font-black text-white mb-20 leading-tight uppercase tracking-tighter">FREQUENT<br/>QUERIES</h2>
        
        <div className="space-y-6">
          {FAQS.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`border-b border-white/10 pb-8 transition-colors ${open === i ? "border-accent/40" : ""}`}
            >
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-right flex items-center justify-end gap-6 group"
              >
                <div className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-all ${open === i ? "bg-accent rotate-45 border-accent" : "group-hover:border-white/50"}`}>
                   <HelpCircle size={14} className={open === i ? "text-black" : "text-accent"} />
                </div>
                <h3 className={`text-2xl font-display font-black uppercase tracking-tighter transition-all ${open === i ? "text-accent" : "text-white group-hover:text-accent"}`}>
                  {faq.q}
                </h3>
              </button>
              
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-6 pr-14"
                  >
                    <p className="text-gray-400 text-lg font-light leading-relaxed max-w-xl ml-auto border-r-2 border-accent/20 pr-8">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export function LocationSection() {
  const mapsUrl = WORKSHOP_DATA.mapsLink;
  
  // Clean embed URL for Lucknow location based on address
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113896.34023249091!2d80.85695029414063!3d26.8634752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1714920000000!5m2!1sen!2sin";

  return (
    <section className="min-h-screen py-20 flex flex-col justify-center px-8 md:px-32 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[12px] md:text-[14px] uppercase tracking-[0.5em] text-accent font-black mb-6 block">Navigation / Presence</span>
            <h2 className="text-5xl md:text-8xl font-display font-black text-editorial-text mb-8 md:mb-10 tracking-tighter leading-[0.75] uppercase transition-colors">THE STUDIO<br/>LOCATION</h2>
            
            <div className="space-y-10 mb-12">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full border border-border-color flex items-center justify-center text-accent bg-surface-color">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-editorial-text font-black uppercase text-sm tracking-widest transition-colors">Physical Address</h4>
                  <p className="text-gray-500 dark:text-gray-400 light:text-gray-600 text-sm mt-2 max-w-xs">{WORKSHOP_DATA.address}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full border border-border-color flex items-center justify-center text-accent bg-surface-color">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-editorial-text font-black uppercase text-sm tracking-widest transition-colors">Operating Cycle</h4>
                  <p className="text-gray-500 dark:text-gray-400 light:text-gray-600 text-sm mt-2">{WORKSHOP_DATA.hours}</p>
                </div>
              </div>
            </div>

            <motion.a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-accent text-selection-text px-10 py-6 font-black uppercase text-xs tracking-[0.4em] inline-flex items-center gap-4 shadow-[0_20px_50px_rgba(var(--accent-rgb),0.3)] hover:bg-selection-bg transition-all"
            >
              Get Directions
              <ExternalLink size={16} />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative group rounded-3xl overflow-hidden border border-border-color shadow-2xl bg-surface-color p-4 md:p-6"
          >
            <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 bg-black/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none">
              <span className="text-[9px] uppercase tracking-[0.3em] text-white font-bold whitespace-nowrap">Tap to open in Google Maps</span>
            </div>

            <a 
              href={mapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-square lg:aspect-video w-full rounded-2xl overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-700 cursor-pointer"
            >
              <iframe
                title="Hindustan Motorcycle Repair Location"
                src={embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none"
              />
              <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            
            <div className="mt-8 flex justify-between items-center px-4">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                   <Star key={star} size={10} className="text-accent fill-accent" />
                ))}
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-gray-500">Certified Mechanical Studio</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-32 px-12 md:px-32 border-t border-border-color bg-editorial-bg relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/2 skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-20 relative z-10">
        <div className="col-span-2">
          <h2 className="font-display font-black text-6xl text-editorial-text mb-8 leading-none uppercase tracking-tighter">Hindustan<br/><span className="text-7xl text-accent italic font-serif lowercase tracking-normal">Motorcycle</span></h2>
          <p className="text-gray-500 dark:text-gray-500 light:text-gray-600 text-[12px] uppercase tracking-[0.5em] font-mono leading-loose max-w-sm transition-colors">
            Restoring mechanical purity through aesthetic precision. The definitive restoration studio for the modern enthusiast.
          </p>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.4em] text-accent font-black block">Location</span>
            <div className="flex items-start gap-4 text-gray-500 dark:text-gray-300 light:text-gray-700 text-sm leading-relaxed transition-colors">
               <MapPin size={18} className="text-accent shrink-0 mt-1" />
               <span className="font-light">{WORKSHOP_DATA.address}</span>
            </div>
          </div>
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.4em] text-accent font-black block">Operating Cycle</span>
            <div className="flex items-center gap-4 text-gray-500 dark:text-gray-300 light:text-gray-700 text-sm transition-colors">
               <Clock size={16} className="text-accent shrink-0" />
               <span className="font-light tracking-widest">{WORKSHOP_DATA.hours}</span>
            </div>
          </div>
        </div>

        <div className="space-y-12">
           <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.4em] text-accent font-black block">Comm-Links</span>
            <div className="space-y-4">
              <a href={`tel:${WORKSHOP_DATA.phone.replace(/\D/g, '')}`} className="flex items-center gap-3 text-editorial-text font-display font-black tracking-tighter text-3xl hover:text-accent transition-all group">
                 <span className="group-hover:translate-x-2 transition-transform">{WORKSHOP_DATA.phone}</span>
              </a>
              <a href={`mailto:info@hindustanmotorcycle.com`} className="flex items-center gap-3 text-gray-500 dark:text-gray-400 text-xs hover:text-accent transition-all font-mono tracking-widest border-b border-border-color pb-2">
                 <Mail size={14} className="text-accent" /> IRFAN@HINDUSTANSTUDIO.IN
              </a>
            </div>
          </div>
          <div className="flex gap-4">
             <motion.button whileHover={{ y: -5 }} className="w-12 h-12 border border-border-color rounded-full flex items-center justify-center hover:bg-accent hover:border-accent hover:text-selection-text text-editorial-text transition-all"><ExternalLink size={16} /></motion.button>
             <motion.button whileHover={{ y: -5 }} className="w-12 h-12 border border-border-color rounded-full flex items-center justify-center hover:bg-accent hover:border-accent hover:text-selection-text text-editorial-text transition-all"><Star size={16} /></motion.button>
          </div>
        </div>
      </div>
      
      <div className="mt-40 pt-10 border-t border-border-color flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.6em] text-gray-700 font-mono">
         <span>&copy; 2026 HINDUSTAN MOTORCYCLE REPAIR STUDIO / ALL CALIBRATIONS RESERVED</span>
         <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
         </div>
      </div>
    </footer>
  );
}
