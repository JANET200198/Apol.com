import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Building, Wrench, PaintBucket, Zap, TreePine } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Construction",
      description: "Custom homes, renovations, and residential development projects tailored to your lifestyle and budget.",
    },
    {
      icon: Building,
      title: "Commercial Construction",
      description: "Office buildings, retail spaces, and commercial facilities built to the highest industry standards.",
    },
    {
      icon: Wrench,
      title: "General Contracting",
      description: "Comprehensive project management from planning and permits to final inspection and handover.",
    },
    {
      icon: PaintBucket,
      title: "Interior Finishing",
      description: "Complete interior solutions including flooring, painting, cabinetry, and custom millwork.",
    },
    {
      icon: Zap,
      title: "Electrical & Plumbing",
      description: "Professional electrical and plumbing services with licensed technicians and quality materials.",
    },
    {
      icon: TreePine,
      title: "Landscaping",
      description: "Beautiful outdoor spaces with professional landscaping and hardscaping services.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We offer comprehensive construction services to meet all your building needs with expertise and reliability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-accent">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-chocolate-medium to-chocolate-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;