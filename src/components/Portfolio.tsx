import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Modern Residential Complex",
      location: "Lagos, Nigeria",
      year: "2023",
      category: "Residential",
      description: "50-unit luxury apartment complex with modern amenities and sustainable design.",
    },
    {
      title: "Corporate Office Building",
      location: "Abuja, Nigeria",
      year: "2023",
      category: "Commercial",
      description: "5-story office building with state-of-the-art facilities and energy-efficient systems.",
    },
    {
      title: "Shopping Mall Complex",
      location: "Port Harcourt, Nigeria",
      year: "2022",
      category: "Commercial",
      description: "Multi-level shopping center with retail spaces and entertainment facilities.",
    },
    {
      title: "Luxury Family Home",
      location: "Ikeja, Lagos",
      year: "2022",
      category: "Residential",
      description: "Custom-built 4-bedroom family home with modern architecture and smart home features.",
    },
    {
      title: "School Building Project",
      location: "Kano, Nigeria",
      year: "2021",
      category: "Educational",
      description: "Modern educational facility with 20 classrooms, library, and recreational areas.",
    },
    {
      title: "Hotel and Resort",
      location: "Calabar, Nigeria",
      year: "2021",
      category: "Hospitality",
      description: "Boutique hotel with 50 rooms, conference facilities, and recreational amenities.",
    },
  ];

  return (
    <section id="works" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore some of our completed projects that showcase our commitment to quality and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Placeholder for project image */}
              <div className="aspect-video bg-gradient-to-br from-chocolate-light to-chocolate-medium relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ExternalLink className="w-8 h-8" />
                    </div>
                    <p className="font-semibold">Project Image</p>
                    <p className="text-sm opacity-80">Will be placed here</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-accent/20 text-accent font-medium text-sm rounded-full">
                    {project.category}
                  </span>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {project.year}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{project.location}</span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;