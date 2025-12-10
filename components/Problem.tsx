import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { FileSpreadsheet, TrendingDown, AlertTriangle } from 'lucide-react';

const data = [
  { name: 'Analog / Paper / Excel', value: 50, color: '#ef4444' }, // Red for problem
  { name: 'Digitized', value: 50, color: '#3b82f6' }, // Blue for potential
];

const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-mech-800 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-mech-highlight mb-4">
             <AlertTriangle className="w-6 h-6" />
             <span className="font-bold tracking-widest uppercase text-sm">Проблема</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            50% автосервісів досі працюють в блокнотах та Excel.
          </h2>
          <p className="text-xl text-gray-400">
             Це не припущення. Це дані з наших перших 70+ органічних заявок. Ринок технологічно застряг у минулому столітті.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Chart Visualization */}
          <div className="bg-mech-900/50 p-8 rounded-2xl border border-white/5 relative">
            <h3 className="text-center text-lg font-semibold mb-6">Технологічна прірва ринку</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#171717', border: '1px solid #333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-6">
                <span className="text-4xl font-bold text-white">50%</span>
                <span className="text-sm text-gray-400">Excel / Папір</span>
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>Застарілі методи</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span>Інші</span>
                </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="bg-red-500/10 p-4 rounded-lg h-min">
                <FileSpreadsheet className="w-8 h-8 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Тотальний хаос</h3>
                <p className="text-gray-400">
                   Відсутність системного обліку перетворює бізнес на хаос, де неможливо планувати завантаження та контролювати ресурси.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-orange-500/10 p-4 rounded-lg h-min">
                <TrendingDown className="w-8 h-8 text-orange-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Втрата до 30% прибутку</h3>
                <p className="text-gray-400">
                  Неефективність процесів, втрачені клієнти та "загублені" запчастини коштують сервісам третини їхнього потенційного доходу.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
               <div className="bg-gray-700/30 p-4 rounded-lg h-min">
                 <AlertTriangle className="w-8 h-8 text-gray-300" />
               </div>
               <div>
                 <h3 className="text-xl font-bold mb-2">Абсолютна недовіра</h3>
                 <p className="text-gray-400">
                   Кінцевий споживач — автовласник — не довіряє "гаражному" підходу без прозорої історії та цифрових звітів.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;