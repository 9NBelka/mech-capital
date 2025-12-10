import React from 'react';
import { Wrench, Brain, TrendingUp } from 'lucide-react';

const UnfairAdvantage: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-mech-800 to-mech-900 relative overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mech-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-wider mb-6">
            The Unfair Advantage
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Чому ми бачимо те,<br /> чого не бачать інші?
          </h2>
          <h3 className="text-2xl font-bold text-white mb-6">
             Ми створили продукт для самих себе.
          </h3>
          <p className="text-xl text-gray-400 leading-relaxed">
            Ми не просто SaaS-стартап. Ми — команда, що об'єднує глибоку експертизу в технологіях та практичний досвід управління власною мережею автосервісів. MECHorbit народився з нашого щоденного болю. Ми знаємо, що працює, а що — ні, бо перевірили це на власному бізнесі.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-mech-900/50 p-8 rounded-2xl border border-white/5 hover:border-mech-accent/30 transition-all hover:-translate-y-2 hover:shadow-lg hover:shadow-mech-accent/5 group">
            <div className="w-14 h-14 bg-mech-accent/10 rounded-xl flex items-center justify-center mb-6 text-mech-accent group-hover:scale-110 transition-transform duration-300">
              <Wrench className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Власний досвід</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Ми самі є клієнтами свого продукту. Ми відчули біль "паперового" бізнесу на власній шкірі і створили ліки для нього.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-mech-900/50 p-8 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/5 group">
            <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 text-purple-500 group-hover:scale-110 transition-transform duration-300">
              <Brain className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Глибока експертиза</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Ми розуміємо внутрішню кухню автосервісу до найменших дрібниць, недоступних зовнішнім розробникам ПЗ.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-mech-900/50 p-8 rounded-2xl border border-white/5 hover:border-mech-highlight/30 transition-all hover:-translate-y-2 hover:shadow-lg hover:shadow-mech-highlight/5 group">
            <div className="w-14 h-14 bg-mech-highlight/10 rounded-xl flex items-center justify-center mb-6 text-mech-highlight group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Перевірено на практиці</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Кожна функція MECHorbit пройшла бойове хрещення в реальних умовах нашої мережі, перш ніж потрапити до клієнтів.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnfairAdvantage;