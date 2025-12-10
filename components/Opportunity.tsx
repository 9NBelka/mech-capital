import React from 'react';
import { Download, Mail } from 'lucide-react';

const Opportunity: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-t from-black to-mech-900 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-r from-mech-800 to-mech-900 border border-white/10 rounded-3xl p-10 md:p-20 text-center shadow-2xl relative overflow-hidden max-w-5xl mx-auto">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-mech-accent/10 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 text-xs font-bold uppercase tracking-wider mb-6">
              The Opportunity
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ми залучаємо pre-seed/seed раунд для підготовки до глобальної експансії.
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Ми шукаємо стратегічних партнерів, які допоможуть нам "підлити бензину" в наші перевірені двигуни зростання та масштабувати успіх на весь світ.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button 
                className="bg-mech-accent hover:bg-blue-600 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3 transform hover:scale-105"
                onClick={() => alert("Deck request sent!")}
              >
                <Download className="w-5 h-5" />
                ⚡️ Запросити доступ до Pitch Deck
              </button>
              <a 
                href="mailto:founder@mech.capital"
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 hover:border-white/20"
              >
                <Mail className="w-5 h-5" />
                ✉️ Зв'язатися з засновником
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Opportunity;