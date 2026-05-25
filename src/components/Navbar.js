import React, { useState } from 'react';
import './Navbar.css';

const cities = ['Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Delhi'];

function Navbar({ currentPage, navigate, cartCount, selectedCity, setSelectedCity, searchQuery, setSearchQuery, searchResults }) {
  const [showCities, setShowCities] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const visibleSuggestions = searchQuery.trim().length > 0 ? searchResults.slice(0, 5) : [];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="nav-logo" onClick={() => navigate('home')}>
          <span className="logo-icon">🍛</span>
          <span className="logo-text">khana</span>
        </div>

        {/* City Selector */}
        <div className="city-selector" onClick={() => setShowCities(!showCities)}>
          <span className="city-pin">📍</span>
          <span className="city-name">{selectedCity}</span>
          <span className="city-arrow">{showCities ? '▲' : '▼'}</span>
          {showCities && (
            <div className="city-dropdown">
              {cities.map(c => (
                <div
                  key={c}
                  className={`city-option ${c === selectedCity ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); setSelectedCity(c); setShowCities(false); }}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search */}
        <div className="nav-search" onClick={() => setShowSuggestions(true)}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search restaurants, cuisines..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          />
          {showSuggestions && visibleSuggestions.length > 0 && (
            <div className="search-suggestions">
              {visibleSuggestions.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="suggestion-item"
                  onMouseDown={(e) => { e.preventDefault(); setSearchQuery(item.name); setShowSuggestions(false); navigate('menu', item); }}
                >
                  <span>{item.name}</span>
                  <small>{item.cuisine}</small>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Nav Links */}
        <div className="nav-links">
          <button
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => navigate('home')}
          >Home</button>
          <button
            className={`nav-link ${currentPage === 'orders' ? 'active' : ''}`}
            onClick={() => navigate('orders')}
          >Orders</button>
          <button
            className={`nav-link ${currentPage === 'favourites' ? 'active' : ''}`}
            onClick={() => navigate('favourites')}
          >Favourites</button>
        </div>

        {/* Cart + Profile */}
        <div className="nav-actions">
          <button className="cart-btn" onClick={() => navigate('cart')}>
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button className="profile-btn" onClick={() => navigate('profile')}>
            FS
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;