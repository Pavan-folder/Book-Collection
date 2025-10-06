export default function LoadingSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md animate-pulse">
      <div className="aspect-w-3 aspect-h-4 bg-gray-300 rounded-t-lg"></div>
      <div className="p-5">
        <div className="h-6 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 bg-gray-300 rounded mb-1"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
  );
}
