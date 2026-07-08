/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Heart, Sparkles, MapPin, Award } from 'lucide-react';
import { POUSADA_INFO } from '../data';

export default function About() {
  const highlights = [
    {
      icon: Heart,
      title: "Ambiente Familiar",
      description: "Um espaço caloroso e acolhedor planejado especialmente para o descanso e segurança de sua família.",
      color: "bg-pink-50 text-pink-600 border-pink-100",
    },
    {
      icon: Sparkles,
      title: "Quartos Confortáveis",
      description: "Suítes totalmente climatizadas com ar split, Wi-Fi estável, frigobar e enxoval impecável.",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      icon: Award,
      title: "Excelente Atendimento",
      description: "Hospitalidade calorosa do Pará, com equipe dedicada a tornar cada momento da sua estadia perfeito.",
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      icon: MapPin,
      title: "Localização Estratégica",
      description: "Situada na rota principal da Praia do Atalaia, facilitando o acesso à praia e à gastronomia local.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide">
              <span>HOSPITALIDADE EXCLUSIVA</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight leading-tight">
              O seu refúgio de tranquilidade no litoral paraense.
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-light">
              {POUSADA_INFO.aboutText}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <div className="flex items-center space-x-2 text-slate-800 font-medium text-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <span>Estacionamento Seguro</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-800 font-medium text-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <span>Wi-Fi em toda a pousada</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-800 font-medium text-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <span>Piscina de Uso Livre</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] border border-gray-100">
              <img
                src="/src/assets/images/pousada_pool_area_1783540150746.jpg"
                alt="Piscina Atol do Sal com coqueiros"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Ambient Background Accents */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl -z-10" />

            {/* Quick Stat Badge */}
            <div className="absolute -bottom-6 left-6 bg-white rounded-2xl shadow-xl p-5 border border-blue-50/50 flex items-center space-x-4 z-20">
              <div className="w-12 h-12 rounded-full bg-blue-900 text-white flex items-center justify-center font-serif text-lg font-bold">
                5★
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Avaliação Google</p>
                <p className="text-sm font-bold text-slate-800">Mais de 100 avaliações positivas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="bg-white hover:bg-gradient-to-br hover:from-white hover:to-blue-50/30 p-6 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${item.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
