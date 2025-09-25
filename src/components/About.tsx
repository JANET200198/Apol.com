import { CheckCircle, Users, Award, Calendar } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Calendar, number: "15+", label: "Years Experience" },
    { icon: Users, number: "500+", label: "Happy Clients" },
    { icon: CheckCircle, number: "750+", label: "Projects Completed" },
    { icon: Award, number: "25+", label: "Awards Won" },
  ];

  const features = [
    "Licensed and Insured Professionals",
    "Quality Materials and Workmanship",
    "On-Time Project Delivery",
    "Competitive Pricing",
    "24/7 Customer Support",
    "Eco-Friendly Construction Practices",
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              About APOL HOME BUILDERS
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              With over 15 years of experience in the construction industry, APOL HOME BUILDERS NIG LTD has established itself as a trusted name in residential and commercial construction across Nigeria.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              We specialize in delivering high-quality construction projects that exceed our clients' expectations. From concept to completion, our team of skilled professionals ensures every detail is perfect.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Placeholder for image */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-chocolate-light to-chocolate-medium rounded-2xl shadow-lg flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-12 h-12" />
                </div>
                <p className="text-lg font-semibold">Your Team Photo</p>
                <p className="text-sm opacity-80">Will be placed here</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;