import React from 'react';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

const Showcase = () => {
  const properties = [
    {
      id: 1,
      title: "Emerald Heights Residences",
      location: "Downtown District",
      price: "$2.5M - $4.2M",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      beds: "2-4",
      baths: "2-3",
      sqft: "1,200 - 2,500",
      status: "Featured Development"
    },
    {
      id: 2,
      title: "Skyline Tower Premium",
      location: "Business Central",
      price: "$1.8M - $3.1M",
      image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      beds: "1-3",
      baths: "1-2",
      sqft: "800 - 1,800",
      status: "Now Selling"
    },
    {
      id: 3,
      title: "Garden View Estates",
      location: "Suburban Haven",
      price: "$950K - $1.6M",
      image: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      beds: "3-5",
      baths: "2-4",
      sqft: "1,800 - 3,200",
      status: "Coming Soon"
    }
  ];

  return (
    <section id="properties" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Latest
            <span className="text-emerald-600"> Developments</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our premium property portfolio featuring modern architecture, 
            prime locations, and exceptional amenities designed for elevated living.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
            >
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {property.status}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white transition-colors duration-200">
                    View Details
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors duration-300">
                    {property.title}
                  </h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-emerald-600">{property.price}</div>
                  </div>
                </div>

                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>

                <div className="flex justify-between items-center text-sm text-gray-600 mb-6">
                  <div className="flex items-center">
                    <Bed className="h-4 w-4 mr-1" />
                    <span>{property.beds} beds</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="h-4 w-4 mr-1" />
                    <span>{property.baths} baths</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="h-4 w-4 mr-1" />
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>

                <button className="w-full bg-gray-50 hover:bg-emerald-50 text-gray-900 hover:text-emerald-600 py-3 rounded-lg font-semibold transition-all duration-300 border hover:border-emerald-200">
                  Schedule Viewing
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default Showcase;