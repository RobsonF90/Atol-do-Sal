/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as LucideIcons from 'lucide-react';
import { AMENITIES } from '../data';

export default function Amenities() {
  return (
    <section id="comodidades" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full text-emerald-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Serviços & Conforto</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Tudo Pronto Para Sua Estadia
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Da recepção acolhedora à nossa maravilhosa piscina cristalina, desfrute de comodidades completas que tornam sua viagem inesquecível.
          </p>
        </div>

        {/* Grid of Amenities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {AMENITIES.map((amenity) => {
            // Dynamically resolve lucide icons
            const IconComponent = (LucideIcons as any)[amenity.iconName] || LucideIcons.HelpCircle;

            return (
              <div
                key={amenity.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start text-left"
              >
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-800 flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6 stroke-[1.75]" />
                </div>

                <h3 className="font-serif text-lg font-semibold text-slate-900 mb-2">
                  {amenity.title}
                </h3>
                
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Decorative Highlights Bar */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-950 rounded-2xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Wave Decor Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-0" />

          <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center text-center md:text-left">
            <div className="md:col-span-2 space-y-2">
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-amber-300">Café da Manhã Regional Incluso</h4>
              <p className="text-gray-200 text-xs sm:text-sm leading-relaxed max-w-2xl font-light">
                Comece seus dias em Salinas com um buffet repleto de delícias regionais do Pará, bolos caseiros, pão quentinho, tapioca e frutas da época fresquinhas. Tudo preparado com muito amor.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <span className="inline-flex items-center space-x-2 bg-amber-400 text-slate-900 px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-md hover:scale-105 active:scale-95 transition-all">
                Incluso nas Diárias
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
