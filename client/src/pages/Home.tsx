import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, DollarSign, Hotel, Utensils, AlertCircle, ChevronDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

/**
 * Delhi 3-Day Trip Planner
 * 
 * Design Philosophy: Modern Minimalism with Cultural Accents
 * - Clean layouts with warm Indian-inspired colors (terracotta, saffron, indigo)
 * - Typography-driven hierarchy with Poppins (headlines) and Lora (body)
 * - Asymmetric grid layout with full-width hero sections
 * - Subtle shadows and smooth animations
 */

const budgetData = [
  { category: "Accommodation", low: 2000, mid: 4000, luxury: 12000 },
  { category: "Food", low: 500, mid: 1500, luxury: 3000 },
  { category: "Transport", low: 200, mid: 300, luxury: 500 },
  { category: "Attractions", low: 600, mid: 1000, luxury: 1500 },
];

const hotelCategories = [
  {
    name: "Luxury Hotels",
    price: "₹8,000-25,000+/night",
    hotels: [
      { name: "The Oberoi New Delhi", location: "Connaught Place", features: "5-star, fine dining, spa" },
      { name: "Taj Palace", location: "Lutyens Delhi", features: "5-star, heritage property" },
      { name: "The Leela Palace", location: "New Delhi", features: "5-star, luxury spa, rooftop bar" },
    ]
  },
  {
    name: "Mid-Range Hotels",
    price: "₹3,000-8,000/night",
    hotels: [
      { name: "The Lalit New Delhi", location: "Connaught Place", features: "4-star, central location" },
      { name: "Sheraton New Delhi", location: "South Delhi", features: "4-star, safe area" },
      { name: "Ibis New Delhi Aerocity", location: "Aerocity", features: "3-star, budget-friendly" },
    ]
  },
  {
    name: "Budget Options",
    price: "₹500-3,000/night",
    hotels: [
      { name: "Joey's Hostel", location: "Paharganj", features: "Dorms, social atmosphere" },
      { name: "Haveli Hauz Khas", location: "Hauz Khas", features: "Budget hotel, good reviews" },
      { name: "Tree of Life B&B", location: "South Delhi", features: "Guesthouse, personalized service" },
    ]
  }
];

const dayItinerary = [
  {
    day: 1,
    title: "Old Delhi - Culture & History",
    theme: "Chaotic, vibrant, sensory",
    attractions: [
      { name: "Red Fort (Lal Qila)", time: "9:30 AM - 11:30 AM", cost: "₹600", highlight: "UNESCO World Heritage Site, Mughal architecture" },
      { name: "Jama Masjid", time: "11:45 AM - 1:15 PM", cost: "₹100 (camera)", highlight: "One of India's largest mosques, climb the minaret" },
      { name: "Raj Ghat", time: "2:00 PM - 3:00 PM", cost: "Free", highlight: "Gandhi Memorial, serene gardens" },
      { name: "Chandni Chowk Market", time: "3:30 PM - 6:00 PM", cost: "₹50-200/item", highlight: "Street food tour, vibrant market" },
    ]
  },
  {
    day: 2,
    title: "New Delhi - Architecture & Monuments",
    theme: "Monumental, historical, artistic",
    attractions: [
      { name: "Agrasen ki Baoli", time: "8:00 AM - 8:30 AM", cost: "Free", highlight: "Ancient stepwell, Instagram-worthy" },
      { name: "India Gate", time: "9:00 AM - 10:30 AM", cost: "Free", highlight: "War memorial, 42 meters tall" },
      { name: "Humayun's Tomb", time: "11:00 AM - 1:00 PM", cost: "₹600", highlight: "Stunning Mughal architecture, red sandstone" },
      { name: "Lodhi Garden", time: "4:00 PM - 5:30 PM", cost: "Free", highlight: "Historic monuments in park, sunset views" },
      { name: "Lodhi Art District", time: "5:45 PM - 6:45 PM", cost: "Free", highlight: "Colorful street art murals" },
    ]
  },
  {
    day: 3,
    title: "South Delhi - Relaxation & Culture",
    theme: "Calm, upmarket, peaceful",
    attractions: [
      { name: "Lotus Temple", time: "9:00 AM - 10:30 AM", cost: "Free", highlight: "White marble lotus structure, turquoise pools" },
      { name: "Qutub Minar", time: "11:00 AM - 12:30 PM", cost: "₹600", highlight: "73-meter minaret, UNESCO World Heritage Site" },
      { name: "South Delhi Cafes", time: "1:00 PM - 3:00 PM", cost: "₹300-500", highlight: "Lunch at Carnatic Cafe, local boutiques" },
      { name: "Shopping & Exploration", time: "3:00 PM - 5:00 PM", cost: "Variable", highlight: "Hauz Khas, Shahpur Jat neighborhoods" },
      { name: "PVR Directors Cut Cinema", time: "6:00 PM - 9:00 PM", cost: "₹500-800", highlight: "Luxury cinema, Bollywood movie" },
    ]
  }
];

