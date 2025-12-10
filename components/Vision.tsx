import React from 'react';
import { Database, Network, LineChart } from 'lucide-react';

const Vision: React.FC = () => {
  return (
    <section className="py-24 bg-mech-900 relative overflow-hidden border-t border-white/5">
      {/* Background decoration - Abstract Data Network */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-mech-accent/5 rounded-full blur-[100px]"></div>
          <svg className="absolute inset-0 w-full h-full opacity-10" stroke="currentColor" strokeWidth="0.5">
              <pattern id="grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" className="text-gray-700" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-wider mb-6">
            The Big Vision
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Наш справжній продукт — <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-mech-accent">це дані.</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-16">
            MECH — це не просто SaaS. Це майбутній Data Engine для всього ринку Aftermarket. Агреговані дані з мільйонів "цифрових автомобілів" стануть найціннішим активом компанії.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-mech-800/80 backdrop-blur p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 text-purple-400">
                    <Database className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Прогнозування попиту</h3>
                <p className="text-gray-400 text-sm">
                    Точне розуміння, які запчастини та коли знадобляться ринку, дозволить оптимізувати логістику для виробників та дистриб'юторів.
                </p>
            </div>

            <div className="bg-mech-800/80 backdrop-blur p-8 rounded-2xl border border-white/10 hover:border-mech-accent/50 transition-all">
                <div className="w-12 h-12 bg-mech-accent/10 rounded-xl flex items-center justify-center mb-6 text-mech-accent">
                    <LineChart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Data-Driven Продукти</h3>
                <p className="text-gray-400 text-sm">
                    Створення нових страхових та фінансових продуктів на основі реальної історії обслуговування та стану автомобілів.
                </p>
            </div>

            <div className="bg-mech-800/80 backdrop-blur p-8 rounded-2xl border border-white/10 hover:border-mech-highlight/50 transition-all">
                <div className="w-12 h-12 bg-mech-highlight/10 rounded-xl flex items-center justify-center mb-6 text-mech-highlight">
                    <Network className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Ринковий Стандарт</h3>
                <p className="text-gray-400 text-sm">
                    Становлення єдиним джерелом правди про історію автомобілів, що підвищує ліквідність та прозорість вторинного ринку.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;