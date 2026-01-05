import React from 'react';
import kk from '../assets/kais.jpg'


const Learn = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Navbar: Using backdrop-blur for a professional "Full Stack" glass look */}
      <nav className="sticky top-0 h-16 bg-white/5 backdrop-blur-md border-b border-white/10 px-6 flex items-center justify-between z-50">
        <div className="font-bold text-cyan-400 text-xl tracking-tighter">MySaaS</div>
        <div className="flex gap-4">
          <button className="text-sm font-medium text-slate-300 hover:text-white">Sign In</button>
        </div>
      </nav>

      <main className="grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* 2. MAIN CARD: The Absolute Background Pattern */}
          <div className="relative lg:col-span-2 min-h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
            
            {/* The Background Image Component */}
            <img 
              src={kk}
              alt="Profile" 
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105" 
            />

            {/* The Gradient Overlay: Creates contrast for text */}
            <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-gray-950/60 to-transparent z-10" />

            {/* The Content Layer */}
            <div className="relative z-20 flex flex-col items-center justify-end h-full text-center p-8 pb-12">
              <h1 className="font-bold font-montserrat text-3xl md:text-5xl tracking-tight leading-tight text-white">
                WELCOME TO SAMAIL <span className="text-cyan-400">KAIS</span> VIEW SPACE
              </h1>
              <p className="mt-4 text-slate-300 max-w-xl text-sm md:text-base leading-relaxed">
                BT(Hons)ICT @ Sir John Kotelawala Defence University | Full-Stack Java Developer | Spring Boot | Microservices | REST APIs
              </p>
              <button className="mt-8 bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-10 py-3 rounded-full transition-all hover:shadow-[0_0_20px_rgba(8,145,178,0.4)]">
                View Profile
              </button>
            </div>
          </div>

          {/* 3. SIDEBAR CARDS */}
          <div className="flex flex-col gap-6">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/[0.07] transition-colors">
              <h3 className="text-cyan-400 font-bold text-lg mb-2">Technical Skills</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Java, Spring Boot, Hibernate, Microservices, REST APIs, Tailwind v4, React</p>
            </div>
            
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/[0.07] transition-colors">
              <h3 className="text-cyan-400 font-bold text-lg mb-2">Education</h3>
              <p className="text-slate-400 text-sm leading-relaxed">BT(Hons)ICT @ Sir John Kotelawala Defence University</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Learn;