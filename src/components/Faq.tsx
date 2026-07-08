/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { FAQS } from '../data';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Dúvidas Frequentes</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Tem alguma dúvida sobre hospedagem, reservas ou localização em Salinas? Confira nossas respostas rápidas.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300"
              >
                {/* Accordion Header Trigger */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 sm:p-8 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start space-x-4 pr-4">
                    <HelpCircle className="w-5.5 h-5.5 text-blue-800 shrink-0 mt-0.5" />
                    <span className="font-serif text-sm sm:text-base font-bold text-slate-800 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-slate-50 border border-gray-100 flex items-center justify-center shrink-0 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-blue-50 border-blue-100 text-blue-900' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Body Content */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[500px] border-t border-gray-50' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 sm:p-8 bg-slate-50/50 text-gray-600 text-xs sm:text-sm leading-relaxed font-light">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 hidden sm:flex">
              <MessageCircleQuestion className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-slate-800">Ainda tem dúvidas?</h4>
              <p className="text-gray-500 text-xs sm:text-sm font-light mt-0.5">Nossa equipe está disponível no WhatsApp para te ajudar a qualquer momento.</p>
            </div>
          </div>
          <a
            href="https://wa.me/5591988615921?text=Olá!%20Tenho%20uma%20dúvida%20sobre%20a%20hospedagem%20na%20Pousada%20Atol%20do%20Sal."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300 text-sm cursor-pointer inline-flex items-center space-x-2 shrink-0"
          >
            <span>Falar Conosco</span>
          </a>
        </div>

      </div>
    </section>
  );
}
