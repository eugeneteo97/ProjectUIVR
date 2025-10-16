import { vrDesigns } from "@/data/vrDesigns";
import { categories } from "@/data/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-temu-orange to-temu-blue bg-clip-text text-transparent mb-6">
          VR Design Showcase
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Explore my collection of immersive virtual reality experiences across gaming, architecture, art, education, and product design.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="default" size="lg">View Portfolio</Button>
          <Button variant="outline" size="lg">Download Resume</Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Explore Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Card key={category.id} className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mx-auto mb-3`}>
                  <span className="text-white text-xl">{category.icon}</span>
                </div>
                <h3 className="font-semibold text-sm">{category.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{category.description.slice(0, 40)}...</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vrDesigns.slice(0, 3).map((design) => (
            <Card key={design.id} className="hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-50">🎮</div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                    design.category === 'gaming' ? 'bg-temu-orange' :
                    design.category === 'architecture' ? 'bg-temu-blue' :
                    design.category === 'art' ? 'bg-temu-purple' :
                    design.category === 'educational' ? 'bg-temu-green' :
                    'bg-temu-red'
                  }`}>
                    {design.category.charAt(0).toUpperCase() + design.category.slice(1)}
                  </span>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{design.title}</CardTitle>
                <CardDescription className="text-sm">{design.description.slice(0, 100)}...</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium text-temu-orange">{design.category}</span>
                  <span className="text-sm text-gray-500">{new Date(design.createdDate).getFullYear()}</span>
                </div>
                <div className="flex gap-2 mb-4">
                  {design.tools.slice(0, 3).map((tool, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-xs rounded-md">
                      {tool}
                    </span>
                  ))}
                </div>
                <Button variant="outline" className="w-full">View Project</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-gradient-to-r from-temu-orange to-temu-blue rounded-3xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Create Something Amazing?</h2>
        <p className="text-lg mb-8 opacity-90">
          Let&apos;s collaborate on your next VR project and bring your vision to life.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="secondary" size="lg">Get In Touch</Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-temu-orange">
            View All Projects
          </Button>
        </div>
      </section>
    </div>
  );
}
