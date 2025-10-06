'use client';

import useSWR from 'swr';
import Link from 'next/link';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Home() {
  const { data: navigations, error: navError, isLoading: navLoading } = useSWR('http://localhost:3001/navigation', fetcher);
  const { data: categories, error: catError, isLoading: catLoading } = useSWR('http://localhost:3001/categories', fetcher);

  if (navError || catError) return <div>Failed to load</div>;
  if (navLoading || catLoading) return <div>Loading...</div>;

  const collections = [
    // Placeholder for collections section
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Navigation Menu - Section 1 */}
      <nav className="flex justify-center space-x-8 mb-8 text-red-600 font-semibold">
        {navigations?.map((nav) => (
          <Link key={nav.id} href={`/categories?navigationId=${nav.id}`} className="hover:underline">
            {nav.title}
          </Link>
        ))}
      </nav>

      {/* Books Section - Section 2 */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {categories?.map((category) => (
            <Link key={category.id} href={`/products?categoryId=${category.id}`} className="bg-white rounded-lg shadow p-4 text-center cursor-pointer hover:shadow-lg transition-shadow block">
              {category.title}
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {navigations?.map((nav) => (
            <Link key={nav.id} href={`/categories?navigationId=${nav.id}`} className="bg-white rounded-lg shadow p-4 text-center cursor-pointer hover:shadow-lg transition-shadow block">
              {nav.title}
            </Link>
          ))}
        </div>
      </section>

      {/* Collections Section - Section 6 */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Collections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {collections.length === 0 ? (
            <p className="text-gray-500">No collections available</p>
          ) : (
            collections.map((collection) => (
              <div key={collection} className="bg-white rounded-lg shadow p-4 text-center cursor-pointer hover:shadow-lg transition-shadow">
                {collection}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
