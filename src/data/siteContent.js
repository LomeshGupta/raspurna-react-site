/**
 * Confirmed brand facts and editable site settings.
 * Detailed flavour names, ingredients, prices and contact details remain editable
 * because the linked Claude artifact was not accessible during this build.
 */
export const siteContent = {
  brand: 'RASPURNA',
  byline: 'by Prem & Honey',
  descriptor: 'Artisanal Ice Cream, Botanical Desserts & Wood-Fired Pizzas',
  story: '',
  contactEmail: '',
  phone: '',
  whatsapp: '',
  address: '',
  instagram: '',
  formEndpoint: '',
  products: [],
  testimonials: [],
};

export const collections = [
  {
    id: 'ice-cream',
    title: 'Artisanal Ice Cream',
    eyebrow: 'THE CLASSICS, REIMAGINED',
    description: 'A collection made for slow afternoons, shared moments and one-more-spoonful memories.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1100&q=85',
    alt: 'Beautifully styled scoops of ice cream in a bowl',
    className: 'collection-card--ice',
  },
  {
    id: 'botanical-desserts',
    title: 'Botanical Desserts',
    eyebrow: 'INSPIRED BY NATURE',
    description: 'An expressive world of dessert, where delicate details meet a sense of occasion.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1100&q=85',
    alt: 'An elegant plated dessert with delicate garnish',
    className: 'collection-card--botanical',
  },
  {
    id: 'wood-fired-pizzas',
    title: 'Wood-Fired Pizzas',
    eyebrow: 'FROM THE WOOD FIRE',
    description: 'A savoury side to the RASPURNA experience. Explore our wood-fired pizzas and ask about the current selection.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85',
    alt: 'Freshly baked pizza topped with herbs and cheese',
    className: 'collection-card--pizza',
  },
];

export const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1200&q=85', alt: 'Close-up of a rich ice cream dessert', className: 'gallery-image--tall' },
  { src: 'https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=1000&q=85', alt: 'Ice cream cone in warm natural light', className: '' },
  { src: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&w=1000&q=85', alt: 'Pastel ice cream scoops and toppings', className: '' },
  { src: 'https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=1100&q=85', alt: 'A beautifully presented dessert', className: 'gallery-image--wide' },
  { src: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=1000&q=85', alt: 'A scoop of ice cream in a cone', className: '' },
  { src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85', alt: 'An elegant plated dessert', className: '' },
  { src: 'https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=1100&q=85', alt: 'Soft botanical details and dessert styling', className: 'gallery-image--wide' },
  { src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=85', alt: 'A bowl of artisanal ice cream', className: '' },
  { src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85', alt: 'Freshly baked pizza topped with herbs and cheese', className: 'gallery-image--wide' },
];
