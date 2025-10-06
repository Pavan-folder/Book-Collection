export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-gray-300 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-6 text-center text-sm">
        &copy; {new Date().getFullYear()} AI Book Explorer. All rights reserved.
      </div>
    </footer>
  );
}
