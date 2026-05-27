import Navigation from "@/components/Navigation";
import { useState } from "react";
import { MapPin, Phone, MapIcon, Plus } from "lucide-react";
import { useSearchParams } from "react-router-dom";

export default function Catalogue() {
  const [searchParams] = useSearchParams();
  const propertyType = searchParams.get("type");
  const locations = [
    "Nairobi",
    "Eldoret",
    "Mombasa",
    "Kisumu",
    "Nakuru",
  ];

  const [activeCategory, setActiveCategory] = useState<"homes" | "shops" | "tents">("homes");
  const [selectedLocation, setSelectedLocation] = useState<string>("Nairobi");
  const [priceRange, setPriceRange] = useState<"all" | "budget" | "mid" | "premium">("all");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<number | null>(null);

  // Mock data by property type
  const mockData: Record<string, Record<string, Array<{
    id: number;
    location: string;
    price: number;
    size: string;
    agent: string;
    phone: string;
  }>>> = {
    homes: {
      Nairobi: [
        { id: 1, location: "Westlands", price: 35000, size: "2 Bedroom", agent: "John Kariuki", phone: "0712345678" },
        { id: 2, location: "Kilimani", price: 45000, size: "3 Bedroom", agent: "Mary Njeri", phone: "0723456789" },
        { id: 3, location: "South B", price: 28000, size: "1 Bedroom", agent: "Peter Mwangi", phone: "0734567890" },
        { id: 4, location: "Langata", price: 32000, size: "2 Bedroom", agent: "Grace Omondi", phone: "0745678901" },
        { id: 5, location: "Runda", price: 55000, size: "4 Bedroom", agent: "David Kipchoge", phone: "0756789012" },
        { id: 6, location: "Airbnb", price: 25000, size: "Studio", agent: "Sarah Kipchoge", phone: "0767890123" },
      ],
      Eldoret: [
        { id: 7, location: "Town Centre", price: 18000, size: "1 Bedroom", agent: "James Kiplagat", phone: "0712345678" },
        { id: 8, location: "Kapsoya", price: 22000, size: "2 Bedroom", agent: "Ruth Kipchoge", phone: "0723456789" },
        { id: 9, location: "Langas", price: 20000, size: "2 Bedroom", agent: "Moses Kiplagat", phone: "0734567890" },
      ],
      Mombasa: [
        { id: 10, location: "Nyali", price: 32000, size: "2 Bedroom", agent: "Ali Hassan", phone: "0712345678" },
        { id: 11, location: "Tudor", price: 28000, size: "1 Bedroom", agent: "Fatima Mohamed", phone: "0723456789" },
        { id: 12, location: "Likoni", price: 20000, size: "Studio", agent: "Hussein Ali", phone: "0734567890" },
      ],
      Kisumu: [
        { id: 13, location: "Town Centre", price: 16000, size: "1 Bedroom", agent: "Otieno Kipchoge", phone: "0712345678" },
        { id: 14, location: "Milimani", price: 19000, size: "2 Bedroom", agent: "Amina Ochieng", phone: "0723456789" },
      ],
      Nakuru: [
        { id: 15, location: "Menengai", price: 21000, size: "2 Bedroom", agent: "Kevin Kipchoge", phone: "0712345678" },
        { id: 16, location: "Kenyatta Ave", price: 25000, size: "2 Bedroom", agent: "Lucy Kiplagat", phone: "0723456789" },
      ],
    },
    shops: {
      Nairobi: [
        { id: 101, location: "CBD", price: 85000, size: "500 sqft", agent: "Jane Mwangi", phone: "0712345678" },
        { id: 102, location: "Parklands", price: 72000, size: "400 sqft", agent: "Robert Kipchoge", phone: "0723456789" },
        { id: 103, location: "Westlands", price: 95000, size: "600 sqft", agent: "Alice Njoroge", phone: "0734567890" },
      ],
      Eldoret: [
        { id: 104, location: "Town Centre", price: 45000, size: "350 sqft", agent: "Samuel Kiplagat", phone: "0712345678" },
        { id: 105, location: "Kapsoya", price: 55000, size: "400 sqft", agent: "Elizabeth Kipchoge", phone: "0723456789" },
      ],
      Mombasa: [
        { id: 106, location: "Old Town", price: 65000, size: "450 sqft", agent: "Rashid Hassan", phone: "0712345678" },
        { id: 107, location: "Nyali", price: 75000, size: "500 sqft", agent: "Aisha Mohamed", phone: "0723456789" },
      ],
      Kisumu: [
        { id: 108, location: "Town Centre", price: 40000, size: "350 sqft", agent: "Benjamin Otieno", phone: "0712345678" },
      ],
      Nakuru: [
        { id: 109, location: "Town Centre", price: 50000, size: "400 sqft", agent: "Patricia Kiplagat", phone: "0712345678" },
      ],
    },
    tents: {
      Nairobi: [
        { id: 201, location: "Eastleigh", price: 12000, size: "Standard", agent: "Mohamed Ahmed", phone: "0712345678" },
        { id: 202, location: "Kamukunji", price: 10000, size: "Small", agent: "Ibrahim Hassan", phone: "0723456789" },
        { id: 203, location: "Kiamaiko", price: 15000, size: "Large", agent: "Fatuma Ibrahim", phone: "0734567890" },
      ],
      Eldoret: [
        { id: 204, location: "Langas", price: 8000, size: "Small", agent: "Hassan Kiplagat", phone: "0712345678" },
        { id: 205, location: "Kapsoya", price: 10000, size: "Standard", agent: "Zainab Ahmed", phone: "0723456789" },
      ],
      Mombasa: [
        { id: 206, location: "Majengo", price: 9000, size: "Standard", agent: "Omar Ali", phone: "0712345678" },
        { id: 207, location: "Likoni", price: 7500, size: "Small", agent: "Halima Abdi", phone: "0723456789" },
      ],
      Kisumu: [
        { id: 208, location: "Omariana", price: 8000, size: "Standard", agent: "Kamau Otieno", phone: "0712345678" },
      ],
      Nakuru: [
        { id: 209, location: "Bondeni", price: 9000, size: "Standard", agent: "Wanjiru Kiplagat", phone: "0712345678" },
      ],
    },
  };

  const mockHouses = mockData[propertyType as keyof typeof mockData] || mockData.homes;

  const filteredHouses = mockHouses[selectedLocation] || [];

  const filterByPrice = (houses: typeof filteredHouses) => {
    if (priceRange === "budget") return houses.filter((h) => h.price < 20000);
    if (priceRange === "mid") return houses.filter((h) => h.price >= 20000 && h.price < 35000);
    if (priceRange === "premium") return houses.filter((h) => h.price >= 35000);
    return houses;
  };

  const displayedHouses = filterByPrice(filteredHouses);

  const handleViewDetails = (houseId: number) => {
    setSelectedHouse(houseId);
    setShowPaymentModal(true);
  };

  const PropertyCard = ({ property, image }: { property: any, image: string }) => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={property.size}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 text-center">
        <div className="mb-3">
          <h3 className="font-bold text-lg text-black">
            KES {property.price.toLocaleString()}/mo
          </h3>
          <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            {property.location}
          </div>
        </div>
        <div className="mb-4 space-y-2 text-sm">
          <p className="text-gray-700">
            <span className="font-semibold">Agent:</span>{" "}
            {property.agent}
          </p>
          {selectedHouse === property.id ? (
            <div className="flex items-center justify-center gap-2 text-gray-700">
              <Phone className="w-4 h-4 text-gold-dark" />
              {property.phone}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 text-gray-500 text-xs">
              <Phone className="w-4 h-4" />
              Pay to view contact
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleViewDetails(property.id)}
            className="flex-1 bg-gold-dark hover:bg-gold-dark/90 text-white font-medium text-sm py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
          >
            <MapIcon className="w-3 h-3" />
            View Map
          </button>
          <button
            onClick={() => handleViewDetails(property.id)}
            className="flex-1 bg-jungle-dark hover:bg-jungle-dark/90 text-white font-medium text-sm py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
          >
            <Phone className="w-3 h-3" />
            Contact
          </button>
        </div>
      </div>
    </div>
  );

  const CategorySection = ({ type, title, description, image }: { type: "homes" | "shops" | "tents", title: string, description: string, image: string }) => {
    const categoryData = mockData[type];
    const categoryProperties = Object.values(categoryData).flat();

    return (
      <section className={`py-16 sm:py-24 md:py-32 ${type === "homes" ? "bg-white" : type === "shops" ? "bg-gray-50" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-black mb-4 tracking-tight">
              {title}
            </h2>
            <p className="text-gray-700 text-lg">
              {description}
            </p>
          </div>

          <div className="mb-8 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-black mb-3">
                Location
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {locations.map((location) => (
                  <button
                    key={location}
                    onClick={() => setSelectedLocation(location)}
                    className={`py-3 px-4 rounded-lg font-medium transition-colors ${
                      selectedLocation === location
                        ? "bg-gold-dark text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-3">
                Price Range
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  { value: "all", label: "All Prices" },
                  { value: "budget", label: "Budget" },
                  { value: "mid", label: "Mid" },
                  { value: "premium", label: "Premium" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setPriceRange(option.value as any)}
                    className={`py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      priceRange === option.value
                        ? "bg-black text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {displayedHouses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedHouses.slice(0, 6).map((property) => (
                <PropertyCard key={property.id} property={property} image={image} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No {title.toLowerCase()} found in {selectedLocation}
              </p>
            </div>
          )}
        </div>
      </section>
    );
  };

  return (
    <>
      <Navigation />

      {/* Header */}
      <div className="bg-gradient-to-br from-gray-100/50 to-gold-light/10 py-12 border-b border-gold-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-3">
            Browse Properties
          </h1>
          <p className="text-gray-700">
            Explore verified properties across Kenya
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {[
              { value: "homes", label: "Homes" },
              { value: "shops", label: "Shops" },
              { value: "tents", label: "Tents" },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveCategory(tab.value as any)}
                className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                  activeCategory === tab.value
                    ? "border-gold-dark text-gold-dark"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Category Section */}
      {activeCategory === "homes" && (
        <CategorySection
          type="homes"
          title="Homes"
          description="Find your perfect residential property across Kenya. From apartments to spacious houses, discover verified homes."
          image="https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2Feb9d5e0760ad4e7f8434d6afd4dba74e?format=webp&width=800&height=1200"
        />
      )}

      {activeCategory === "shops" && (
        <CategorySection
          type="shops"
          title="Shops"
          description="Find prime commercial spaces for your retail or business needs. Ideal locations across Kenya."
          image="https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2F132705353ae549d482a60a22120d59ed?format=webp&width=800&height=1200"
        />
      )}

      {activeCategory === "tents" && (
        <CategorySection
          type="tents"
          title="Tents"
          description="Temporary and semi-permanent tent spaces for events, markets, and seasonal businesses."
          image="https://cdn.builder.io/api/v1/image/assets%2F13dcd905bbdb45e0ac14fd42a940c54a%2F569078bc98474b3090ad700b5c6250d0?format=webp&width=800&height=1200"
        />
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-sm w-full p-8 text-center">
            <h3 className="text-2xl font-bold text-black mb-2">
              View Full Details
            </h3>
            <p className="text-gray-600 mb-6">
              Pay KES 100 to view the Google Map location and caretaker contact
              information for this property.
            </p>

            <div className="bg-gold-light/20 p-4 rounded-lg mb-6 border border-gold-light">
              <div className="text-center">
                <div className="text-4xl mb-2">💳</div>
                <p className="font-semibold text-black">KES 100</p>
                <p className="text-sm text-gray-600">View Details</p>
              </div>
            </div>

            <button className="w-full bg-gold-dark hover:bg-gold-dark/90 text-white font-semibold py-3 rounded-lg transition-colors mb-3">
              Pay & View Details
            </button>

            <button
              onClick={() => setShowPaymentModal(false)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 md:py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>&copy; 2026 kejazone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
