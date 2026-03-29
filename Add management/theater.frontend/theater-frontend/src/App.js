import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage/HomePage';
import AdsPage from './pages/AdsPage/Page';
import QuotationPage from "./pages/QuotationsPage/QuotationsPage";
import UsersPage from './pages/UsersPage/Page';
import BookingPage from './pages/BookingPage/Page';
import PaymentPage from './pages/PaymentPage/Page';
import TheaterPage from './pages/TheaterPage/Page';
import ResellerPage from './pages/ResellerPage/Page';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'ads':
        return <AdsPage />;
      case 'quotation':
        return <QuotationPage />
      case 'users':
        return <UsersPage />;
      case 'booking':
        return <BookingPage />;
      case 'payment':
        return <PaymentPage />;
      case 'theater':
        return <TheaterPage />;
      case 'reseller':
        return <ResellerPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="App">
      <Header />
      <Navbar onNavClick={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
