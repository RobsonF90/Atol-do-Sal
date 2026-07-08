/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Accommodations from './components/Accommodations';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import { SEO_METADATA } from './data';

export default function App() {
  // Shared state for the Booking Simulator
  const [bookingParams, setBookingParams] = useState({
    roomId: 'suite-standard',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  // Inject SEO metadata, Open Graph, and Schema.org microdata dynamically
  useEffect(() => {
    // 1. Basic SEO
    document.title = SEO_METADATA.title;

    // Set meta description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', SEO_METADATA.description);

    // Set meta keywords
    let keyMeta = document.querySelector('meta[name="keywords"]');
    if (!keyMeta) {
      keyMeta = document.createElement('meta');
      keyMeta.setAttribute('name', 'keywords');
      document.head.appendChild(keyMeta);
    }
    keyMeta.setAttribute('content', SEO_METADATA.keywords);

    // 2. Open Graph Tags
    const ogTags = [
      { property: 'og:title', content: SEO_METADATA.title },
      { property: 'og:description', content: SEO_METADATA.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: window.location.origin + SEO_METADATA.ogImage },
      { property: 'og:url', content: window.location.href }
    ];

    ogTags.forEach((tag) => {
      let meta = document.querySelector(`meta[property="${tag.property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', tag.property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', tag.content);
    });

    // 3. Schema.org Structured Microdata (JSON-LD)
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "Hotel",
      "name": "Pousada Atol do Sal",
      "description": "Pousada charmosa com piscina, café da manhã e excelente localização próxima à Praia do Atalaia em Salinópolis, Pará.",
      "image": [
        window.location.origin + "/src/assets/images/pousada_hero_1783540097070.jpg",
        window.location.origin + "/src/assets/images/pousada_pool_area_1783540150746.jpg"
      ],
      "telephone": "+5591988615921",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Alameda Atalaia, Qd. 12",
        "addressLocality": "Salinópolis",
        "addressRegion": "PA",
        "postalCode": "68725-000",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "-0.6139",
        "longitude": "-47.3567"
      },
      "url": window.location.href,
      "priceRange": "R$ 280 - R$ 450",
      "starRating": {
        "@type": "Rating",
        "ratingValue": "4.8",
        "bestRating": "5"
      },
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Piscina", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Wi-Fi Gratuito", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Estacionamento Grátis", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Ar-condicionado", "value": true }
      ]
    };

    const scriptId = 'pousada-schema-jsonld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('id', scriptId);
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.innerHTML = JSON.stringify(schemaMarkup);

    return () => {
      // Cleanup dynamically added script
      const scriptToRemove = document.getElementById(scriptId);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  // Callback when user submits the Quick Search in Hero
  const handleHeroSearch = (searchParams: { checkIn: string; checkOut: string; guests: number }) => {
    setBookingParams((prev) => ({
      ...prev,
      checkIn: searchParams.checkIn,
      checkOut: searchParams.checkOut,
      guests: searchParams.guests
    }));
  };

  // Callback when user clicks 'Reservar' on any Room card
  const handleSelectRoom = (roomId: string) => {
    setBookingParams((prev) => ({
      ...prev,
      roomId
    }));
    
    // Smooth scroll directly to the booking section
    const bookingSection = document.getElementById('reservas');
    if (bookingSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Callback when clicking header/CTA "Reservar Agora"
  const handleOpenGeneralBooking = () => {
    const bookingSection = document.getElementById('reservas');
    if (bookingSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-900 selection:text-white">
      {/* Header / Navbar */}
      <Header onOpenBooking={handleOpenGeneralBooking} />

      {/* Main Sections */}
      <main>
        {/* HERO Banner with Quick Search */}
        <Hero onSearch={handleHeroSearch} onOpenBooking={handleOpenGeneralBooking} />

        {/* SOBRE: Elegant storytelling */}
        <About />

        {/* ACOMODAÇÕES: Suites grid with action triggers */}
        <Accommodations onSelectRoom={handleSelectRoom} />

        {/* COMODIDADES: Beautiful feature cards */}
        <Amenities />

        {/* GALERIA: Filtered album with built-in Lightbox */}
        <Gallery />

        {/* AVALIAÇÕES: Interactive carousels & local storage review writer */}
        <Reviews />

        {/* RESERVAS: Price calculator stay simulator */}
        <BookingForm
          initialRoomId={bookingParams.roomId}
          initialCheckIn={bookingParams.checkIn}
          initialCheckOut={bookingParams.checkOut}
          initialGuests={bookingParams.guests}
        />

        {/* LOCALIZAÇÃO: Salinas maps and guide */}
        <Location />

        {/* FAQ: Accordions */}
        <Faq />

        {/* CONTATO: Dynamic feedback form */}
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* FLOATINGS: WhatsApp and Back-To-Top */}
      <FloatingButtons />
    </div>
  );
}
