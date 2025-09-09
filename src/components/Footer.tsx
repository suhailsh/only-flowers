export default function Footer() {
  return (
    <footer className="bg-green-900 text-gray-200 mt-12">
      <div className="container mx-auto text-center py-6 px-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Daim Luxe. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Luxury Wholesale Flowers · Crafted for Florists, Hotels & Event Planners
        </p>
      </div>
    </footer>
  );
}
