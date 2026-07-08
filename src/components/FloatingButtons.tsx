/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { POUSADA_INFO } from '../data';

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center space-y-3.5">
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 bg-white hover:bg-slate-50 text-blue-950 rounded-full flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

      {/* Floating WhatsApp Bubble with Pulse Ripple Effects */}
      <a
        href={`https://wa.me/${POUSADA_INFO.formattedPhone}?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20na%20Pousada%20Atol%20do%20Sal.`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group w-14 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Chamar no WhatsApp"
      >
        {/* Breathing double ripple pulse animations */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping opacity-75 -z-10" />
        <span className="absolute -inset-1.5 rounded-full bg-emerald-500/20 animate-pulse -z-10" />

        <MessageCircle className="w-7 h-7 text-white fill-white" />

        {/* Hover label tooltips */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900/90 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-slate-800">
          Reservar pelo WhatsApp
        </span>
      </a>

    </div>
  );
}
