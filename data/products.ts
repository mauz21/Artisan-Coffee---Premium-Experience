
import { CoffeeProduct, FeatureHighlight } from '../types';

export const coffeeProducts: CoffeeProduct[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'A rich espresso base topped with airy, velvety foam and a dusting of fine cocoa.',
    price: '$3.50',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop',
    features: ['Espresso', 'Steamed Milk', 'Foam']
  },
  {
    id: 'latte',
    name: 'Artisan Latte',
    description: 'Smooth, creamy milk poured over a double shot of our specialty roast espresso.',
    price: '$4.00',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1593967858208-67ddb5b4c406?q=80&w=800&auto=format&fit=crop',
    features: ['Espresso', 'Steamed Milk', 'Light Foam']
  },
  {
    id: 'mocha',
    name: 'Dark Mocha',
    description: 'The perfect indulgence where dark cocoa meets bold espresso and silken milk.',
    price: '$4.50',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=800&auto=format&fit=crop',
    features: ['Espresso', 'Chocolate', 'Steamed Milk']
  }
];

export const features: FeatureHighlight[] = [
  {
    title: 'High-Quality Beans',
    description: 'Our beans are ethically sourced from small farms, telling a story of craft and dedication in every sip.',
    position: 'left'
  },
  {
    title: 'Individual Approach',
    description: 'Every cup is meticulously crafted to your preference by our master baristas who value culture over speed.',
    position: 'right'
  },
  {
    title: 'Atmosphere of Inspiration',
    description: 'A curated space designed to fuel creativity and provide a moment of peace in the city bustle.',
    position: 'left'
  },
  {
    title: 'Professional Baristas',
    description: 'Server professionals who deliver rich experiences with every custom-tailored blend.',
    position: 'right'
  }
];
