/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MapPin, Compass, Car, Map, ArrowRight } from 'lucide-react';
import { POUSADA_INFO } from '../data';

interface Attraction {
  name: string;
  distance: string;
  description: string;
  type: 'beach' | 'nature' | 'monument';
}

export default function Location() {
  const [selectedAttraction, setSelectedAttraction] = useState<number>(0);

  const localAttractions: Attraction[] = [
    {
      name: "Praia do Atalaia",
      distance: "5-7 min de carro",
      description: "A famosa praia de Salinas onde os carros entram na areia durante a maré baixa. Possui excelente infraestrutura de barracas rústicas e gastronomia à base de frutos do mar frescos.",
      type: 'beach',
    },
    {
      name: "Lago da Coca-Cola",
      distance: "8 min de carro",
      description: "Lago de águas doces e escuras devido à vegetação local, ideal para um banho refrescante de água doce e passeios com as crianças.",
      type: 'nature',
    },
    {
      name: "Orla do Maçarico",
      distance: "12 min de carro",
      description: "Calçadão perfeito para caminhadas de fim de tarde, repleto de bares, restaurantes regionais, quadras de esporte e lojas de artesanato.",
      type: 'nature',
    },
    {
      name: "Farol de Salinópolis",
      distance: "10 min de carro",
      description: "Marco histórico e visual da cidade, símbolo da navegação costeira na região norte.",
      type: 'monument',
    }
  ];

  // Standard Google Maps public embed URL for Pousada Atol do Sal, Salinópolis, PA
  const googleMapsEmbedUrl = "https://maps.google.com/maps?q=Pousada%20Atol%20do%20Sal,%20Salinópolis,%20PA&t=&z=14&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="localizacao" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Localização Exclusiva</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Próximo a Tudo em Salinópolis
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Estamos estrategicamente localizados na Alameda Atalaia, facilitando seu trajeto rápido para a Praia do Atalaia e também para o centrinho gastronômico da cidade.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info & Points of Interest */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shrink-0 mt-1 shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-slate-900">Endereço da Pousada</h4>
                    <p className="text-gray-500 text-sm leading-relaxed mt-1 font-light">
                      {POUSADA_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200/50 flex gap-4 text-xs font-semibold text-slate-700">
                  <div className="flex items-center space-x-1.5">
                    <Car className="w-4 h-4 text-emerald-600" />
                    <span>Estacionamento Grátis</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Compass className="w-4 h-4 text-blue-600" />
                    <span>Acesso Fácil</span>
                  </div>
                </div>
              </div>

              {/* Tourist Attractions interactive guide */}
              <div className="space-y-4">
                <h4 className="font-serif text-base font-bold text-slate-800 flex items-center space-x-2">
                  <Map className="w-5 h-5 text-blue-900" />
                  <span>Atrações Locais Próximas</span>
                </h4>

                <div className="grid grid-cols-2 gap-2.5">
                  {localAttractions.map((attraction, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedAttraction(idx)}
                      className={`p-3 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                        selectedAttraction === idx
                          ? 'bg-blue-900 text-white border-blue-900 shadow-lg'
                          : 'bg-white text-slate-700 border-gray-100 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-xs font-bold leading-tight truncate">{attraction.name}</span>
                      <span className={`block text-[10px] mt-0.5 ${selectedAttraction === idx ? 'text-amber-300' : 'text-gray-400'}`}>
                        {attraction.distance}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Attraction Detail display card */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 min-h-[140px] flex flex-col justify-between">
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-light">
                    {localAttractions[selectedAttraction].description}
                  </p>
                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-blue-900 mt-3 uppercase tracking-wider">
                    <span>Distância aproximada:</span>
                    <strong className="text-blue-950 font-extrabold">{localAttractions[selectedAttraction].distance}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* General CTA button */}
            <a
              href="https://maps.google.com/?q=Pousada+Atol+do+Sal+Salinopolis"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-blue-900 hover:bg-blue-950 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-blue-900/10 transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
            >
              <span>Como Chegar (Google Maps)</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right panel: Live Map Frame */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-2xl border border-gray-100 relative min-h-[350px] lg:min-h-auto bg-slate-100">
            <iframe
              src={googleMapsEmbedUrl}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Mapa de localização Pousada Atol do Sal"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
