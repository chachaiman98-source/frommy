
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vision Pro VR-1',
    description: 'The ultimate smart eyewear for productivity and entertainment. Meticulously engineered with titanium frames and neural-sync technology.',
    price: 54999000,
    category: 'VR',
    lensType: ['anti-radiasi'],
    brand: 'Vision',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Retina OLED', value: '4K' },
      { label: 'Battery Life', value: '12h' },
      { label: 'Ultra Light', value: '32g' },
      { label: 'Bionic Neural', value: 'A1' }
    ]
  },
  {
    id: '2',
    name: 'AeroCycle X2',
    description: 'Precision engineered for speed. A revolutionary aerodynamic profile combined with high-performance polarized optics for professional cycling.',
    price: 2250000,
    category: 'Cycling',
    lensType: ['polarized'],
    brand: 'Aero',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1534146789009-76ed50482871?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Aerodynamic', value: 'Ultra' },
      { label: 'Impact Proof', value: 'PC' },
      { label: 'UV Protection', value: '100%' },
      { label: 'Grip Tech', value: 'Active' }
    ]
  },
  {
    id: '3',
    name: 'Classic Vision Noir',
    description: 'A masterpiece in every lens. Timeless design meets aerospace-grade titanium, providing unmatched elegance for the modern visionary.',
    price: 3500000,
    category: 'Vision Original',
    lensType: ['minus', 'plus', 'anti-radiasi'],
    brand: 'Vision',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Frame', value: 'Titanium' },
      { label: 'Weight', value: '18g' },
      { label: 'Scratch Res.', value: 'Sapphire' },
      { label: 'Warranty', value: '2Y' }
    ]
  }
];

export const CATEGORIES = ['VR', 'Cycling', 'Vision Original'];
export const LENS_TYPES = ['minus', 'plus', 'anti-radiasi', 'polarized', 'normal'];
