const sampleProducts = [
  {
    name: 'Shadow Noir Oversized Tee',
    slug: 'shadow-noir-oversized-tee',
    price: 4500,
    discountPrice: 3800,
    currency: 'PKR',
    category: 'oversized',
    collection: 'streetwear',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0A0A0A' },
      { name: 'Charcoal', hex: '#333333' },
    ],
    description: 'Premium heavyweight cotton oversized tee with dropped shoulders.',
    features: ['300 GSM heavyweight cotton', 'Dropped shoulders', 'Ribbed collar', 'Relaxed fit'],
    stock: 45,
    tags: ['new', 'featured'],
    badge: 'New Arrival',
  },
  {
    name: 'Heritage Gold Polo',
    slug: 'heritage-gold-polo',
    price: 5200,
    currency: 'PKR',
    category: 'polos',
    collection: 'streetwear',
    images: [
      'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&h=800&fit=crop',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#0A0A0A' },
      { name: 'Gold', hex: '#C9A84C' },
    ],
    description: 'Luxury piqué polo featuring our signature gold embroidered logo.',
    features: ['Premium piqué cotton', 'Gold embroidery', 'Regular fit'],
    stock: 32,
    tags: ['featured', 'bestseller'],
    badge: 'Best Seller',
  }
];

async function seed() {
  try {
    for (const p of sampleProducts) {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(JSON.stringify(err));
      }
      console.log(`Added: ${p.name}`);
    }
    console.log('Done seeding products!');
  } catch (err) {
    console.error('Error seeding:', err.message);
  }
}

seed();
