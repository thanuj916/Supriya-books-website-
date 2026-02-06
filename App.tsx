
import React, { useState, useEffect, useCallback } from 'react';
import { Book, ViewMode } from './types';
import { INITIAL_BOOKS, STORE_LOCATION, CATEGORIES } from './constants';
import AdminDashboard from './components/AdminDashboard';
import { getStoreGrounding, getBookRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.USER);
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('lumina_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [loginPass, setLoginPass] = useState('');
  const [locationGrounding, setLocationGrounding] = useState<{text: string, links: any[]}>({ text: 'Loading address info...', links: [] });
  const [categoryQuote, setCategoryQuote] = useState('');

  useEffect(() => {
    localStorage.setItem('lumina_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    const fetchLocation = async () => {
      const data = await getStoreGrounding(STORE_LOCATION.address);
      setLocationGrounding(data);
    };
    fetchLocation();
  }, []);

  useEffect(() => {
    const fetchQuote = async () => {
      const quote = await getBookRecommendation(selectedCategory);
      setCategoryQuote(quote);
    };
    fetchQuote();
  }, [selectedCategory]);

  const handleUpdateBooks = (newBooks: Book[]) => {
    setBooks(newBooks);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPass === 'admin123') {
      setViewMode(ViewMode.ADMIN);
      setShowLogin(false);
      setLoginPass('');
    } else {
      alert('Invalid credentials. Use admin123');
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => {setViewMode(ViewMode.USER); setSelectedCategory('All'); setSearchQuery('');}}>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Lumina Books</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => setViewMode(ViewMode.USER)}
                className={`text-sm font-medium transition ${viewMode === ViewMode.USER ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-500'}`}
              >
                Storefront
              </button>
              <button 
                onClick={() => setShowLogin(true)}
                className={`text-sm font-medium transition ${viewMode === ViewMode.ADMIN ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-500'}`}
              >
                Admin Panel
              </button>
            </div>

            <div className="md:hidden">
               <button onClick={() => setShowLogin(true)} className="p-2 text-slate-400"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section (User Only) */}
      {viewMode === ViewMode.USER && (
        <div className="bg-indigo-900 text-white py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute transform -rotate-12 -left-20 -top-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute transform rotate-12 -right-20 -bottom-20 w-96 h-96 bg-indigo-400 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 italic">Where stories find a home.</h1>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
              Curating the world's most evocative literature for the Portland community. From timeless classics to tomorrow's bestsellers.
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => document.getElementById('search-input')?.focus()} className="bg-white text-indigo-900 px-8 py-3 rounded-full font-semibold hover:bg-indigo-50 transition shadow-lg">Start Searching</button>
               <button className="border border-indigo-200 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition">Our History</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {viewMode === ViewMode.USER ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar / Categories */}
            <aside className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Categories</h3>
                <nav className="flex flex-col space-y-2">
                  {CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`text-left px-4 py-2 rounded-lg transition ${selectedCategory === category ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
                    >
                      {category}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Location Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-2">Visit Us</h3>
                <p className="text-sm text-slate-500 mb-4">{STORE_LOCATION.address}, {STORE_LOCATION.city}</p>
                <div className="bg-slate-50 p-4 rounded-xl text-xs text-slate-600 mb-4 border border-slate-100 italic">
                   "{locationGrounding.text.slice(0, 100)}..."
                </div>
                {locationGrounding.links.length > 0 && (
                  <a 
                    href={locationGrounding.links[0].uri} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center text-sm font-semibold text-indigo-600 hover:underline"
                  >
                    View on Google Maps <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                )}
              </div>
            </aside>

            {/* Book Grid */}
            <div className="lg:col-span-3">
              <div className="mb-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h2 className="text-3xl font-bold text-slate-800">{selectedCategory} Books</h2>
                  {categoryQuote && (
                    <p className="text-sm italic text-slate-400 max-w-xs md:text-right">
                      "{categoryQuote}"
                    </p>
                  )}
                </div>

                {/* Search Bar */}
                <div className="relative max-w-xl">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    id="search-input"
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-2xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm placeholder-slate-400 shadow-sm"
                    placeholder="Search by title or author..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredBooks.map(book => (
                  <div key={book.id} className="group cursor-pointer">
                    <div className="aspect-[2/3] overflow-hidden rounded-2xl mb-4 shadow-md bg-slate-200 relative">
                      <img 
                        src={book.coverImage} 
                        alt={book.title}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
                         <button className="w-full py-2 bg-white text-slate-900 rounded-lg font-semibold text-sm">Quick View</button>
                      </div>
                      {book.stock <= 0 && (
                        <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                          <span className="bg-red-500 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Out of Stock</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-indigo-600 uppercase">{book.category}</div>
                      <h3 className="font-bold text-lg text-slate-800 group-hover:text-indigo-600 transition truncate">{book.title}</h3>
                      <p className="text-sm text-slate-500">{book.author}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-bold text-slate-900">${book.price.toFixed(2)}</span>
                        <span className={`text-xs ${book.stock > 10 ? 'text-green-600' : 'text-orange-500'}`}>
                          {book.stock} in stock
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredBooks.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-slate-400 text-lg">No books found matching your criteria.</p>
                  <button onClick={() => {setSelectedCategory('All'); setSearchQuery('');}} className="mt-4 text-indigo-600 font-semibold hover:underline">Clear all filters</button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <AdminDashboard 
            books={books} 
            onUpdateBooks={handleUpdateBooks} 
            onLogout={() => setViewMode(ViewMode.USER)} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white font-bold text-lg mb-4 italic">Lumina Books</h4>
              <p className="text-sm leading-relaxed mb-4">A sanctuary for book lovers in the heart of Portland. Our passion is finding the right book for the right person.</p>
              <div className="flex space-x-4">
                 {/* Mock Socials */}
                 <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition cursor-pointer">
                    <span className="text-xs text-white">IG</span>
                 </div>
                 <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition cursor-pointer">
                    <span className="text-xs text-white">TW</span>
                 </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Contact</h4>
              <ul className="text-sm space-y-2">
                <li>{STORE_LOCATION.phone}</li>
                <li>{STORE_LOCATION.email}</li>
                <li>{STORE_LOCATION.address}</li>
                <li>{STORE_LOCATION.city}, {STORE_LOCATION.state}</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Hours</h4>
              <ul className="text-sm space-y-2">
                <li className="flex justify-between"><span>Mon - Fri:</span> <span>9:00 AM - 8:00 PM</span></li>
                <li className="flex justify-between"><span>Sat:</span> <span>10:00 AM - 9:00 PM</span></li>
                <li className="flex justify-between"><span>Sun:</span> <span>11:00 AM - 6:00 PM</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
            &copy; {new Date().getFullYear()} Lumina Books Collective. All rights reserved. Built with Gemini AI.
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full animate-in fade-in zoom-in duration-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Admin Login</h2>
            <p className="text-sm text-slate-500 mb-6">Enter credentials to manage bookstore inventory.</p>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Passphrase</label>
                <input 
                  autoFocus
                  type="password"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter 'admin123'"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
              >
                Access Dashboard
              </button>
              <button 
                type="button"
                onClick={() => setShowLogin(false)}
                className="w-full text-slate-400 text-sm font-medium py-2"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
