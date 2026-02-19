import React from 'react';

function App() {
  const menuItems = [
    { category: "Signature Brews", items: [
      { name: "Iced Hazelnut Latte", price: "₹220", desc: "Double espresso, hazelnut syrup, chilled milk." },
      { name: "Classic Cold Coffee", price: "₹180", desc: "Thick, creamy, and blended with vanilla ice cream." },
    ]},
    { category: "Quick Bites", items: [
      { name: "Peri Peri Fries", price: "₹150", desc: "Crispy crinkle-cut fries tossed in spicy seasoning." },
      { name: "Paneer Tikka Panini", price: "₹250", desc: "Grilled sourdough stuffed with spicy paneer and mint chutney." },
    ]}
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <div className="bg-zinc-50 min-h-screen font-sans text-zinc-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <header className="relative h-[85vh] flex items-center justify-center text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=1920')" }}
        ></div>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        
        <div className="relative z-20 px-6 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            The Daily <span className="text-amber-500">Roast.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-8">
            Premium brews & good vibes right in the heart of Andheri.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu" className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition">
              View Menu
            </a>
            <a href="https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20place%20an%20order." target="_blank" rel="noreferrer" className="px-8 py-3 bg-amber-500 text-black font-semibold rounded-full hover:bg-amber-400 transition flex items-center justify-center gap-2">
              Order on WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* 2. MENU SECTION */}
      <section id="menu" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Menu</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {menuItems.map((section, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold text-amber-600 mb-6 border-b-2 border-zinc-200 pb-2">
                {section.category}
              </h3>
              <div className="space-y-6">
                {section.items.map((item, idx) => (
                  <div key={idx} className="flex flex-col">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="text-lg font-bold text-zinc-800">{item.name}</h4>
                      <span className="text-lg font-bold text-amber-500">{item.price}</span>
                    </div>
                    <p className="text-zinc-500 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. VIBE / GALLERY SECTION */}
      <section className="py-16 bg-zinc-900 text-white">
        <div className="text-center mb-10 px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">The Vibe</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto"></div>
        </div>
        
        {/* Horizontal Scroll Snap */}
        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 px-6 pb-8">
          {galleryImages.map((img, index) => (
            <img 
              key={index}
              src={img} 
              alt="Cafe Interior" 
              className="w-80 h-96 object-cover rounded-xl snap-center shrink-0 shadow-lg"
            />
          ))}
        </div>
      </section>

      {/* 4. FOOTER & CONTACT */}
      <footer className="bg-zinc-950 text-zinc-400 py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-wider">THE DAILY ROAST</h2>
          <p>Shop 4, Linking Road, Near SPIT Campus, Andheri West, Mumbai</p>
          <p className="text-amber-500 font-semibold">Open Daily: 10:00 AM - 11:30 PM</p>
          
          <div className="pt-6 mt-6 border-t border-zinc-800 text-sm">
            <p>© 2026 The Daily Roast. Designed by Local Tech Co.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;