const budgetBreakdown = [
  { name: "Accommodation", value: 40 },
  { name: "Food", value: 25 },
  { name: "Transport", value: 15 },
  { name: "Attractions", value: 20 },
];

const COLORS = ["#C85A17", "#FF9933", "#1B3A6B", "#F5A623"];

export default function Home() {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [selectedHotelCategory, setSelectedHotelCategory] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-delhi.jpg"
            alt="Delhi monuments at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 font-sans">
            Delhi 3-Day Explorer
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 font-serif">
            Discover the magic of India's capital: from ancient monuments to vibrant markets
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6 font-sans font-semibold">
            Start Your Journey
          </Button>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center font-sans">
            3 Days, 3 Distinct Areas
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {dayItinerary.map((day, idx) => (
              <Card key={idx} className="border-2 border-border hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold font-sans">
                      {day.day}
                    </div>
                    <CardTitle className="text-lg font-sans">{day.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm italic">{day.theme}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {day.attractions.length} attractions • {day.day === 1 ? "Old Delhi" : day.day === 2 ? "New Delhi" : "South Delhi"}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Itinerary */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center font-sans">
            Day-by-Day Itinerary
          </h2>

          <div className="space-y-4">
            {dayItinerary.map((day) => (
              <Card key={day.day} className="border border-border overflow-hidden">
                <button
                  onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                  className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                >
                  <div>
                    <h3 className="text-2xl font-bold text-foreground font-sans">Day {day.day}: {day.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{day.attractions.length} attractions</p>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 transition-transform ${expandedDay === day.day ? "rotate-180" : ""}`}
                  />
                </button>

                {expandedDay === day.day && (
                  <CardContent className="pt-0 pb-6 px-6 border-t border-border">
                    <div className="space-y-4 mt-4">
                      {day.attractions.map((attraction, idx) => (
                        <div key={idx} className="flex gap-4 pb-4 border-b border-border last:border-0">
                          <div className="flex-shrink-0">
                            <Clock className="w-5 h-5 text-primary mt-1" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-semibold text-foreground font-sans">{attraction.name}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{attraction.time}</p>
                            <p className="text-sm text-foreground mt-2">{attraction.highlight}</p>
                            <div className="flex items-center gap-2 mt-2 text-sm">
                              <DollarSign className="w-4 h-4 text-primary" />
                              <span className="text-muted-foreground">{attraction.cost}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Budget Analysis */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center font-sans">
            Budget Breakdown
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans">Budget by Category (₹ per day)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={budgetData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="low" fill="#C85A17" name="Budget" />
                    <Bar dataKey="mid" fill="#FF9933" name="Mid-Range" />
                    <Bar dataKey="luxury" fill="#1B3A6B" name="Luxury" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans">Budget Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={budgetBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {budgetBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2 border-border">
            <CardHeader>
              <CardTitle className="font-sans">3-Day Total Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                  <h4 className="text-lg font-semibold text-foreground font-sans mb-2">Budget</h4>
                  <p className="text-3xl font-bold text-primary font-sans">₹10,000-16,000</p>
                  <p className="text-sm text-muted-foreground mt-2">Hostels, street food, public transport</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-accent/20">
                  <h4 className="text-lg font-semibold text-foreground font-sans mb-2">Mid-Range</h4>
                  <p className="text-3xl font-bold text-accent font-sans">₹20,000-32,000</p>
                  <p className="text-sm text-muted-foreground mt-2">3-4 star hotels, good restaurants</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-lg border border-secondary/20">
                  <h4 className="text-lg font-semibold text-foreground font-sans mb-2">Luxury</h4>
                  <p className="text-3xl font-bold text-secondary-foreground font-sans">₹51,000+</p>
                  <p className="text-sm text-muted-foreground mt-2">5-star hotels, fine dining</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Hotel Options */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center font-sans">
            Where to Stay
          </h2>

          <Tabs defaultValue="0" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              {hotelCategories.map((category, idx) => (
                <TabsTrigger key={idx} value={idx.toString()} className="font-sans">
                  {category.name.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {hotelCategories.map((category, idx) => (
              <TabsContent key={idx} value={idx.toString()}>
                <Card className="border-2 border-border mb-6">
                  <CardHeader>
                    <CardTitle className="font-sans">{category.name}</CardTitle>
                    <CardDescription className="text-lg">{category.price}</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  {category.hotels.map((hotel, hIdx) => (
                    <Card key={hIdx} className="border border-border hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg font-sans">{hotel.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {hotel.location}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-foreground">{hotel.features}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Transportation */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center font-sans">
            Getting Around Delhi
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  From Airport
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-semibold font-sans">Metro</span>
                  <span className="text-primary font-bold">₹60-100</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-semibold font-sans">Uber/Ola</span>
                  <span className="text-primary font-bold">₹400-800</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-semibold font-sans">Taxi</span>
                  <span className="text-primary font-bold">₹800-1,200</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Within City
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-semibold font-sans">Uber/Ola</span>
                  <span className="text-primary font-bold">₹50-300</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-semibold font-sans">Auto-Rickshaw</span>
                  <span className="text-primary font-bold">₹30-200</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-semibold font-sans">Metro</span>
                  <span className="text-primary font-bold">₹10-40</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Essential Tips */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center font-sans">
            Essential Travel Tips
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Safety
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>• Stay in South Delhi for safer, cleaner experience</p>
                <p>• Avoid traveling alone late at night</p>
                <p>• Use registered taxis or Uber/Ola</p>
                <p>• Women should use women-only metro carriages</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-primary" />
                  Food & Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>• Drink bottled water only</p>
                <p>• Try street food on guided tours</p>
                <p>• Carry Pudin Hara tablets for digestion</p>
                <p>• Use sunscreen and wear a hat</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Best Time to Visit
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>• <strong>October-March:</strong> Pleasant weather (15-25°C)</p>
                <p>• <strong>April-June:</strong> Very hot (35-45°C)</p>
                <p>• <strong>July-September:</strong> Monsoon season, humid</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="font-sans flex items-center gap-2">
                  <Hotel className="w-5 h-5 text-primary" />
                  Cultural Etiquette
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>• Dress modestly at religious sites</p>
                <p>• Remove shoes in temples/mosques</p>
                <p>• Ask permission before photographing people</p>
                <p>• Respect local customs and traditions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 font-sans">Ready to Explore Delhi?</h2>
          <p className="text-lg mb-8 font-serif opacity-90">
            Start planning your 3-day adventure in India's vibrant capital. Book your accommodation, arrange transportation, and immerse yourself in the culture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="font-sans font-semibold">
              Book Hotels
            </Button>
            <Button size="lg" variant="outline" className="font-sans font-semibold">
              Plan Transportation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2026 Delhi 3-Day Explorer. Plan your perfect trip to India's capital.</p>
          <p className="mt-2">Last updated: January 2026</p>
        </div>
      </footer>
    </div>
  );
}
