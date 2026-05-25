import React, { useState, useMemo } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Favourites from './pages/Favourites';
import Profile from './pages/Profile';
import RestaurantMenu from './pages/RestaurantMenu';
import Cart from './pages/Cart';
import { restaurants } from './data/restaurants';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [selectedCity, setSelectedCity] = useState('Hyderabad');
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) setSelectedRestaurant(data);
  };

  const addToCart = (item, restaurant) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + item.quantity } : c);
      }
      return [...prev, { ...item, restaurantName: restaurant.name }];
    });
  };

  const updateCartItem = (id, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(c => c.id !== id));
    } else {
      setCart(prev => prev.map(c => c.id === id ? { ...c, quantity } : c));
    }
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder = {
      id: Date.now(),
      items: [...cart],
      total,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      status: 'Preparing',
      restaurantName: cart[0]?.restaurantName || 'Restaurant',
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    navigate('orders');
  };

  const toggleFavourite = (restaurant) => {
    setFavourites(prev => {
      const exists = prev.find(f => f.id === restaurant.id);
      if (exists) return prev.filter(f => f.id !== restaurant.id);
      return [...prev, restaurant];
    });
  };

  const isFavourite = (id) => favourites.some(f => f.id === id);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredRestaurants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return restaurants;
    return restaurants.filter(r =>
      r.name.toLowerCase().includes(query) ||
      r.cuisine.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home
          navigate={navigate}
          toggleFavourite={toggleFavourite}
          isFavourite={isFavourite}
          searchQuery={searchQuery}
          filteredRestaurants={filteredRestaurants}
        />;
      case 'menu':
        return <RestaurantMenu restaurant={selectedRestaurant} navigate={navigate} addToCart={addToCart} cart={cart} />;
      case 'cart':
        return <Cart cart={cart} updateCartItem={updateCartItem} placeOrder={placeOrder} navigate={navigate} />;
      case 'orders':
        return <Orders orders={orders} navigate={navigate} />;
      case 'favourites':
        return <Favourites favourites={favourites} navigate={navigate} toggleFavourite={toggleFavourite} />;
      case 'profile':
        return <Profile />;
      default:
        return <Home navigate={navigate} toggleFavourite={toggleFavourite} isFavourite={isFavourite} />;
    }
  };

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        navigate={navigate}
        cartCount={cartCount}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={filteredRestaurants}
      />
      <div className="page-content">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;