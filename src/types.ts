export interface WorkshopInfo {
  name: string;
  owner: string;
  phone: string;
  address: string;
  hours: string;
  mapsLink: string;
}

export const WORKSHOP_DATA: WorkshopInfo = {
  name: "Hindustan Motorcycle Repair",
  owner: "Irfan",
  phone: "+91 9598027482",
  address: "Shop No. 4, Main Market Road, Near City Center, Lucknow",
  hours: "Mon - Sat: 9:00 AM - 8:00 PM",
  mapsLink: "https://maps.app.goo.gl/J2ULihGnMAHRZJC28"
};

export const REVIEWS = [
  { name: "Rahul Sharma", rating: 5, comment: "I've been to many shops, but the precision here is unmatched. Irfan treated my bike like a work of art. The engine feels completely reborn." },
  { name: "Amit Patel", rating: 5, comment: "Best place for engine work. They use genuine parts and explain every single step of the process. Transparent and professional." },
  { name: "Vikram Singh", rating: 5, comment: "Excellent attention to detail. My classic Royal Enfield was missing that 'thump', and now it sounds better than the day I bought it." },
  { name: "Anish Gupta", rating: 5, comment: "The booking process is seamless and the shop is incredibly clean. You can tell they care about high-end engineering." },
];

export const GALLERY = [
  { 
    title: "Engine Restoration", 
    image: "https://images.unsplash.com/photo-1558981403-c5f97cb92719?auto=format&fit=crop&q=80&w=800",
    description: "Complete overhaul of a classic 500cc engine."
  },
  { 
    title: "Precision Calibration", 
    image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=800",
    description: "Digital tuning for optimal fuel efficiency."
  },
  { 
    title: "Detailing Studio", 
    image: "https://images.unsplash.com/photo-1547334464-6725203300b9?auto=format&fit=crop&q=80&w=800",
    description: "Ceramic coating and structural polishing."
  },
  { 
    title: "Wheel Alignment", 
    image: "https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&q=80&w=800",
    description: "Laser-guided precision for maximum stability."
  },
];

export const PRICING = [
  { title: "Basic Service", price: "₹499", features: ["Oil Change", "Brake Check", "Chain Lubing", "General Wash"] },
  { title: "Full Service", price: "₹999", features: ["Engine Tuning", "Air Filter Clean", "Tappet Adj.", "Full Inspection"] },
  { title: "Engine Work", price: "₹1499+", features: ["Clutch Overhaul", "Piston Check", "Valve Grinding", "Performance Tuning"] },
];

export const FAQS = [
  { q: "How long does service take?", a: "A basic service takes 2-3 hours, while a full service takes about 5-6 hours." },
  { q: "Do you use genuine parts?", a: "Yes, we only use OEM or high-quality certified aftermarket parts." },
  { q: "Do you provide home service?", a: "We provide pickup and drop service within a 5km radius of our shop." },
];
