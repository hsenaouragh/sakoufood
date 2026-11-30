/* ------------------------------------------------------------------
   SHARED PRODUCT DATA: used by the catalogue AND the specs panel.
   Add a product by adding one object. Leave values empty or as
   'To confirm' until final (nothing is invented).

   image         -> photo used on the catalogue card
   showcaseImage -> transparent PNG of the cans for the specs hero
                    (empty = placeholder cans)
------------------------------------------------------------------- */
export const PRODUCTS = [
  {
    id: 1,
    family: 'Tuna',
    flavor: 'Sunflower oil',
    name: 'Solid Light Tuna in Sunflower Oil',
    packSize: '160g / 185g / 1kg (To confirm)',
    image: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=800&q=80',
    showcaseImage: '',
    description:
      'Premium solid light tuna carefully packed in refined sunflower oil for international food service and retail distributors.',
    specs: {
      name: 'Solid Light Tuna in Sunflower Oil',
      category: 'Tuna',
      species: 'Thunnus albacares / Skipjack (To confirm)',
      form: 'Solid pack',
      ingredients: 'Tuna, Sunflower Oil, Salt',
      storage: 'Ambient temperature, cool and dry place',
      shelfLife: '3 to 5 years (To confirm)',
      origin: 'Atlantic / Indian Ocean (To confirm)',
    },
    packaging: {
      type: 'Easy-open metal can',
      canSize: 'Round can Ø 84mm (To confirm)',
      carton: 'Corrugated master carton',
      unitsPerCarton: '24 / 48 cans per case',
    },
  },
  {
    id: 2,
    family: 'Sardines',
    flavor: 'Tomato',
    name: 'Sardine Fillets in Tomato Sauce',
    packSize: '125g club can (To confirm)',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    showcaseImage: '',
    description:
      'Carefully selected wild-caught sardines steam-cooked and bathed in a rich, savory Mediterranean-style tomato sauce.',
    specs: {
      name: 'Sardine Fillets in Tomato Sauce',
      category: 'Sardines',
      species: 'Sardina pilchardus (To confirm)',
      form: 'Drawn & scaled fillets',
      ingredients: 'Sardines, Tomato Paste, Water, Sunflower Oil, Salt',
      storage: 'Ambient temperature, cool and dry place',
      shelfLife: '3 to 5 years (To confirm)',
      origin: 'Atlantic Coast (To confirm)',
    },
    packaging: {
      type: 'Club metal can with easy-open ring pull',
      canSize: '125g club format',
      carton: 'Standard export carton',
      unitsPerCarton: '50 cans per case',
    },
  },
  {
    id: 3,
    family: 'Tuna',
    flavor: 'Spicy oil',
    name: 'Tuna Chunks in Piquant Chili Oil',
    packSize: '160g / 185g (To confirm)',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    showcaseImage: '',
    description:
      'Firm tuna chunks infused with subtle red chili peppers and premium vegetable oil for buyers seeking bold flavor profiles.',
    specs: {
      name: 'Tuna Chunks in Piquant Chili Oil',
      category: 'Tuna',
      species: 'Skipjack / Yellowfin (To confirm)',
      form: 'Chunks in spicy oil',
      ingredients: 'Tuna, Vegetable Oil, Natural Chili, Salt',
      storage: 'Ambient temperature, cool and dry place',
      shelfLife: '3 years (To confirm)',
      origin: 'To confirm',
    },
    packaging: {
      type: 'Metal can with lithographed print',
      canSize: '160g / 185g',
      carton: 'Corrugated master carton',
      unitsPerCarton: '24 cans per case',
    },
  },
  {
    id: 4,
    family: 'Tuna',
    flavor: 'Natural',
    name: 'Tuna in Natural Spring Water / Brine',
    packSize: '160g / 185g / 1700g (To confirm)',
    image: 'https://images.unsplash.com/photo-1559742811-822863643983?auto=format&fit=crop&w=800&q=80',
    showcaseImage: '',
    description:
      'Clean, delicate tuna packed in natural brine for health-conscious retail channels and catering culinary preparations.',
    specs: {
      name: 'Tuna in Natural Spring Water',
      category: 'Tuna',
      species: 'Skipjack / Yellowfin (To confirm)',
      form: 'Solid / Chunks',
      ingredients: 'Tuna, Water, Sea Salt',
      storage: 'Ambient temperature',
      shelfLife: '3 to 5 years (To confirm)',
      origin: 'To confirm',
    },
    packaging: {
      type: 'Metal can / Catering pouch',
      canSize: '160g, 185g, 1700g',
      carton: 'Export carton',
      unitsPerCarton: '24 or 6 units',
    },
  },
  {
    id: 5,
    family: 'Sardines',
    flavor: 'Sunflower oil',
    name: 'Whole Sardines in Pure Sunflower Oil',
    packSize: '125g (To confirm)',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    showcaseImage: '',
    description:
      'Traditional whole scaled sardines packed with delicate sunflower oil, preserving optimal omega-3 nutritional value.',
    specs: {
      name: 'Whole Sardines in Pure Sunflower Oil',
      category: 'Sardines',
      species: 'Sardina pilchardus (To confirm)',
      form: 'Whole, cleaned',
      ingredients: 'Sardines, Sunflower Oil, Salt',
      storage: 'Ambient temperature',
      shelfLife: '4 to 5 years',
      origin: 'Atlantic Coast',
    },
    packaging: {
      type: 'Club can with easy-open lid',
      canSize: '125g',
      carton: 'Corrugated carton',
      unitsPerCarton: '50 cans per case',
    },
  },
]

export default PRODUCTS
