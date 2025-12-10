import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/5 text-center text-gray-500 text-sm">
      <div className="container mx-auto px-6">
        <div className="mb-4">
          <span className="text-2xl font-bold text-white tracking-tight">MECH.CAPITAL</span>
        </div>
        <p>&copy; {new Date().getFullYear()} MECH Capital. All rights reserved.</p>
        <p className="mt-2">Kyiv, Ukraine • Global Ambitions</p>
      </div>
    </footer>
  );
};

export default Footer;