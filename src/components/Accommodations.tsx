/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Wifi, Snowflake, Tv, ShieldAlert, Check, Users, ShieldCheck } from 'lucide-react';
import { ROOMS } from '../data';
import { Room } from '../types';

interface AccommodationsProps {
  onSelectRoom: (roomId: string) => void;
}

export default function Accommodations({ onSelectRoom }: AccommodationsProps) {
  const [filter, setFilter] = useState<'all' | 'couples' | 'family'>('all');

  const filteredRooms = ROOMS.filter(room => {
    if (filter === 'couples') return room.capacity.adults === 2 && room.capacity.children === 0;
    if (filter === 'family') return room.capacity.adults >= 2 && room.capacity.children > 0;
    return true;
  });

  return (
    <section id="acomodacoes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Acomodações de Charme</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Nossas Suítes e Quartos
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Selecione a acomodação ideal para a sua estadia. Todas as nossas suítes contam com enxoval completo, higienização rigorosa e ar-condicionado silencioso.
          </p>

          {/* Dynamic Filter Buttons */}
          <div className="flex justify-center items-center gap-2 pt-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-blue-900 text-white shadow-md'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Ver Todas
            </button>
            <button
              onClick={() => setFilter('couples')}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === 'couples'
                  ? 'bg-blue-900 text-white shadow-md'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Para Casais
            </button>
            <button
              onClick={() => setFilter('family')}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === 'family'
                  ? 'bg-blue-900 text-white shadow-md'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Para Famílias
            </button>
          </div>
        </div>

        {/* Accommodations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room: Room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Card Image Cover */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Price Tag Overlay */}
                <div className="absolute top-4 left-4 bg-blue-950/90 backdrop-blur-md text-white px-4 py-2 rounded-xl border border-white/10 flex flex-col items-start shadow-lg">
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-amber-300">A partir de</span>
                  <span className="font-serif text-lg font-bold">R$ {room.pricePerNight}<span className="text-xs font-normal text-gray-300"> /diária</span></span>
                </div>

                {/* Capacity Badge */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-blue-800" />
                  <span>Acomoda até {room.capacity.adults + room.capacity.children} pessoas</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 group-hover:text-blue-900 transition-colors duration-200">
                      {room.name}
                    </h3>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed font-light">
                    {room.description}
                  </p>

                  {/* Size and Bed Details */}
                  <div className="flex gap-4 py-2 border-y border-gray-100 text-xs text-gray-600 font-medium">
                    <div>
                      <span className="text-gray-400 font-normal">Tamanho:</span> {room.size}
                    </div>
                    <div className="border-l border-gray-200 pl-4">
                      <span className="text-gray-400 font-normal">Cama:</span> {room.bedType}
                    </div>
                  </div>

                  {/* Highlights checklist */}
                  <div className="pt-2 space-y-1.5">
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-gray-400">Incluso no quarto:</span>
                    <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs text-gray-700">
                      <div className="flex items-center space-x-1.5">
                        <Snowflake className="w-3.5 h-3.5 text-blue-600" />
                        <span>Ar-condicionado</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Tv className="w-3.5 h-3.5 text-blue-600" />
                        <span>TV de Tela Plana</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Wifi className="w-3.5 h-3.5 text-blue-600" />
                        <span>Wi-Fi Gratuito</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Check className="w-3.5 h-3.5 text-blue-600" />
                        <span>Banheiro Privativo</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => onSelectRoom(room.id)}
                  className="w-full bg-blue-900 hover:bg-blue-950 text-white font-semibold py-3 sm:py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01] active:scale-95 cursor-pointer text-sm"
                >
                  Reservar esta Suíte
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Security Warning / Alert Badge */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start space-x-4 max-w-3xl mx-auto">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-amber-900 text-sm">Atenção com as Marés de Salinópolis</h4>
            <p className="text-xs text-amber-700 leading-relaxed mt-1">
              Ao visitar a Praia do Atalaia com veículo, fique sempre atento à tábua de marés. Nossa recepção disponibiliza a programação atualizada diariamente para você curtir a praia com total tranquilidade e segurança.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
