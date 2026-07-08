/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { POUSADA_INFO } from '../data';

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Início', id: 'inicio' },
    { name: 'A Pousada', id: 'sobre' },
    { name: 'Acomodações', id: 'acomodacoes' },
    { name: 'Comodidades', id: 'comodidades' },
    { name: 'Galeria', id: 'galeria' },
    { name: 'Avaliações', id: 'avaliacoes' },
    { name: 'Como Chegar', id: 'localizacao' },
    { name: 'Contato', id: 'contato' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md py-4 text-gray-800 border-b border-blue-50/20'
          : 'bg-gradient-to-b from-black/60 to-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Branding */}
          <div 
            onClick={() => scrollToSection('inicio')} 
            className="cursor-pointer flex flex-col justify-center select-none"
          >
            <span className={`font-serif text-xl sm:text-2xl font-semibold tracking-wide transition-colors duration-300 ${isScrolled ? 'text-blue-900' : 'text-white'}`}>
              Atol do Sal
            </span>
            <span className={`text-[10px] uppercase tracking-[0.25em] font-mono -mt-1 ${isScrolled ? 'text-amber-600' : 'text-amber-200'}`}>
              Pousada • Salinas
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1 group ${
                  isScrolled 
                    ? 'text-gray-600 hover:text-blue-900' 
                    : 'text-gray-100 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  isScrolled ? 'bg-blue-800' : 'bg-amber-300'
                }`} />
              </button>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={`https://wa.me/${POUSADA_INFO.formattedPhone}?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20na%20Pousada%20Atol%20do%20Sal.`}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300 border ${
                isScrolled
                  ? 'border-emerald-500 text-emerald-700 bg-emerald-50/50 hover:bg-emerald-500 hover:text-white'
                  : 'border-white/40 text-white hover:bg-white/15'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenBooking}
              className={`flex items-center space-x-2 text-xs font-semibold px-5 py-2.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 ${
                isScrolled
                  ? 'bg-blue-800 text-white hover:bg-blue-900 hover:shadow-lg'
                  : 'bg-amber-400 text-slate-900 hover:bg-amber-300 hover:shadow-lg'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Reservar Agora</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={onOpenBooking}
              className={`sm:hidden p-2 rounded-full ${
                isScrolled ? 'bg-blue-800 text-white' : 'bg-amber-400 text-slate-900'
              }`}
              aria-label="Reservar"
            >
              <CalendarCheck className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-none transition-colors duration-300 ${
                isScrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`lg:hidden fixed top-[72px] left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out transform origin-top ${
          isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-blue-50/50 px-4 py-2.5 rounded-lg transition-colors duration-200"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${POUSADA_INFO.formattedPhone}?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20na%20Pousada%20Atol%20do%20Sal.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 text-sm font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 py-3 rounded-xl hover:bg-emerald-100 transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              <span>Chamar no WhatsApp</span>
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="flex items-center justify-center space-x-2 text-sm font-semibold bg-blue-800 text-white py-3 rounded-xl shadow-md hover:bg-blue-900 transition-colors duration-200"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Fazer uma Reserva</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
