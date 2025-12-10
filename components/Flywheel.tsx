import React from 'react';
import { Smartphone, Link, Database, Zap, Globe, Wrench, Users, Brain, Activity, Factory, Package } from 'lucide-react';

const steps = [
  {
    icon: <Smartphone className="w-8 h-8 text-mech-accent" />,
    title: "1. Залучення автовласника",
    desc: "Автовласники завантажують безкоштовний додаток — «цифрову сервісну книжку». Ми даємо цінність водіям."
  },
  {
    icon: <Link className="w-8 h-8 text-purple-500" />,
    title: "2. З'єднання",
    desc: "З'єднуємо з сервісом, передаючи повну історію авто та готовий чек-лист необхідних робіт."
  },
  {
    icon: <Database className="w-8 h-8 text-green-500" />,
    title: "3. «Захоплення» СТО",
    desc: "Надаємо їм безкоштовний доступ до нашої CRM для обробки «гарячого» клієнта, інтегруючи їх в екосистему."
  },
  {
    icon: <Zap className="w-8 h-8 text-mech-highlight" />,
    title: "4. Монетизація",
    desc: "Пропонуємо СТО преміум-тарифи з незамінними інструментами, від яких вони вже не зможуть відмовитись."
  }
];

const Flywheel: React.FC = () => {
  return (
    <section id="solution" className="py-24 bg-mech-900 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ми йдемо від клієнта, <span className="text-mech-accent">щоб безкоштовно "підключати" весь ринок СТО.</span>
          </h2>
          <p className="text-xl text-gray-400">
            Наша B2C2B-стратегія запускає самопідсилюючий цикл, який дозволяє нам захоплювати ринок з мінімальними витратами, використовуючи автовласника як "троянського коня".
          </p>
        </div>

        {/* Visual Ecosystem Diagram */}
        <div className="relative w-full max-w-5xl mx-auto h-[450px] md:h-[600px] mb-20 hidden md:block">
            {/* Orbits */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] border border-mech-accent/20 rounded-full animate-spin-slow"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[650px] md:h-[650px] border border-purple-500/10 rounded-full animate-reverse-spin-slow"></div>

            {/* Center Globe */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-900 rounded-full shadow-[0_0_50px_rgba(59,130,246,0.5)] flex items-center justify-center z-10 border border-blue-400/30">
                 <Globe className="w-16 h-16 text-white opacity-90" strokeWidth={1} />
                 <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl"></div>
            </div>

            {/* NODES */}
            
            {/* MECHANIK (Top Right) */}
            <div className="absolute top-[10%] right-[15%] flex flex-col items-center gap-2 group z-20">
                <div className="p-4 bg-mech-800/80 backdrop-blur border border-green-500/30 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.1)] group-hover:scale-110 transition-transform duration-300 group-hover:border-green-500/60">
                     <Wrench className="text-green-400 w-8 h-8" />
                </div>
                <div className="text-green-400 font-bold tracking-widest text-sm bg-mech-900/80 px-2 py-0.5 rounded border border-green-500/20">MECHANIK</div>
            </div>

            {/* CLIENT (Right/Center) */}
            <div className="absolute top-[50%] right-[0%] -translate-y-1/2 flex flex-col items-center gap-2 group z-20">
                 <div className="p-4 bg-mech-800/80 backdrop-blur border border-mech-accent/30 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:scale-110 transition-transform duration-300 group-hover:border-mech-accent/60">
                    <Users className="text-mech-accent w-8 h-8" />
                </div>
                <div className="text-mech-accent font-bold tracking-widest text-sm bg-mech-900/80 px-2 py-0.5 rounded border border-mech-accent/20">CLIENT</div>
            </div>

            {/* CRM (Top Left) */}
            <div className="absolute top-[10%] left-[15%] flex flex-col items-center gap-2 group z-20">
                 <div className="p-4 bg-mech-800/80 backdrop-blur border border-mech-highlight/30 rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.1)] group-hover:scale-110 transition-transform duration-300 group-hover:border-mech-highlight/60">
                    <Activity className="text-mech-highlight w-8 h-8" />
                </div>
                <div className="text-mech-highlight font-bold tracking-widest text-sm bg-mech-900/80 px-2 py-0.5 rounded border border-mech-highlight/20">CRM</div>
            </div>
            
             {/* AI (Bottom Left) */}
            <div className="absolute bottom-[10%] left-[15%] flex flex-col items-center gap-2 group z-20">
                 <div className="p-4 bg-mech-800/80 backdrop-blur border border-purple-500/30 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.1)] group-hover:scale-110 transition-transform duration-300 group-hover:border-purple-500/60">
                    <Brain className="text-purple-500 w-8 h-8" />
                </div>
                <div className="text-purple-500 font-bold tracking-widest text-sm bg-mech-900/80 px-2 py-0.5 rounded border border-purple-500/20">AI</div>
            </div>

            {/* DEALER (Bottom Right) */}
            <div className="absolute bottom-[10%] right-[15%] flex flex-col items-center gap-2 group z-20">
                 <div className="p-4 bg-mech-800/80 backdrop-blur border border-orange-500/30 rounded-xl shadow-[0_0_20px_rgba(249,115,22,0.1)] group-hover:scale-110 transition-transform duration-300 group-hover:border-orange-500/60">
                    <Package className="text-orange-500 w-8 h-8" />
                </div>
                <div className="text-orange-500 font-bold tracking-widest text-sm bg-mech-900/80 px-2 py-0.5 rounded border border-orange-500/20">DEALER</div>
            </div>

            {/* MANUFACTURER (Left Center) */}
            <div className="absolute top-[50%] left-[0%] -translate-y-1/2 flex flex-col items-center gap-2 group z-20">
                 <div className="p-4 bg-mech-800/80 backdrop-blur border border-cyan-500/30 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.1)] group-hover:scale-110 transition-transform duration-300 group-hover:border-cyan-500/60">
                    <Factory className="text-cyan-500 w-8 h-8" />
                </div>
                <div className="text-cyan-500 font-bold tracking-widest text-sm bg-mech-900/80 px-2 py-0.5 rounded border border-cyan-500/20">MANUFACTURER</div>
            </div>

            {/* Connecting Lines (SVG) */}
             <svg className="absolute inset-0 w-full h-full pointer-events-none">
                 <defs>
                     <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                         <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                         <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.5" />
                         <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                     </linearGradient>
                 </defs>
                 
                 {/* CRM to Center */}
                 <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="url(#gradient-line)" strokeWidth="1" className="animate-pulse" />
                 {/* Mechanik to Center */}
                 <line x1="80%" y1="20%" x2="50%" y2="50%" stroke="url(#gradient-line)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '1s'}} />
                 {/* Client to Center */}
                 <line x1="90%" y1="50%" x2="50%" y2="50%" stroke="url(#gradient-line)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '0.5s'}} />
                 {/* AI to Center */}
                 <line x1="20%" y1="80%" x2="50%" y2="50%" stroke="url(#gradient-line)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '1.5s'}} />
                 {/* Dealer to Center */}
                 <line x1="80%" y1="80%" x2="50%" y2="50%" stroke="url(#gradient-line)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '2s'}} />
                 {/* Manufacturer to Center */}
                 <line x1="10%" y1="50%" x2="50%" y2="50%" stroke="url(#gradient-line)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '2.5s'}} />
             </svg>
        </div>

        {/* Existing Grid of Details */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="group relative bg-mech-800 p-8 rounded-2xl border border-white/5 hover:border-mech-accent/50 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-mech-accent/10">
              <div className="bg-mech-900 w-16 h-16 rounded-full flex items-center justify-center border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Flywheel;