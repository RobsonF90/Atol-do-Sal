/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, Users, Briefcase, Info, CreditCard, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ROOMS, POUSADA_INFO } from '../data';
import { BookingInquiry } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFormProps {
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export default function BookingForm({
  initialRoomId = "suite-standard",
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 2,
}: BookingFormProps) {
  // Setup default dates if none supplied
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(initialCheckIn || today);
  const [checkOut, setCheckOut] = useState(initialCheckOut || tomorrow);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomId);
  const [adults, setAdults] = useState(initialGuests > 4 ? 4 : initialGuests);
  const [children, setChildren] = useState(0);
  
  // Guest fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Success dialog state
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedWhatsAppLink, setGeneratedWhatsAppLink] = useState('');

  // Sync state with initial values when they change
  useEffect(() => {
    if (initialRoomId) setSelectedRoomId(initialRoomId);
  }, [initialRoomId]);

  useEffect(() => {
    if (initialCheckIn) setCheckIn(initialCheckIn);
    if (initialCheckOut) setCheckOut(initialCheckOut);
  }, [initialCheckIn, initialCheckOut]);

  useEffect(() => {
    if (initialGuests) {
      setAdults(initialGuests > 4 ? 4 : initialGuests);
    }
  }, [initialGuests]);

  // Calculations
  const dateIn = new Date(checkIn);
  const dateOut = new Date(checkOut);
  const timeDifference = dateOut.getTime() - dateIn.getTime();
  const nights = Math.max(1, Math.ceil(timeDifference / (1000 * 3600 * 24))) || 1;

  const selectedRoom = ROOMS.find(r => r.id === selectedRoomId) || ROOMS[0];
  const pricePerNight = selectedRoom.pricePerNight;
  const totalCost = pricePerNight * nights;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create message copy for WhatsApp
    const message = `Olá! Gostaria de consultar disponibilidade para uma reserva na Pousada Atol do Sal:\n\n` +
      `• *Hóspede:* ${name}\n` +
      `• *Acomodação:* ${selectedRoom.name}\n` +
      `• *Check-In:* ${checkIn.split('-').reverse().join('/')}\n` +
      `• *Check-Out:* ${checkOut.split('-').reverse().join('/')}\n` +
      `• *Nights:* ${nights} ${nights === 1 ? 'noite' : 'noites'}\n` +
      `• *Adultos:* ${adults}\n` +
      `• *Crianças:* ${children}\n` +
      `• *Estimativa:* R$ ${totalCost.toFixed(2)} (diária R$ ${pricePerNight})\n` +
      `• *Contato:* Tel ${phone} / Email ${email}\n` +
      (notes ? `• *Observações:* ${notes}\n` : '') +
      `\nPor favor, confirmem a disponibilidade para mim! Obrigado.`;

    const encodedMessage = encodeURIComponent(message);
    const link = `https://wa.me/${POUSADA_INFO.formattedPhone}?text=${encodedMessage}`;
    setGeneratedWhatsAppLink(link);
    setShowSuccess(true);
  };

  return (
    <section id="reservas" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Beach Blob */}
      <div className="absolute top-1/2 -right-64 w-[600px] h-[600px] bg-amber-400/5 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Motor de Reservas</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Consulte Sua Disponibilidade
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Simule os valores e solicite sua reserva instantânea diretamente com nossa equipe via WhatsApp. Garantimos as melhores tarifas para reservas diretas.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Booking Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl p-6 sm:p-10 border border-gray-100">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-6 pb-4 border-b border-gray-100 flex items-center space-x-2">
              <Calendar className="w-6 h-6 text-blue-800" />
              <span>1. Detalhes da sua Hospedagem</span>
            </h3>

            <form onSubmit={handleInquirySubmit} className="space-y-6">
              
              {/* Date selection grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Check-In</label>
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
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Check-Out</label>
                  <input
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Room Selection & Capacity */}
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Quarto / Suíte</label>
                  <select
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                  >
                    {ROOMS.map((r) => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Adultos</label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                  >
                    <option value={1}>1 Adulto</option>
                    <option value={2}>2 Adultos</option>
                    <option value={3}>3 Adultos</option>
                    <option value={4}>4 Adultos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Crianças</label>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                  >
                    <option value={0}>Nenhuma criança</option>
                    <option value={1}>1 Criança</option>
                    <option value={2}>2 Crianças</option>
                  </select>
                </div>
              </div>

              {/* Guest personal data */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-6 pt-6 border-t border-gray-100 flex items-center space-x-2">
                <Users className="w-6 h-6 text-blue-800" />
                <span>2. Dados de Contato</span>
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Seu Nome Completo</label>
                  <input
                    type="text"
                    placeholder="Ex: João da Silva Santos"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Telefone com DDD</label>
                  <input
                    type="tel"
                    placeholder="Ex: (91) 98861-5921"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">E-mail</label>
                  <input
                    type="email"
                    placeholder="Ex: joao@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Solicitações Especiais / Observações</label>
                  <textarea
                    rows={3}
                    placeholder="Ex: Cama de solteiro extra, berço para bebê, andar superior, horário previsto de check-in..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Consultar Disponibilidade por WhatsApp</span>
              </button>

            </form>
          </div>

          {/* Pricing simulation & integrations card */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Live Pricing Summary card */}
            <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />

              <h4 className="font-serif text-lg font-bold text-amber-300 border-b border-white/10 pb-4 mb-6">
                Resumo da Simulação
              </h4>

              <div className="space-y-4 text-sm font-light">
                <div className="flex justify-between">
                  <span className="text-gray-300">Acomodação:</span>
                  <span className="font-bold text-right text-white">{selectedRoom.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Diárias calculadas:</span>
                  <span className="font-semibold text-white">{nights} {nights === 1 ? 'noite' : 'noites'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Valor unitário:</span>
                  <span className="font-semibold text-white">R$ {pricePerNight.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Hóspedes:</span>
                  <span className="font-semibold text-white">{adults} {adults === 1 ? 'adulto' : 'adultos'} {children > 0 ? `+ ${children} ${children === 1 ? 'criança' : 'crianças'}` : ''}</span>
                </div>
                
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-base text-amber-300 font-semibold">Valor Estimado Total:</span>
                  <div className="text-right">
                    <span className="text-2xl font-serif font-bold text-white">R$ {totalCost.toFixed(2)}</span>
                    <span className="text-[10px] text-gray-300 block">Sem taxas ocultas</span>
                  </div>
                </div>
              </div>

              {/* Guarantee points */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-[11px] text-gray-300">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Garantia de menor preço</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cancelamento flexível</span>
                </div>
              </div>
            </div>

            {/* Premium Future Integration Module Info */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-md">
              <h4 className="font-serif text-base font-bold text-slate-800 mb-4 flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-blue-900" />
                <span>Integração de Canais GDS</span>
              </h4>
              <p className="text-gray-500 text-xs leading-relaxed mb-6">
                Preparando sincronização automática em tempo real com os principais motores de reservas mundiais. Em breve, você poderá sincronizar diretamente com:
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="border border-slate-100 bg-slate-50/50 p-3 rounded-xl flex items-center justify-between opacity-80">
                  <span className="font-semibold text-blue-900">Booking.com</span>
                  <span className="text-[8px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-mono">SOON</span>
                </div>
                <div className="border border-slate-100 bg-slate-50/50 p-3 rounded-xl flex items-center justify-between opacity-80">
                  <span className="font-semibold text-slate-700">Cloudbeds</span>
                  <span className="text-[8px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-mono">SOON</span>
                </div>
                <div className="border border-slate-100 bg-slate-50/50 p-3 rounded-xl flex items-center justify-between opacity-80">
                  <span className="font-semibold text-slate-700">Hotelbeds</span>
                  <span className="text-[8px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-mono">SOON</span>
                </div>
                <div className="border border-slate-100 bg-slate-50/50 p-3 rounded-xl flex items-center justify-between opacity-80">
                  <span className="font-semibold text-blue-950">Motor Próprio</span>
                  <span className="text-[8px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">READY</span>
                </div>
              </div>

              <div className="mt-6 flex items-start space-x-2.5 text-[11px] text-slate-400 bg-slate-50 p-3 rounded-xl">
                <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>Atualmente, reservas via WhatsApp possuem 10% de desconto sob a diária padrão de balcão. Aproveite!</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Booking Success Dialogue Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[110] flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 text-center text-slate-800 relative border border-gray-100"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-blue-950 mb-2">Simulação Criada com Sucesso!</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Sua solicitação de reserva para a <strong>{selectedRoom.name}</strong> ({nights} {nights === 1 ? 'noite' : 'noites'}) foi preparada. Clique no botão abaixo para ser direcionado ao WhatsApp da pousada e confirmar as datas com nossos atendentes.
              </p>

              <div className="bg-slate-50 border border-gray-100 p-4 rounded-xl text-left text-xs mb-6 space-y-1.5 font-mono text-gray-600">
                <p><strong>Nome:</strong> {name}</p>
                <p><strong>Check-In:</strong> {checkIn.split('-').reverse().join('/')}</p>
                <p><strong>Check-Out:</strong> {checkOut.split('-').reverse().join('/')}</p>
                <p><strong>Diárias:</strong> R$ {totalCost.toFixed(2)}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowSuccess(false)}
                  className="w-full sm:w-1/3 bg-gray-100 hover:bg-gray-200 text-slate-700 font-semibold py-3 rounded-xl transition cursor-pointer text-sm"
                >
                  Voltar
                </button>
                <a
                  href={generatedWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-2/3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition shadow-md flex items-center justify-center space-x-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar para o WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
