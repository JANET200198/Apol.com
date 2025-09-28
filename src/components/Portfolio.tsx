import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, Calendar, MapPin, X } from "lucide-react";
import { useState } from "react";

const Portfolio = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const allProjects = [
    {
      title: "Modern Residential Complex",
      location: "Lagos, Nigeria",
      year: "2025",
      category: "Residential",
      image: new URL("../assets/const1.JPG", import.meta.url).href,
    },
    {
      title: "Luxury Family Home",
      location: "Abuja, Nigeria",
      year: "2024",
      category: "Residential",
      image: new URL("../assets/const2.JPG", import.meta.url).href,
    },
    {
      title: "Contemporary Villa",
      location: "Delta State, Nigeria",
      year: "2024",
      category: "Residential",
      image: new URL("../assets/const3.JPG", import.meta.url).href,
    },
    {
      title: "Executive Residence",
      location: "Akure, Ondo State",
      year: "2023",
      category: "Residential",
      image: new URL("../assets/const4.JPG", import.meta.url).href,
    },
    {
      title: "Modern Townhouse",
      location: "Ilesha, Osun State",
      year: "2023",
      category: "Residential",
      image: new URL("../assets/const5.JPG", import.meta.url).href,
    },
    {
      title: "Premium Apartment",
      location: "Victoria Island, Lagos",
      year: "2022",
      category: "Residential",
      image: new URL("../assets/const6.JPG", import.meta.url).href,
    },
    {
      title: "Eco-Friendly Home",
      location: "Port Harcourt, Rivers",
      year: "2022",
      category: "Residential",
      image: new URL("../assets/const7.JPG", import.meta.url).href,
    },
    {
      title: "Smart Home Villa",
      location: "Kano, Nigeria",
      year: "2021",
      category: "Residential",
      image: new URL("../assets/const7 (1).JPG", import.meta.url).href,
    },
    {
      title: "Luxury Penthouse",
      location: "Ibadan, Oyo State",
      year: "2021",
      category: "Residential",
      image: new URL("../assets/const7 (2).JPG", import.meta.url).href,
    },
    {
      title: "Family Bungalow",
      location: "Enugu, Nigeria",
      year: "2020",
      category: "Residential",
      image: new URL("../assets/const7 (3).JPG", import.meta.url).href,
    },
    {
      title: "Modern Duplex",
      location: "Jos, Plateau State",
      year: "2020",
      category: "Residential",
      image: new URL("../assets/const7 (4).JPG", import.meta.url).href,
    },
    {
      title: "Executive Mansion",
      location: "Kaduna, Nigeria",
      year: "2019",
      category: "Residential",
      image: new URL("../assets/const8.JPG", import.meta.url).href,
    },
  ];

  const featuredProjects = [
    {
      title: "Modern Residential Complex",
      location: "Lagos, Nigeria",
      year: "2025",
      category: "Residential",
      image: new URL("../assets/project2.JPG", import.meta.url).href,
    },
    {
      title: "Luxury Family Home",
      location: "Abuja, Nigeria",
      year: "2024",
      category: "Residential",
      image: new URL("../assets/project4.JPG", import.meta.url).href,
    },
    {
      title: "Contemporary Villa",
      location: "Delta State, Nigeria",
      year: "2024",
      category: "Residential",
      image: new URL("../assets/project5.JPG", import.meta.url).href,
    },
    {
      title: "Executive Residence",
      location: "Akure, Ondo State",
      year: "2023",
      category: "Residential",
      image: new URL("../assets/project11.JPG", import.meta.url).href,
    },
    {
      title: "Modern Townhouse",
      location: "Ilesha, Osun State",
      year: "2023",
      category: "Residential",
      image: new URL("../assets/project16.JPG", import.meta.url).href,
    },
    {
      title: "Premium Apartment",
      location: "Victoria Island, Lagos",
      year: "2022",
      category: "Residential",
      image: new URL("../assets/project19.JPG", import.meta.url).href,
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
          {featuredProjects.map((project, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Project image */}
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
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

                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{project.location}</span>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  onClick={() => window.open(`https://wa.me/2348163225040`, '_blank')}
                >
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                View All Projects
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-7xl max-h-[90vh] overflow-hidden p-0">
              <DialogHeader className="p-6 pb-4">
                <DialogTitle className="text-2xl font-bold text-primary text-center">
                  Our Complete Portfolio
                </DialogTitle>
              </DialogHeader>
              <div className="px-6 pb-6 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {allProjects.map((project, index) => (
                    <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-1 bg-accent/20 text-accent font-medium text-xs rounded-full">
                            {project.category}
                          </span>
                          <div className="flex items-center text-muted-foreground text-xs">
                            <Calendar className="w-3 h-3 mr-1" />
                            {project.year}
                          </div>
                        </div>
                        <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex items-center text-muted-foreground mb-3">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span className="text-xs">{project.location}</span>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                          onClick={() => window.open(`https://wa.me/2348163225040`, '_blank')}
                        >
                          Contact Us
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;