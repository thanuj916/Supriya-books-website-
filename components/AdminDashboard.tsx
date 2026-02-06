
import React, { useState } from 'react';
import { Book } from '../types';
import { CATEGORIES } from '../constants';
import { generateBookCover } from '../services/geminiService';

interface AdminDashboardProps {
  books: Book[];
  onUpdateBooks: (books: Book[]) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ books, onUpdateBooks, onLogout }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleEdit = (book: Book) => {
    setEditingId(book.id);
    setEditForm({ ...book });
  };

  const handleSave = () => {
    if (editForm) {
      const updatedBooks = books.map(b => b.id === editForm.id ? editForm : b);
      onUpdateBooks(updatedBooks);
      setEditingId(null);
      setEditForm(null);
    }
  };

  const handleGenerateAIImage = async () => {
    if (!editForm || !editForm.title || !editForm.author) {
      alert("Please provide at least a title and author first.");
      return;
    }

    setIsGenerating(true);
    try {
      const imageData = await generateBookCover(editForm.title, editForm.author, editForm.category);
      setEditForm(prev => prev ? { ...prev, coverImage: imageData } : null);
    } catch (error) {
      alert("Failed to generate AI cover. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this book from stock?')) {
      onUpdateBooks(books.filter(b => b.id !== id));
    }
  };

  const handleAddNew = () => {
    const newBook: Book = {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      author: '',
      category: 'Fiction',
      price: 19.99,
      stock: 5,
      coverImage: 'https://picsum.photos/seed/placeholder/400/600',
      description: ''
    };
    onUpdateBooks([...books, newBook]);
    handleEdit(newBook);
  };

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Inventory Management</h2>
          <p className="text-sm text-slate-500">Search, edit, and update your collection.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Search stock..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button 
            onClick={handleAddNew}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium text-sm whitespace-nowrap"
          >
            Add New Book
          </button>
          <button 
            onClick={onLogout}
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition font-medium text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Preview</th>
              <th className="px-6 py-4">Book Details</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredBooks.map((book) => (
              <tr key={book.id} className={`hover:bg-slate-50 transition ${editingId === book.id ? 'bg-indigo-50/30' : ''}`}>
                <td className="px-6 py-4">
                  <div className="w-12 h-16 rounded overflow-hidden shadow-sm bg-slate-100">
                    <img 
                      src={editingId === book.id ? editForm?.coverImage : book.coverImage} 
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  </div>
                </td>
                <td className="px-6 py-4">
                  {editingId === book.id ? (
                    <div className="space-y-2 max-w-xs">
                      <input 
                        className="w-full p-2 border rounded text-sm focus:ring-1 focus:ring-indigo-500"
                        value={editForm?.title}
                        onChange={(e) => setEditForm(f => f ? {...f, title: e.target.value} : null)}
                        placeholder="Title"
                      />
                      <input 
                        className="w-full p-2 border rounded text-xs text-slate-500 focus:ring-1 focus:ring-indigo-500"
                        value={editForm?.author}
                        onChange={(e) => setEditForm(f => f ? {...f, author: e.target.value} : null)}
                        placeholder="Author"
                      />
                      <div className="flex gap-2 items-center">
                         <input 
                            className="flex-grow p-2 border rounded text-[10px] text-slate-400 focus:ring-1 focus:ring-indigo-500 truncate"
                            value={editForm?.coverImage}
                            onChange={(e) => setEditForm(f => f ? {...f, coverImage: e.target.value} : null)}
                            placeholder="Image URL or generate ->"
                          />
                          <button 
                            onClick={handleGenerateAIImage}
                            disabled={isGenerating}
                            className={`p-2 rounded bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition ${isGenerating ? 'animate-pulse cursor-not-allowed' : ''}`}
                            title="Generate AI Book Cover"
                          >
                             {isGenerating ? (
                               <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                             ) : (
                               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" /></svg>
                             )}
                          </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="font-medium text-slate-800">{book.title || 'Untitled'}</div>
                      <div className="text-xs text-slate-500">{book.author || 'No Author'}</div>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === book.id ? (
                    <select 
                      className="p-2 border rounded text-sm focus:ring-1 focus:ring-indigo-500"
                      value={editForm?.category}
                      onChange={(e) => setEditForm(f => f ? {...f, category: e.target.value} : null)}
                    >
                      {CATEGORIES.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="px-2 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-tighter">{book.category}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === book.id ? (
                    <input 
                      type="number"
                      step="0.01"
                      className="w-20 p-2 border rounded text-sm focus:ring-1 focus:ring-indigo-500"
                      value={editForm?.price}
                      onChange={(e) => setEditForm(f => f ? {...f, price: parseFloat(e.target.value)} : null)}
                    />
                  ) : (
                    <span className="font-medium text-slate-700">${book.price.toFixed(2)}</span>
                  )}
                </td>
                <td className="px-6 py-4 font-mono">
                  {editingId === book.id ? (
                    <input 
                      type="number"
                      className="w-16 p-2 border rounded text-sm focus:ring-1 focus:ring-indigo-500"
                      value={editForm?.stock}
                      onChange={(e) => setEditForm(f => f ? {...f, stock: parseInt(e.target.value)} : null)}
                    />
                  ) : (
                    <span className={`text-sm font-semibold px-2 py-0.5 rounded ${book.stock < 5 ? 'bg-red-50 text-red-600' : 'text-slate-600'}`}>
                      {book.stock}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right space-x-3">
                  {editingId === book.id ? (
                    <button 
                      onClick={handleSave}
                      className="text-green-600 hover:text-green-800 font-bold text-xs uppercase tracking-wider"
                    >
                      Save
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleEdit(book)}
                      className="text-indigo-600 hover:text-indigo-800 font-bold text-xs uppercase tracking-wider"
                    >
                      Edit
                    </button>
                  )}
                  <button 
                    onClick={() => handleDelete(book.id)}
                    className="text-red-500 hover:text-red-700 font-bold text-xs uppercase tracking-wider"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            {filteredBooks.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                  No books found matching "{searchQuery}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
