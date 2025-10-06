'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Navigate to products page with search query
    window.location.href = `/products?search=${encodeURIComponent(searchTerm)}`;
  };

  return (
    <header className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-white text-3xl font-extrabold tracking-wide">
          AI Book Explorer
        </Link>
        <nav className="space-x-6 hidden md:flex">
          <Link href="/" className="text-gray-300 hover:text-white transition">
            Home
          </Link>
          <Link href="/categories" className="text-gray-300 hover:text-white transition">
            Categories
          </Link>
          <Link href="/products" className="text-gray-300 hover:text-white transition">
            Books
          </Link>
        </nav>
        <form onSubmit={handleSearch} className="ml-4 flex">
          <input
            type="text"
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-l-md px-3 py-1 w-48 md:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-r-md transition"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
