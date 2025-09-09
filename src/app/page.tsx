'use client';

import { useState } from 'react';

export default function Home() {
  const [selectedFlower, setSelectedFlower] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  // Flower data from the PDF
  const flowers = [
    {
      id: 1,
      name: "Stem Rose - Amorosa Premium",
      description: "Premium quality roses",
      price: "$45.00",
      colors: ["Red", "Pink", "Dark Pink", "White", "Vanilla Cream", "Peach", "Warm Yellow", "Yellow", "Orange", "Blue"],
      bundle: "20 stems / bunch",
      length: "70-100 cm",
      icon: "🌹"
    },
    {
      id: 2,
      name: "Gladiolus - Double",
      description: "Double gladiolus flowers",
      price: "$35.00",
      colors: ["White", "Red"],
      bundle: "10 stems / bunch",
      length: "70-100 cm",
      icon: "⚜️"
    },
    {
      id: 3,
      name: "Alstroemeria",
      description: "Beautiful alstroemeria flowers",
      price: "$30.00",
      colors: ["Red", "Pink", "Yellow"],
      bundle: "10 stems / bunch",
      length: "70-100 cm",
      icon: "💮"
    },
    {
      id: 4,
      name: "Chrysanthemum",
      description: "Vibrant chrysanthemums",
      price: "$28.00",
      colors: ["Red", "Dark Pink", "Pink", "Orange", "Yellow", "Green", "Peach", "White"],
      bundle: "10 stems / bunch",
      length: "70-90 cm",
      icon: "🌸"
    },
    {
      id: 5,
      name: "Standard Carnation",
      description: "Classic carnations",
      price: "$25.00",
      colors: ["Red", "Pink", "Dark Pink", "Peach", "Yellow", "Green", "White", "Orange"],
      bundle: "20 stems / bunch",
      length: "50-60 cm",
      icon: "🌺"
    },
    {
      id: 6,
      name: "Spray Carnation",
      description: "Spray carnation variety",
      price: "$27.00",
      colors: ["Red", "Pink", "Dark Pink", "Peach", "Yellow", "Green", "White", "Orange"],
      bundle: "20 stems / bunch",
      length: "50-60 cm",
      icon: "💐"
    },
    {
      id: 7,
      name: "Gerbera",
      description: "Colorful gerbera daisies",
      price: "$32.00",
      colors: ["Red", "Pink", "Pastel", "Yellow", "Peach", "White"],
      bundle: "10 stems / bunch",
      length: "50-70 cm",
      icon: "🌼"
    },
    {
      id: 8,
      name: "Anthurium Small",
      description: "Small anthurium flowers",
      price: "$40.00",
      colors: ["Red", "White", "Green"],
      bundle: "80 pcs / box",
      length: "N/A",
      icon: "🔥"
    },
    {
      id: 9,
      name: "Anthurium Large",
      description: "Large anthurium flowers",
      price: "$55.00",
      colors: ["Red", "White", "Green"],
      bundle: "50-60 pcs / box",
      length: "N/A",
      icon: "❤️"
    },
    {
      id: 10,
      name: "Anthurium Extra Large",
      description: "Extra large anthurium flowers",
      price: "$70.00",
      colors: ["Red", "White", "Green"],
      bundle: "30-40 pcs / box",
      length: "N/A",
      icon: "💚"
    },
    {
      id: 11,
      name: "Orchids",
      description: "Exotic orchid flowers",
      price: "$65.00",
      colors: ["Various"],
      bundle: "10 stems / bunch",
      length: "N/A",
      icon: "🦋"
    },
    {
      id: 12,
      name: "Tiger Lilies",
      description: "Striking tiger lilies",
      price: "$38.00",
      colors: ["Orange with spots"],
      bundle: "10 stems / bunch",
      length: "N/A",
      icon: "🐯"
    }
  ];

  const openModal = (flower: any) => {
    setSelectedFlower(flower);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedFlower(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50">
      {/* Header */}


      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-pink-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-green-800 mb-4">Premium Wholesale Flowers</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover our exquisite collection of fresh flowers, carefully sourced from around the world.
          </p>
        </div>
      </section>

      {/* Featured Bouquets */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Our Flower Collection</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {flowers.map((flower) => (
              <div
                key={flower.id}
                className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
                onClick={() => openModal(flower)}              >
                <div className="h-56 bg-gradient-to-br from-green-50 to-pink-50 relative flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">{flower.icon}</div>
                    <span className="text-gray-500 text-sm">Click to view details</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-green-800 mb-2">{flower.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{flower.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-green-700 font-bold text-lg">{flower.price}</span>
                    <span className="text-sm text-gray-500">{flower.bundle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Modal */}
      {showModal && selectedFlower && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="bg-white rounded-xl max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md z-10"
                onClick={closeModal}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="h-64 bg-gradient-to-br from-green-50 to-pink-50 flex items-center justify-center">
                <div className="text-8xl">{selectedFlower.icon}</div>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-green-800 mb-2">{selectedFlower.name}</h2>
              <p className="text-gray-600 mb-4">{selectedFlower.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500">Price</h3>
                  <p className="text-green-700 font-bold text-xl">{selectedFlower.price}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500">Bundle</h3>
                  <p className="text-gray-700">{selectedFlower.bundle}</p>
                </div>
                {selectedFlower.length !== "N/A" && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500">Length</h3>
                    <p className="text-gray-700">{selectedFlower.length}</p>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-2">Available Colors</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedFlower.colors.map((color: string, index: number) => (
                    <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm text-gray-500">Click outside this window or the X button to close</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}