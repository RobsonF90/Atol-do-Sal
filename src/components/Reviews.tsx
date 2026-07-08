/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Plus, CheckCircle } from 'lucide-react';
import { REVIEWS } from '../data';
import { Review } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New review form fields
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Load reviews from localStorage on mount, combined with default reviews
  useEffect(() => {
    const savedReviews = localStorage.getItem('atol_pousada_reviews');
    if (savedReviews) {
      try {
        const parsed = JSON.parse(savedReviews);
        setReviewsList([...parsed, ...REVIEWS]);
      } catch (e) {
        setReviewsList(REVIEWS);
      }
    } else {
      setReviewsList(REVIEWS);
    }
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviewsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviewsList.length - 1 ? 0 : prev + 1));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newReview: Review = {
      id: `custom-${Date.now()}`,
      author,
      city: city || 'Salinópolis, PA',
      rating,
      comment,
      date: 'Hoje',
    };

    const updated = [newReview, ...reviewsList.filter(r => !r.id.startsWith('custom'))];
    const onlyCustom = [newReview, ...reviewsList.filter(r => r.id.startsWith('custom'))];
    
    // Save only custom ones to local storage
    localStorage.setItem('atol_pousada_reviews', JSON.stringify(onlyCustom));
    setReviewsList([newReview, ...reviewsList]);
    setActiveIndex(0);
    setFormSubmitted(true);
    
    // Reset fields
    setAuthor('');
    setCity('');
    setRating(5);
    setComment('');

    setTimeout(() => {
      setFormSubmitted(false);
      setShowAddForm(false);
    }, 3000);
  };

  return (
    <section id="avaliacoes" className="py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="max-w-xl text-center md:text-left space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs sm:text-sm font-semibold tracking-wide uppercase">
              <span>Depoimentos Reais</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-blue-950 tracking-tight">
              A Opinião de Nossos Hóspedes
            </h2>
            <p className="text-gray-500 text-sm sm:text-base font-light">
              Veja a experiência de quem já se hospedou na Pousada Atol do Sal em Salinópolis e desfrutou do melhor custo-benefício.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center space-x-2 bg-blue-900 hover:bg-blue-950 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300 hover:scale-105 active:scale-95 text-sm shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Avaliar Pousada</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main review Carousel */}
          <div className="lg:col-span-8 bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-gray-100 relative">
            <div className="absolute top-8 left-8 text-blue-900/10">
              <MessageSquare className="w-24 h-24 stroke-[1.5]" />
            </div>

            <div className="relative z-10 min-h-[220px] flex flex-col justify-between">
              {reviewsList.length > 0 && (
                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < reviewsList[activeIndex].rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Commentary */}
                  <blockquote className="text-slate-700 text-base sm:text-lg lg:text-xl font-light italic leading-relaxed">
                    "{reviewsList[activeIndex].comment}"
                  </blockquote>

                  {/* Author Details */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div>
                      <cite className="font-serif text-base sm:text-lg font-bold text-blue-950 not-italic block">
                        {reviewsList[activeIndex].author}
                      </cite>
                      <span className="text-xs text-gray-500 font-medium">
                        {reviewsList[activeIndex].city} • Hospedado em {reviewsList[activeIndex].date}
                      </span>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handlePrev}
                        className="w-10 h-10 rounded-full bg-slate-50 border border-gray-100 text-gray-700 flex items-center justify-center hover:bg-blue-900 hover:text-white transition-colors duration-200 cursor-pointer"
                        aria-label="Anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleNext}
                        className="w-10 h-10 rounded-full bg-slate-50 border border-gray-100 text-gray-700 flex items-center justify-center hover:bg-blue-900 hover:text-white transition-colors duration-200 cursor-pointer"
                        aria-label="Próximo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center items-center space-x-1.5 mt-8">
              {reviewsList.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-blue-900' : 'w-2 bg-gray-200'
                  }`}
                  aria-label={`Ir para slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Quick Stats sidebar info */}
          <div className="lg:col-span-4 bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between h-full min-h-[300px]">
            <div className="space-y-4">
              <span className="text-amber-400 font-serif text-5xl font-bold block">4.8</span>
              <h4 className="font-serif text-xl font-semibold">Excelente Reputação</h4>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                Baseado em avaliações autênticas de hóspedes de todo o Brasil. Destacamos-nos pela limpeza impecável, acolhimento familiar e proximidade da Praia do Atalaia.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span>Limpeza</span>
                <div className="w-32 bg-white/20 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: '96%' }} />
                </div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span>Atendimento</span>
                <div className="w-32 bg-white/20 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: '98%' }} />
                </div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span>Localização</span>
                <div className="w-32 bg-white/20 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: '94%' }} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Slide down Review Form Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 z-[105] flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-10 text-slate-800 relative border border-gray-100"
              onClick={(e) => e.stopPropagation()}
            >
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-blue-950">Muito obrigado!</h3>
                  <p className="text-gray-500 text-sm">Sua avaliação foi registrada localmente e já está visível em nosso carrossel.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-blue-950">Deixe Sua Avaliação</h3>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">Sua opinião ajuda outros viajantes a escolherem a melhor estadia em Salinas.</p>
                  </div>

                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Seu Nome</label>
                        <input
                          type="text"
                          placeholder="Ex: Maria Souza"
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Sua Cidade/UF</label>
                        <input
                          type="text"
                          placeholder="Ex: Belém, PA"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Sua Nota (1 a 5 estrelas)</label>
                      <div className="flex items-center space-x-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setRating(i + 1)}
                            className="focus:outline-none cursor-pointer"
                          >
                            <Star
                              className={`w-8 h-8 ${
                                i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Seu Comentário</label>
                      <textarea
                        rows={4}
                        placeholder="Escreva como foi sua hospedagem..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 resize-none"
                        required
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="w-1/2 bg-gray-100 hover:bg-gray-200 text-slate-700 font-semibold py-3.5 rounded-xl transition cursor-pointer text-sm"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="w-1/2 bg-blue-900 hover:bg-blue-950 text-white font-semibold py-3.5 rounded-xl transition shadow-md cursor-pointer text-sm"
                      >
                        Salvar Avaliação
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
