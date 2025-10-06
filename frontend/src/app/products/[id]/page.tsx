'use client';

import { useParams } from 'next/navigation';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProductDetail() {
  const params = useParams();
  const id = params.id as string;

  const { data: product, error, isLoading } = useSWR(
    `http://localhost:3001/products/${id}`,
    fetcher
  );

  if (error) return <div>Failed to load</div>;
  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="md:flex">
            <div className="md:flex-shrink-0">
              <img
                className="h-48 w-full object-cover md:w-48"
                src={product?.imageUrl || '/placeholder.jpg'}
                alt={product?.title}
              />
            </div>
            <div className="p-8">
              <h1 className="text-2xl font-bold text-gray-900">{product?.title}</h1>
              <p className="mt-2 text-lg text-gray-600">Price: {product?.price} {product?.currency}</p>
              <p className="mt-2 text-sm text-gray-500">Source ID: {product?.sourceId}</p>
              <p className="mt-2 text-sm text-gray-500">Source URL: {product?.sourceUrl}</p>
              {product?.detail && (
                <div className="mt-6">
                  <h2 className="text-lg font-medium text-gray-900">Description</h2>
                  <p className="mt-2 text-gray-600">{product.detail.description}</p>
                  {product.detail.reviews && product.detail.reviews.length > 0 && (
                    <div className="mt-6">
                      <h2 className="text-lg font-medium text-gray-900">Reviews</h2>
                      <div className="mt-4 space-y-4">
                        {product.detail.reviews.map((review: any) => (
                          <div key={review.id} className="border-t border-gray-200 pt-4">
                            <div className="flex items-center">
                              <p className="text-sm font-medium text-gray-900">{review.author}</p>
                              <p className="ml-2 text-sm text-gray-500">Rating: {review.rating}</p>
                            </div>
                            <p className="mt-1 text-sm text-gray-600">{review.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
