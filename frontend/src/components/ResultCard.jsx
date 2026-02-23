import React from 'react';
import { MapPin, Compass, Moon, Utensils, Info } from 'lucide-react';

export default function ResultCard({ plan }) {
  if (!plan) return null;

  return (
    <div id="result-card-content" className="mt-12 space-y-8 w-full max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 text-center relative overflow-hidden">
        {plan.hero_image_url ? (
          <div className="w-full h-64 sm:h-80 md:h-96 relative">
            <div className="absolute inset-0 bg-slate-900/40 z-10"></div>
            <img 
              src={plan.hero_image_url} 
              alt={`Trip to ${plan.destination}`} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-white">
              <h2 className="text-5xl font-extrabold mb-4 drop-shadow-lg text-center tracking-tight">
                Trip to {plan.destination}
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-white/90 font-medium bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 shadow-xl">
                <span>{plan.weather?.temperature}</span> • 
                <span>{plan.weather?.conditions}</span> •
                <span>{plan.weather?.clothing_advice}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-600 left-0"></div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Trip to {plan.destination}</h2>
            <div className="flex items-center justify-center gap-4 text-slate-500 mt-2 font-medium">
              <span>{plan.weather?.temperature}</span> • 
              <span>{plan.weather?.conditions}</span> •
              <span>{plan.weather?.clothing_advice}</span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Itinerary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Compass className="text-emerald-500 w-6 h-6" />
            3-Day Itinerary
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-emerald-800">Day 1</h4>
              <p className="text-sm text-slate-700 mt-1">{plan.itinerary?.day1}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-emerald-800">Day 2</h4>
              <p className="text-sm text-slate-700 mt-1">{plan.itinerary?.day2}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-emerald-800">Day 3</h4>
              <p className="text-sm text-slate-700 mt-1">{plan.itinerary?.day3}</p>
            </div>
            <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <h4 className="font-semibold text-indigo-800">Evening Activities</h4>
              <p className="text-sm text-indigo-900 mt-1">{plan.itinerary?.evening_activities}</p>
            </div>
          </div>
        </div>

        {/* Attractions & Hotels */}
        <div className="space-y-8">
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <MapPin className="text-rose-500 w-6 h-6" />
              Top Attractions
            </h3>
            <div className="space-y-4">
              {plan.places?.map((place, idx) => (
                <div key={idx} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                  <h4 className="font-semibold text-slate-800 text-lg">{place.name}</h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{place.description}</p>
                  <p className="text-xs text-rose-600 mt-2 font-medium bg-rose-50 inline-block px-2 py-1 rounded">
                    {place.estimated_time} • {place.suitable_for}
                  </p>
                </div>
              ))}
            </div>
            {plan.maps?.attractions_map_link && (
              <a href={plan.maps.attractions_map_link} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-rose-600 hover:underline">View Attractions Map &rarr;</a>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Moon className="text-blue-500 w-6 h-6" />
              Hotels
            </h3>
            <div className="space-y-4">
              {plan.hotels?.map((hotel, idx) => (
                <div key={idx} className="flex justify-between items-start border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                  <div className="pr-4">
                    <h4 className="font-semibold text-slate-800">{hotel.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">{hotel.rating}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded inline-block">{hotel.price_range}</p>
                    <div className="mt-2">
                      <a href={hotel.google_maps_link} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">View Map</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Budget */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Budget Estimate</h3>
          <div className="space-y-3 text-sm text-slate-600">
            <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded"><span>Flights</span> <span className="font-medium text-slate-800">{plan.budget_estimation?.flight_average_cost}</span></div>
            <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded"><span>Hotel</span> <span className="font-medium text-slate-800">{plan.budget_estimation?.hotel_total}</span></div>
            <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded"><span>Food</span> <span className="font-medium text-slate-800">{plan.budget_estimation?.food_per_day}</span></div>
            <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded"><span>Transport</span> <span className="font-medium text-slate-800">{plan.budget_estimation?.internal_transport}</span></div>
            <div className="border-t pt-4 mt-4 flex justify-between font-bold text-slate-900 text-lg px-2">
              <span>Total</span> <span className="text-emerald-600">{plan.budget_estimation?.total_estimated_cost}</span>
            </div>
          </div>
        </div>

        {/* Food */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center justify-center gap-2">
            <Utensils className="text-orange-500 w-6 h-6" />
            Local Bites
          </h3>
          <div className="space-y-4">
            {plan.food?.map((item, idx) => (
              <div key={idx} className="text-sm">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-slate-800">{item.name}</span>
                  <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-0.5 rounded">{item.price_range}</span>
                </div>
                <p className="text-xs text-slate-500">{item.cuisine_type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center justify-center gap-2">
            <Info className="text-cyan-500 w-6 h-6" />
            Travel Tips
          </h3>
          <div className="space-y-4">
            {plan.local_tips?.map((tip, idx) => (
              <div key={idx} className="text-sm">
                <span className="font-semibold text-slate-800 block mb-1">{tip.tip_category}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{tip.details}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {plan.image_gallery && plan.image_gallery.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center justify-center gap-2">
            Destination Gallery
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {plan.image_gallery.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-xl overflow-hidden shadow-sm">
                <img src={img} alt={`Gallery image ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
