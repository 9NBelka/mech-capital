import React from 'react';
import { TrendingUp, Users, DollarSign, Target, CheckCircle, Flame } from 'lucide-react';

const Traction: React.FC = () => {
  return (
    <section id="traction" className="py-24 bg-gradient-to-b from-mech-900 to-mech-800">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
           <div className="inline-block px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-wider mb-6">
              Our Main Asset
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Підтверджений результат: <span className="text-transparent bg-clip-text bg-gradient-to-r from-mech-accent to-green-400">наш подвійний двигун зростання працює.</span>
            </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Engine 1: Paid Acquisition */}
          <div className="bg-mech-900/80 border border-mech-accent/30 rounded-3xl p-8 relative overflow-hidden group hover:border-mech-accent/60 transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <DollarSign className="w-48 h-48" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                 <div className="bg-mech-accent/20 p-3 rounded-xl">
                    <Target className="w-8 h-8 text-mech-accent" />
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold text-white">Платний двигун</h3>
                   <div className="text-sm text-mech-accent font-semibold uppercase tracking-wide">Paid Acquisition</div>
                 </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-gray-400">Інвестовано в тест</span>
                  <span className="text-xl font-bold text-white">$1,200</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-gray-400">Якісних заявок</span>
                  <span className="text-xl font-bold text-white">47</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-gray-400">Вартість ліда (CPL)</span>
                  <span className="text-xl font-bold text-green-400">~$25</span>
                </div>
              </div>

              <div className="mt-8 bg-mech-accent/10 rounded-xl p-4 border border-mech-accent/20 text-center">
                 <span className="text-mech-accent font-bold">Прогнозоване масштабування</span>
              </div>
            </div>
          </div>

          {/* Engine 2: Organic Growth */}
          <div className="bg-mech-900/80 border border-green-500/30 rounded-3xl p-8 relative overflow-hidden group hover:border-green-500/60 transition-all">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <Flame className="w-48 h-48" />
            </div>

             <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                 <div className="bg-green-500/20 p-3 rounded-xl">
                    <Users className="w-8 h-8 text-green-500" />
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold text-white">Органічний двигун</h3>
                   <div className="text-sm text-green-500 font-semibold uppercase tracking-wide">Organic Growth</div>
                 </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-gray-400">Органічних заявок</span>
                  <span className="text-xl font-bold text-white">23+</span>
                </div>
                 <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-gray-400">Витрати на рекламу</span>
                  <span className="text-xl font-bold text-green-400">$0</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-gray-400">Ефект</span>
                  <span className="text-right font-bold text-white text-sm">Продукт поширюється сам</span>
                </div>
              </div>

               <div className="mt-8 bg-green-500/10 rounded-xl p-4 border border-green-500/20 text-center">
                 <span className="text-green-500 font-bold">Сильний Product-Market Fit</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 text-center max-w-2xl mx-auto">
           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center justify-center gap-4">
              <CheckCircle className="w-6 h-6 text-purple-500" />
              <p className="text-gray-300">
                <span className="font-bold text-white">Ключовий висновок:</span> 10% всіх заявок надійшли з Європи, що доводить глобальний попит і потенціал ціни x3.
              </p>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Traction;