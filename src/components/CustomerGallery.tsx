import React from 'react';
import { Star, ShieldCheck, Car, Bike } from 'lucide-react';

interface CustomerStory {
  name: string;
  city: string;
  vehicle: string;
  vehicleType: 'car' | 'bike';
  story: string;
  image: string;
  rating: number;
}

export const CustomerGallery: React.FC = () => {
  const stories: CustomerStory[] = [
    {
      name: "Rajesh Patel",
      city: "Ahmedabad",
      vehicle: "Toyota Fortuner",
      vehicleType: "car",
      story: "A stranger blocked my car in a tight mall parking lot. Instead of honking, they scanned the Rahi Tag, and I moved it in minutes. Extremely convenient!",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600",
      rating: 5
    },
    {
      name: "Sneha Reddy",
      city: "Bangalore",
      vehicle: "RE Classic 350",
      vehicleType: "bike",
      story: "I accidentally left my ignition key in the motorcycle slot at a café. A kind citizen scanned the QR and pinged me anonymized. Saved my bike!",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600",
      rating: 5
    },
    {
      name: "Amit Verma",
      city: "Mumbai",
      vehicle: "Honda City",
      vehicleType: "car",
      story: "The emergency medical blood group sync gives my family real peace of mind. Knowing first responders can scan it if needed is incredibly reassuring.",
      image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600",
      rating: 5
    },
    {
      name: "Priya Sharma",
      city: "New Delhi",
      vehicle: "Hyundai i20",
      vehicleType: "car",
      story: "I hated having my phone number written on a card behind the windshield. Rahi Tag keeps my contact private from salesmen and stalkers.",
      image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
      rating: 5
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-black">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-blue/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col gap-4">
          <span className="section-badge-indigo mx-auto">Verified Owner Stories</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Happy Rahi Tag Customers
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-blue to-brand-gold mx-auto rounded-full" />
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-sans">
            Real stories from verified vehicle owners who upgraded their road privacy and safety with our smart stickers.
          </p>
        </div>

        {/* Customer Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stories.map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between relative group hover:-translate-y-2 h-[420px]"
            >
              {/* Outer Border Highlights */}
              <span className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[#caa156]/20 transition-colors pointer-events-none z-20" />

              {/* Vehicle Photo Container */}
              <div className="relative h-44 w-full overflow-hidden bg-zinc-950">
                <img
                  src={item.image}
                  alt={`${item.name}'s ${item.vehicle}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Black Overlay on Hover */}
                <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/40 transition-colors duration-300" />

                {/* Verified Customer Badge */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-950/80 border border-brand-emerald/20 text-brand-emerald text-[9px] font-bold uppercase tracking-wider backdrop-blur-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4 relative z-10 bg-black/40">
                <div className="flex flex-col gap-2">
                  {/* Rating & Vehicle Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-[#e5c158] fill-[#e5c158]" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-zinc-400 font-bold font-sans">
                      {item.vehicleType === 'car' ? <Car className="w-3.5 h-3.5" /> : <Bike className="w-3.5 h-3.5" />}
                      <span>{item.vehicle}</span>
                    </div>
                  </div>

                  {/* Story Text */}
                  <p className="text-[11px] text-zinc-300 leading-relaxed font-sans italic">
                    "{item.story}"
                  </p>
                </div>

                {/* Customer Info Footer */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">{item.name}</span>
                    <span className="text-[9px] text-zinc-500 font-semibold">{item.city}</span>
                  </div>
                  <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
