import React, { useState } from 'react';

// Data for our products
const productsData = {
  'fruits': [
    { name: 'Pomegranate', rating: 5, price: '₹137.00', image: 'https://m.media-amazon.com/images/I/611a1wD9ZGL._AC_UL480_FMwebp_QL65_.jpg'},
    { name: 'Avocado', rating: 4, price: '₹63.00', image: 'https://m.media-amazon.com/images/I/61N7iqjDGcL._AC_UL480_FMwebp_QL65_.jpg' },
    { name: 'Apple', rating: 5, price: '₹178.00', image: 'https://m.media-amazon.com/images/I/81aRkv2DltL._AC_UL480_FMwebp_QL65_.jpg' },
    { name: 'Papaya', rating: 4, price: '₹75.00', image: 'https://m.media-amazon.com/images/I/61CuiyI4aBL._AC_UL480_FMwebp_QL65_.jpg' },
  ],
  'bread-cake': [
    { name: 'Chocolate cake', rating: 4, price: '₹500.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc7nNHraaq4PUDS2ZIR8qSWTJU_3NXqyFP-A&s' },
    { name: 'Plain Bagel Bread', rating: 5, price: '₹45.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJQ3P1nAvK7QyWIIm1iqfhnXyoFv84sRNOSQ&s' },
    { name: 'Dark Rye Bread', rating: 5, price: '₹150.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO5n-A1Gep3fgLUixVR_fHxcHkj4uKryqQvQ&s' },
    { name: 'Red Velvet Cup Cake', rating: 5, price: '₹40.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6bqZuA90_R6Q_M4LIyIHNwBUj9Zqk9zCmCA&s' },
  ],
  'dry-fruits': [
    { name: 'Dates', rating: 5, price: '₹600.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7qe10IcyQZps2_H3JS87Xi-vfJo4IWVN_PA&s' },
    { name: 'Dried Raisins', rating: 5, price: '₹300.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1W0AdYoH-n-GaMjXhwj05miDu0ytSr8bwUg&s ' },
    { name: 'Walnuts', rating: 4, price: '₹750.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDrmWze7nGB3u1W3scXBSPNfXchmJuj7vuOg&s' },
    { name: 'Pistachio', rating: 5, price: '₹500.00', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn9cQVkUrE9jXMBJaz-1RxfEPDYB0QOiR9gA&s' },
  ],
  'vegetables': [
    { name: 'Beetroot', rating: 5, price: '₹14.00', image: 'https://m.media-amazon.com/images/I/710TY8GGGqL._AC_UL480_FMwebp_QL65_.jpg' },
    { name: 'Brinjal', rating: 5, price: '₹30.00', image: 'https://m.media-amazon.com/images/I/81ugJHZucmL._AC_UL480_FMwebp_QL65_.jpg' },
    { name: 'Cucumbers', rating: 4, price: '₹78.00', image: 'https://m.media-amazon.com/images/I/51q7gFymGUL._AC_UL480_FMwebp_QL65_.jpg' },
    { name: 'Capsicum', rating: 5, price: '₹104.00', image: 'https://m.media-amazon.com/images/I/61y6YBmZXGL._AC_UL480_FMwebp_QL65_.jpg' },
  ],
};

// Reusable Product Card Component
const ProductCard = ({ name, rating, price, image }) => (
    <div className="product-card">
        <div className="product-card__image-container">
            <img src={image} alt={name} className="product-card__image" />
        </div>
        <div className="product-card__info">
            <div className="product-card__rating">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</div>
            <h3 className="product-card__name">{name}</h3>
            <p className="product-card__price">{price}</p>
        </div>
    </div>
);

// Navigation Bar Component
const Navbar = () => (
    <nav className="navbar">
        <div className="container navbar__content">
            <a href="/" className="navbar__logo">🌱 ORGANIC STORE</a>
            <div className="navbar__links">
                <a href="/" className="navbar__link">Home</a>
                <a href="/" className="navbar__link">Shop</a>
                <a href="/" className="navbar__link">Product</a>
                <a href="/" className="navbar__link">Contact</a>
            </div>
            <div className="navbar__icons">
                <svg xmlns="http://www.w3.org/2000/svg" className="navbar__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <svg xmlns="http://www.w3.org/2000/svg" className="navbar__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                <div className="navbar__cart-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" className="navbar__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    <span className="navbar__cart-badge">0</span>
                </div>
            </div>
        </div>
    </nav>
);

// Hero Section Component
const Hero = () => (
    <header className="hero">
        <div className="container hero__container">
            <div className="hero__text">
                <span className="hero__subtitle">FROM SOIL TO SOUL - 100% ORGANIC </span>
                <h1 className="hero__title">Delicious & Healthy Organic Food</h1>
                <a href="/" className="hero__button">Shop Now</a>
            </div>
            <div className="hero__image-container">
                <img src="https://wallpaperaccess.com/full/2792583.jpg " alt="Fresh organic vegetables" className="hero__image" />
            </div>
        </div>
    </header>
);

// Promo Section Component
const Promo = () => (
    <section className="promo-section">
        <div className="promo-card promo-card--large">
            <div>
                <h2 className="promo-card__title"><br/>Orange juice</h2>
                <a href="/" className="promo-card__button">Shop Now</a>
            </div>
            <img src="https://png.pngtree.com/png-clipart/20241002/original/pngtree-fresh-orange-fruit-juice-isolated-on-transparent-background-png-image_16159909.png" alt="Orange Juice" className="promo-card__image--large" />
        </div>
        <div className="promo-card__group">
            <div className="promo-card promo-card--small">
                <div>
                    <h3 className="promo-card__title--small">Up to 60% off on Almonds</h3>
                    <p className="promo-card__subtitle">From ₹599</p>
                </div>
                <img src="https://static.vecteezy.com/system/resources/previews/029/335/089/non_2x/almonds-transparent-background-png.png" alt="Almonds" className="promo-card__image--small" />
            </div>
            <div className="promo-card promo-card--small">
                <div>
                    <h3 className="promo-card__title--small">50% off in Fresh Mango Drinks</h3>
                    <a href="/" className="promo-card__link">Shop Now</a>
                </div>
                <img src="https://static.vecteezy.com/system/resources/previews/051/965/866/non_2x/glass-of-mango-juice-with-mango-slice-on-transparent-background-free-png.png" alt="Mango" className="promo-card__image--small" />
            </div>
        </div>
    </section>
);

// Products Section Component
const Products = () => {
    const [activeTab, setActiveTab] = useState('fruits');
    const tabs = [
        { id: 'fruits', label: 'FRUITS' },
        { id: 'bread-cake', label: 'BREAD & CAKE' },
        { id: 'dry-fruits', label: 'DRY FRUITS' },
        { id: 'vegetables', label: 'VEGETABLES' },
    ];

    return (
        <section className="products-section">
            <h2 className="products-section__title">OUR PRODUCTS</h2>
            <div className="products-section__tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`products-section__tab-link ${activeTab === tab.id ? 'active' : ''}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="products-section__grid">
                {productsData[activeTab].map(product => (
                    <ProductCard key={product.name} {...product} />
                ))}
            </div>
        </section>
    );
};


// Footer Component
const Footer = () => (
    <footer className="footer">
        <div className="container">
            <p>&copy; 2025 Organic Store. All Rights Reserved.</p>
        </div>
    </footer>
);

// Main App Component with embedded CSS
export default function App() {
  return (
    <>
      <style>{`
        /* CSS Variables */
        :root {
            --lime-50: #f7fee7; --lime-500: #84cc16; --lime-600: #65a30d;
            --orange-50: #fff7ed; --yellow-50: #fefce8; --gray-50: #f9fafb;
            --gray-100: #f3f4f6; --gray-500: #6b7280; --gray-700: #374151;
            --gray-800: #1f293b; --white: #ffffff; --yellow-400: #facc15;
        }
        /* Basic Styles */
        body { font-family: 'Inter', sans-serif; margin: 0; background-color: var(--gray); color: var(--gray-800); }
        a { text-decoration: none; color: inherit; }
        .container { max-width: 1280px; margin: 0 auto; padding: 0 1rem; }
        
        /* Navbar */
        .navbar { background-color: var(--white); box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); position: sticky; top: 0; z-index: 50; }
        .navbar__content { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; }
        .navbar__logo { font-size: 1.5rem; font-weight: 700; color: var(--lime-600); }
        .navbar__links { display: none; }
        .navbar__icons { display: flex; align-items: center; gap: 1rem; }
        .navbar__icon { width: 1.5rem; height: 1.5rem; color: var(--gray-700); cursor: pointer; transition: color 0.3s; }
        .navbar__icon:hover { color: var(--lime-500); }
        .navbar__cart-icon { position: relative; }
        .navbar__cart-badge { position: absolute; top: -0.5rem; right: -0.5rem; background-color: var(--lime-500); color: var(--white); font-size: 0.75rem; border-radius: 9999px; width: 1.25rem; height: 1.25rem; display: flex; align-items: center; justify-content: center; }
        
        /* Hero */
        .hero { background-color: var(--white-50); padding: 4rem 1rem; }
        .hero__container { display: flex; flex-direction: column; align-items: center; gap: 2rem; }
        .hero__text { text-align: center; }
        .hero__subtitle { color: var(--gray-500); }
        .hero__title { font-size: 2.5rem; font-weight: 700; margin: 0.5rem 0 1.5rem; }
        .hero__button { background-color: var(--lime-500); color: var(--white); font-weight: 600; padding: 0.75rem 2rem; border-radius: 0.375rem; transition: background-color 0.3s; }
        .hero__button:hover { background-color: var(--lime-600); }
        .hero__image-container { width: 100%; }
        .hero__image { width: 100%; height: auto; border-radius: 0.5rem; }

        /* Promo Section */
        .promo-section {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
        margin-bottom: 4rem; }
        
        .promo-card {
        padding: 1.5rem;
        border-radius: 0.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between; }

        .promo-card--large {
        background-color: var(--pink-50); }

        .promo-card--small {
        background-color: var(--pink-100); }

        .promo-card__group {
        display: flex;
        flex-direction: column;
        gap: 2rem; }

        .promo-card__group .promo-card--small:last-child {
        background-color: var(--pink-200); }

        .promo-card__title {
        font-size: 2rem;
        font-weight: 700; }

        .promo-card__title--small {
        font-size: 1.25rem;
        font-weight: 700; }

        .promo-card__subtitle {
        color: var(--pink-500); 
        margin-top: 0.5rem; }

        .promo-card__button {
        display: inline-block;
        margin-top: 1rem;
        background-color: var(--pink-500); 
        color: var(--white);
        font-weight: 600;
        padding: 0.5rem 1.5rem;
        border-radius: 0.375rem;
        transition: background-color 0.3s; }

        .promo-card__button:hover {
        background-color: var(--pink-600); }

        .promo-card__link {
        display: inline-block;
        margin-top: 0.5rem;
        color: var(--pink-500);
        font-weight: 600; }

        .promo-card__link:hover {
        text-decoration: underline; }

        .promo-card__image--large {
        width: 10rem;
        height: auto;
        margin-left: auto; }

        .promo-card__image--small {
        width: 6rem;
        height: auto;}

        :root {
        --pink-50: #ffe4f0;
        --pink-100: #ffcce0;
        --pink-200: #fba8cf;
        --pink-500: #ec4899;
        --pink-600: #db2777;
        --white: #ffffff; }

        /* Products Section */
        .products-section__title { font-size: 2.25rem; font-weight: 700; text-align: center; margin-bottom: 2rem; }
        .products-section__tabs { display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; border-bottom: 1px solid #e5e7eb; }
        .products-section__tab-link { padding: 0.5rem 0; border: 2px solid transparent; background: none; cursor: pointer; font-size: 1rem; color: var(--gray-500); }
        .products-section__tab-link.active { color: var(--lime-500); border-bottom-color: var(--lime-500); }
        .products-section__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }

        /* Product Card */
        .product-card { text-align: center; }
        .product-card__image-container { background-color: var(--gray-100); border-radius: 0.5rem; padding: 1rem; overflow: hidden; }
        .product-card__image { width: 100%; height: 10rem; object-fit: contain; transition: transform 0.3s; }
        .product-card:hover .product-card__image { transform: scale(1.1); }
        .product-card__info { margin-top: 1rem; }
        .product-card__rating { color: var(--yellow-400); }
        .product-card__name { font-weight: 600; color: var(--gray-700); margin-top: 0.25rem; }
        .product-card__price { font-weight: 700; color: var(--gray-800); }

        /* Footer */
        .footer { background-color: var(--gray-800); color: var(--white); text-align: center; padding: 2rem 1rem; }

        /* Responsive Media Queries */
        @media (min-width: 768px) {
            .navbar__links { display: flex; align-items: center; gap: 1.5rem; }
            .hero__container { flex-direction: row; text-align: left; }
            .hero__text { text-align: left; }
            .hero__title { font-size: 3.75rem; }
            .promo-section { grid-template-columns: repeat(2, 1fr); }
            .products-section__grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
      <div className="app-container">
        <Navbar />
        <Hero />
        <main className="container">
          <Promo />
          <Products />
        </main>
        <Footer />
      </div>
    </>
  );
}
