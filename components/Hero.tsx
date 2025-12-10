import React from 'react';
import { ArrowRight, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient/Effects */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-mech-800 to-transparent opacity-50 z-0"></div>
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-mech-accent/10 rounded-full blur-[100px] z-0 animate-blob"></div>
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] z-0 animate-blob" style={{ animationDelay: '2s' }}></div>
      
      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-mech-accent uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-mech-accent animate-pulse"></span>
            Pre-seed Round Open
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Наш перший тест довів, що у нас є <span className="text-transparent bg-clip-text bg-gradient-to-r from-mech-accent to-purple-500">два двигуни зростання:</span> платний і органічний.
          </h1>
          
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            Ми інвестували $1200 в тестову рекламу. Результат: 47 якісних заявок (~$25/лід) і ще 23+ прийшли органічно через "сарафанне радіо". Обидва двигуни працюють. Ринок готовий до нас.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-mech-accent hover:bg-blue-600 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20">
              <Download className="w-5 h-5" />
              ⚡️ Запросити доступ до Pitch Deck
            </button>
            <button 
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg font-bold text-lg transition-all"
              onClick={() => document.getElementById('traction')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Дивитись результати
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <p className="text-sm text-gray-500">
             70 заявок (47 Paid + 23 Organic) • Global Demand
          </p>
        </div>

        <div className="relative hidden md:block h-[600px] w-full">
           {/* Abstract visualization of "Connected" */}
           <div className="absolute inset-0 bg-gradient-to-t from-mech-900 via-transparent to-transparent z-10"></div>
           <img 
            src="https://picsum.photos/seed/mechanic2/800/1000" 
            alt="Auto Service Tech" 
            className="w-full h-full object-cover rounded-2xl opacity-60 mix-blend-luminosity border border-white/10"
           />
           
           {/* Floating Cards */}
           <div className="absolute top-1/4 -left-12 bg-mech-800 p-4 rounded-xl border border-white/10 shadow-2xl z-20 w-64 animate-blob" style={{ animationDelay: '4s', animationDuration: '10s' }}>
             <div className="flex justify-between items-center mb-2">
               <span className="text-xs text-gray-400">Paid Engine</span>
               <span className="text-xs text-mech-accent">Proven</span>
             </div>
             <div className="text-2xl font-bold text-white">47 leads</div>
             <div className="text-xs text-gray-500 mt-1">CPL ~$25</div>
             <div className="w-full h-1 bg-gray-700 mt-2 rounded-full overflow-hidden">
               <div className="h-full w-2/3 bg-mech-accent"></div>
             </div>
           </div>

           <div className="absolute bottom-1/4 -right-6 bg-mech-800 p-4 rounded-xl border border-white/10 shadow-2xl z-20 w-56 animate-blob" style={{ animationDelay: '1s', animationDuration: '12s' }}>
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center overflow-hidden text-green-500 font-bold">
                  23
               </div>
               <div>
                 <div className="text-sm font-bold text-white">Organic Leads</div>
                 <div className="text-xs text-green-500">$0 Cost</div>
               </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;