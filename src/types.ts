/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  pricePerNight: number;
  capacity: {
    adults: number;
    children: number;
  };
  amenities: string[];
  size: string; // e.g., "25 m²"
  bedType: string; // e.g., "1 Cama King + 1 de Solteiro"
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  category: 'rooms' | 'pool' | 'exterior' | 'reception';
  alt: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BookingInquiry {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomType: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialRequests?: string;
}
