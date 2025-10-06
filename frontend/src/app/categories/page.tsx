'use client';

import { useSearchParams } from 'next/navigation';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Categories() {
  const searchParams = useSearchParams();
  const navigationId = searchParams.get('navigationId');

  const { data: categories, error, isLoading } = useSWR(
    navigationId ? `http://localhost:3001/categories?navigationId=${navigationId}` : null,
    fetcher
  );

  if (error) return <div>Failed to load</div>;
  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Categories</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories?.map((category: any) => (
            <div key={category.id} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900">{category.title}</h3>
                <p className="mt-2 text-sm text-gray-500">Slug: {category.slug}</p>
                <p className="mt-2 text-sm text-gray-500">Product count: {category.productCount}</p>
                <p className="mt-2 text-sm text-gray-500">Last scraped: {category.lastScrapedAt}</p>
                <div className="mt-4">
                  <a
                    href={`/products?categoryId=${category.id}`}
                    className="text-indigo-600 hover:text-indigo-500"
                  >
                    View Products →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
