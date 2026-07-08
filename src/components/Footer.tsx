/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Mail, MapPin, Instagram, Calendar } from 'lucide-react';
import { POUSADA_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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

  const links = [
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
    <footer className="bg-slate-950 text-white pt-20 pb-8 border-t border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-wide text-white">
                Pousada Atol do Sal
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-amber-400">
                Salinópolis • Pará
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
              O seu refúgio ideal de conforto, hospitalidade paraense e excelente custo-benefício, localizado a poucos minutos da famosa Praia do Atalaia.
            </p>
            {/* Instagram link */}
            <div className="pt-2">
              <a
                href={POUSADA_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-semibold bg-white/5 border border-white/10 hover:border-amber-400 hover:text-amber-300 px-4 py-2.5 rounded-xl transition duration-300"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>@pousadaatoldosal</span>
              </a>
            </div>
          </div>

          {/* Quick Links navigation */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-bold text-amber-400 tracking-wide uppercase">
              Links Rápidos
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-400">
              {links.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-amber-300 transition-colors text-left cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Direct contact */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="font-serif text-base font-bold text-amber-400 tracking-wide uppercase">
              Atendimento & Contato
            </h4>
            
            <div className="space-y-3.5 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4.5 h-4.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{POUSADA_INFO.address}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                  <a href={`tel:${POUSADA_INFO.formattedPhone}`} className="hover:text-white transition-colors">
                    {POUSADA_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                  <a href={`mailto:${POUSADA_INFO.email}`} className="hover:text-white transition-colors break-all">
                    {POUSADA_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={POUSADA_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs font-semibold bg-white/5 border border-white/10 hover:border-amber-400 hover:text-amber-300 px-4 py-2.5 rounded-xl transition duration-300"
                >
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Ver no Google Maps</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            <p>© {currentYear} Pousada Atol do Sal. Todos os direitos reservados.</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hover:text-amber-300 cursor-pointer">Termos de Uso</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full" />
            <span className="hover:text-amber-300 cursor-pointer">Política de Privacidade</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
