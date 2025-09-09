export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-green-800 text-center mb-12">
          About Us
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT COLUMN - TEXT */}
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg font-semibold text-green-900">
              Wholesale Excellence in Exotic & High-End Blooms
            </p>

            <p>
              Welcome to <span className="font-bold">Daim Luxe</span>, where the
              world’s most exquisite flowers meet unmatched wholesale service.
              We deliver a wide range of exotic, rare, and high-end blooms to
              florists, event designers, luxury retailers, and floral artists
              across the country.
            </p>

            <p>
              At Daim Luxe, we believe flowers are more than just decoration—they
              are statements of{" "}
              <span className="italic">beauty, emotion, and artistry</span>.
              That’s why we source only the finest varieties from top growers
              around the globe—from the vibrant orchids of Thailand to the rare
              garden roses of Ecuador and the lush hydrangeas of the Netherlands.
            </p>

            <p>
              Our curated floral selections are chosen for their exceptional
              quality, color, form, and longevity—ensuring every stem meets the
              standards of luxury design.
            </p>

            <h2 className="text-2xl font-semibold text-green-800 mt-8">
              We specialize in:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Rare and exotic flower varieties</li>
              <li>Premium seasonal blooms</li>
              <li>Consistent, fresh weekly deliveries</li>
              <li>Personalized sourcing for custom orders</li>
              <li>Eco-conscious logistics and packaging</li>
            </ul>

            <p>
              With a streamlined ordering system and nationwide delivery, we
              make it easier than ever to access premium flowers at wholesale
              scale—without compromising on freshness or artistry.
            </p>

            <p className="font-semibold text-green-900">
              Join the new era of floral excellence. <br />
              Discover the difference with Daim Luxe—where every bloom is a
              masterpiece.
            </p>
          </div>

          {/* RIGHT COLUMN - IMAGE */}
          <div className="flex justify-center">
            <img
              src="/images/about-flowers.jpg"
              alt="Luxury flowers"
              className="rounded-2xl shadow-xl w-full max-w-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
