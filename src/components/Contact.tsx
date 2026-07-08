/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquareCode, CheckCircle2, Award } from 'lucide-react';
import { POUSADA_INFO } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Simulate sending form content
    setIsSubmitted(true);
    
    // Reset state after a delay
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contato" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Fale Conosco</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Central de Atendimento
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Tem alguma dúvida ou gostaria de fazer uma reserva especial? Envie uma mensagem pelo formulário ou nos chame diretamente pelo WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Quick Contact Details Card */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm flex-1">
              <h3 className="font-serif text-xl font-bold text-slate-900 pb-3 border-b border-gray-200/50">
                Informações de Contato
              </h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">Telefone Comercial</span>
                    <a href={`tel:${POUSADA_INFO.formattedPhone}`} className="text-slate-800 font-semibold hover:text-blue-900 transition-colors text-sm sm:text-base">
                      {POUSADA_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">E-mail</span>
                    <a href={`mailto:${POUSADA_INFO.email}`} className="text-slate-800 font-semibold hover:text-blue-900 transition-colors text-sm sm:text-base break-all">
                      {POUSADA_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">Localização</span>
                    <span className="text-slate-700 text-xs sm:text-sm leading-relaxed block">
                      {POUSADA_INFO.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Giant WhatsApp Banner Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between">
              {/* Overlay graphics */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-2xl" />

              <div className="space-y-3 relative z-10">
                <span className="inline-flex items-center space-x-1.5 bg-white/20 border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-ping" />
                  <span>Atendimento Online</span>
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-bold">Reserva Direta Garantida</h4>
                <p className="text-emerald-50 text-xs leading-relaxed font-light">
                  Chame agora no WhatsApp para falar diretamente com nosso setor de reservas, tirar dúvidas sobre as tarifas e datas exclusivas.
                </p>
              </div>

              <div className="mt-8 relative z-10">
                <a
                  href={`https://wa.me/${POUSADA_INFO.formattedPhone}?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20na%20Pousada%20Atol%20do%20Sal.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-emerald-800 hover:bg-emerald-50 font-semibold py-4 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
                >
                  <MessageSquareCode className="w-5 h-5" />
                  <span>Falar no WhatsApp Agora</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right panel: Modern Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl p-6 sm:p-10 border border-gray-100 flex flex-col justify-center min-h-[480px]">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12 space-y-4"
                  key="success-form"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-blue-950">Mensagem Enviada!</h3>
                  <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
                    Agradecemos o seu contato. Nossa equipe analisará sua solicitação e entrará em contato por e-mail ou telefone o mais breve possível.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                  key="contact-form"
                >
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">Enviar Mensagem</h3>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">Preencha o formulário e responderemos em até 24 horas úteis.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Seu Nome Completo</label>
                      <input
                        type="text"
                        placeholder="Ex: Ana Clara Santos"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800"
                        required
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Telefone Comercial</label>
                        <input
                          type="tel"
                          placeholder="Ex: (91) 98861-5921"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Seu E-mail</label>
                        <input
                          type="email"
                          placeholder="Ex: ana@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sua Mensagem</label>
                      <textarea
                        rows={4}
                        placeholder="Escreva sua dúvida, sugestão ou solicitação de hospedagem especial..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 resize-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-900 hover:bg-blue-950 text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 text-sm cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Enviar Mensagem</span>
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
