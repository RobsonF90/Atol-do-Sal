/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'all' | 'rooms' | 'pool' | 'exterior' | 'reception'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const handleOpenLightbox = (itemSrc: string) => {
    // Find index of the item within the *filtered* items list
    const index = filteredItems.findIndex((item) => item.src === itemSrc);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prevIndex) => (prevIndex! + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prevIndex) => (prevIndex! - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const tabs: { label: string; value: 'all' | 'rooms' | 'pool' | 'exterior' | 'reception' }[] = [
    { label: 'Todos', value: 'all' },
    { label: 'Quartos', value: 'rooms' },
    { label: 'Piscina', value: 'pool' },
    { label: 'Área Externa', value: 'exterior' },
    { label: 'Recepção', value: 'reception' },
  ];

  const currentItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="galeria" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <span>Galeria de Fotos</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
            Nossos Espaços
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-light">
            Navegue pelas fotos oficiais da Pousada Atol do Sal e conheça cada detalhe planejado para receber você com máximo bem-estar.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-6">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === tab.value
                    ? 'bg-blue-900 text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => handleOpenLightbox(item.src)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md cursor-pointer border border-gray-100"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg flex items-center justify-between border border-white/20">
                    <div className="pr-4">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-blue-900 block mb-0.5">
                        {item.category === 'rooms' ? 'Quarto' : item.category === 'pool' ? 'Piscina' : item.category === 'reception' ? 'Recepção' : 'Área Externa'}
                      </span>
                      <p className="text-slate-800 text-xs sm:text-sm font-semibold line-clamp-1">{item.alt}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center shrink-0">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={handleCloseLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10 cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left navigation arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10 cursor-pointer hidden sm:flex"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Content Card */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center justify-center"
            >
              <div className="aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-2xl bg-slate-900 border border-white/10 relative">
                <img
                  src={currentItem.src}
                  alt={currentItem.alt}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />

                {/* Mobile Navigation overlay taps */}
                <div className="absolute inset-y-0 left-0 w-1/4 sm:hidden cursor-pointer flex items-center pl-4" onClick={handlePrev}>
                  <div className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center">
                    <ChevronLeft className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute inset-y-0 right-0 w-1/4 sm:hidden cursor-pointer flex items-center justify-end pr-4" onClick={handleNext}>
                  <div className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Caption details bottom */}
              <div className="w-full mt-4 bg-white/5 backdrop-blur-md rounded-xl p-4 text-center border border-white/10">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 block mb-1">
                  {currentItem.category === 'rooms' ? 'Suíte' : currentItem.category === 'pool' ? 'Piscina' : currentItem.category === 'reception' ? 'Recepção' : 'Área Externa'}
                </span>
                <p className="text-white text-sm font-medium">{currentItem.alt}</p>
                <p className="text-gray-400 text-xs mt-1">Foto {lightboxIndex + 1} de {filteredItems.length}</p>
              </div>
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10 cursor-pointer hidden sm:flex"
              aria-label="Próximo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
