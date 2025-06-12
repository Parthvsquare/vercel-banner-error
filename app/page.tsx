import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Phone, Star, Utensils, Wine, Coffee } from "lucide-react";
import Image from "next/image";

export default function RestaurantLanding() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Utensils className="h-8 w-8 text-amber-600" />
            <span className="text-2xl font-bold text-gray-900">Bella Vista</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-amber-600 transition-colors">
              About
            </a>
            <a href="#menu" className="text-gray-700 hover:text-amber-600 transition-colors">
              Menu
            </a>
            <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors">
              Contact
            </a>
          </div>
          <Button className="bg-amber-600 hover:bg-amber-700">Reserve Table</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://assets-prod-gillz.s3.eu-central-1.amazonaws.com/33b87161-9bcc-43f5-8549-8728c87ae651/1744201050873_kMor8Ee.jpg"
            alt="Restaurant interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Bella Vista</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">Experience authentic Italian cuisine in an elegant atmosphere</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-lg px-8 py-3">
              View Menu
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900 text-lg px-8 py-3">
              Make Reservation
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6">
                For over 25 years, Bella Vista has been serving authentic Italian cuisine crafted with passion and tradition. Our chefs use only the finest imported ingredients to create dishes that
                transport you straight to the heart of Italy.
              </p>
              <p className="text-lg text-gray-700 mb-8">From our handmade pasta to our wood-fired pizzas, every dish tells a story of Italian heritage and culinary excellence.</p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <span className="ml-2 text-gray-600">4.9/5 Rating</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image src="/placeholder.svg?height=400&width=500" alt="Chef preparing food" width={500} height={400} className="rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Menu Highlights</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover our signature dishes crafted with authentic Italian recipes and the finest ingredients</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=300" alt="Pasta dish" fill className="object-cover" />
                <Badge className="absolute top-4 left-4 bg-amber-600">Chef's Special</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Truffle Risotto</h3>
                <p className="text-gray-600 mb-4">Creamy Arborio rice with black truffle, parmesan, and fresh herbs</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-600">$28</span>
                  <div className="flex items-center">
                    <Utensils className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-sm text-gray-500">Main Course</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=300" alt="Pizza" fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Margherita Napoletana</h3>
                <p className="text-gray-600 mb-4">Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-600">$22</span>
                  <div className="flex items-center">
                    <Utensils className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-sm text-gray-500">Pizza</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src="/placeholder.svg?height=200&width=300" alt="Dessert" fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Tiramisu</h3>
                <p className="text-gray-600 mb-4">Classic Italian dessert with espresso-soaked ladyfingers and mascarpone</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-600">$12</span>
                  <div className="flex items-center">
                    <Coffee className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-sm text-gray-500">Dessert</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authentic Recipes</h3>
              <p className="text-gray-600">Traditional Italian recipes passed down through generations</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wine className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fine Wine Selection</h3>
              <p className="text-gray-600">Curated collection of Italian and international wines</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Daily</h3>
              <p className="text-gray-600">All ingredients sourced fresh daily for optimal quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Visit Us</h2>
            <p className="text-xl text-gray-600">We'd love to welcome you to Bella Vista</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-amber-600 mr-3" />
                  <span>123 Italian Street, Downtown, NY 10001</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-amber-600 mr-3" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-amber-600 mr-3" />
                  <div>
                    <div>Mon-Thu: 5:00 PM - 10:00 PM</div>
                    <div>Fri-Sat: 5:00 PM - 11:00 PM</div>
                    <div>Sun: 4:00 PM - 9:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6">Make a Reservation</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent" />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent" />
                  <input type="time" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent" />
                </div>
                <input type="number" placeholder="Number of Guests" min="1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent" />
                <Button className="w-full bg-amber-600 hover:bg-amber-700 py-3">Reserve Table</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Utensils className="h-8 w-8 text-amber-600" />
              <span className="text-2xl font-bold">Bella Vista</span>
            </div>
            <p className="text-gray-400 mb-4">Authentic Italian Cuisine Since 1998</p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                Contact
              </a>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-gray-400">© 2024 Bella Vista Restaurant. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
