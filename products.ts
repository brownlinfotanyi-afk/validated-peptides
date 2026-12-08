export type Product = {
  id: string
  slug: string
  name: string
  category: string
  description: string
  price: number | null
  image: string
  availability: 'Documentation pending' | 'Unavailable' | 'Available'
  batch?: string
  purity?: string
  featured?: boolean
}

// Sample catalog entries are intentionally non-purchasable until real inventory,
// legal authorization and supporting documentation have been verified.
export const products: Product[] = [
  { id: 'p1', slug: 'bpc-157', name: 'BPC-157', category: 'Research listing', description: 'Catalog placeholder. Add verified product specifications and documentation before publication.', price: null, image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85', availability: 'Documentation pending', featured: true },
  { id: 'p2', slug: 'tb-500', name: 'TB-500', category: 'Research listing', description: 'Catalog placeholder. Add verified product specifications and documentation before publication.', price: null, image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=85', availability: 'Documentation pending', featured: true },
  { id: 'p3', slug: 'ghk-cu', name: 'GHK-Cu', category: 'Research listing', description: 'Catalog placeholder. Add verified product specifications and documentation before publication.', price: null, image: 'https://images.unsplash.com/photo-1583912267550-d6c2f1c5d8c1?auto=format&fit=crop&w=900&q=85', availability: 'Documentation pending', featured: true },
  { id: 'p4', slug: 'ipamorelin', name: 'Ipamorelin', category: 'Research listing', description: 'Catalog placeholder. Add verified product specifications and documentation before publication.', price: null, image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=900&q=85', availability: 'Documentation pending' },
  { id: 'p5', slug: 'cjc-1295', name: 'CJC-1295', category: 'Research listing', description: 'Catalog placeholder. Add verified product specifications and documentation before publication.', price: null, image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=85', availability: 'Documentation pending' },
  { id: 'p6', slug: 'selank', name: 'Selank', category: 'Research listing', description: 'Catalog placeholder. Add verified product specifications and documentation before publication.', price: null, image: 'https://images.unsplash.com/photo-1581093458791-9d42e3c6e8f2?auto=format&fit=crop&w=900&q=85', availability: 'Documentation pending' },
]
