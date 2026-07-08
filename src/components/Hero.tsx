/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Users, ChevronRight, Phone } from 'lucide-react';
import { POUSADA_INFO } from '../data';
import { motion } from 'motion/react';

interface HeroProps {
  onSearch: (searchParams: { checkIn: string; checkOut: string; guests: number }) => void;
  onOpenBooking: () => void;
}

export default function Hero({ onSearch, onOpenBooking }: HeroProps) {
  // Get today and tomorrow for default dates
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ checkIn, checkOut, guests });
    // Scroll to the booking section
    const bookingSection = document.getElementById('reservas');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Elegant Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/pousada_hero_1783540097070.jpg"
          alt="Pousada Atol do Sal piscina"
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/85 via-blue-900/60 to-black/70" />
        
        {/* Abstract Sea Waves Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent z-10" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center lg:text-left flex flex-col justify-center min-h-[calc(100vh-80px)]">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy */}
          <div className="lg:col-span-7 text-white space-y-6 sm:space-y-8">
            <div className="inline-flex items-center space-x-2 bg-amber-400/20 backdrop-blur-md border border-amber-400/30 px-4 py-1.5 rounded-full text-amber-300 text-xs sm:text-sm font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Sua Melhor Opção em Salinópolis</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight">
              {POUSADA_INFO.tagline}
            </h1>

            <p className="text-gray-200 text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {POUSADA_INFO.description}
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-slate-900 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-amber-400/20 hover:scale-[1.02] active:scale-95 transition-all duration-300"
              >
                <span>Reservar Agora</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <a
                href={`https://wa.me/${POUSADA_INFO.formattedPhone}?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20na%20Pousada%20Atol%20do%20Sal.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300"
              >
                <Phone className="w-5 h-5 text-emerald-400" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Search Widget */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8 border border-white text-slate-800">
              <div className="text-center lg:text-left mb-6">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-blue-950">Planeje sua Estadia</h3>
                <p className="text-sm text-gray-500 mt-1">Insira as datas para ver a estimativa de valores</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Check-In */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-800" />
                    <span>Check-In</span>
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      if (e.target.value >= checkOut) {
                        const nextDay = new Date(new Date(e.target.value).getTime() + 86400000).toISOString().split('T')[0];
                        setCheckOut(nextDay);
                      }
                    }}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all duration-200"
                    required
                  />
                </div>

                {/* Check-Out */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-800" />
                    <span>Check-Out</span>
                  </label>
                  <input
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all duration-200"
                    required
                  />
                </div>

                {/* Hóspedes */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-blue-800" />
                    <span>Hóspedes</span>
                  </label>
                  <div className="relative">
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 appearance-none transition-all duration-200"
                    >
                      <option value={1}>1 Hóspede</option>
                      <option value={2}>2 Hóspedes</option>
                      <option value={3}>3 Hóspedes</option>
                      <option value={4}>4 Hóspedes</option>
                      <option value={5}>5 Hóspedes</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer mt-6"
                >
                  <span>Ver Disponibilidade</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
