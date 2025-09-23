import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Award, MapPin, Clock, Heart, Target } from "lucide-react";
import { getBackgroundImageForPage } from "@shared/backgroundImages";
import SEOHead from "@/components/SEOHead";
import { createSEOMetadata } from "@/lib/seo";


export default function AboutPage() {
  // SEO metadata
  const seoData = createSEOMetadata({
    h1Text: "About Burlington County Golf Carts",
    pagePath: "/about",
    customBenefit: "Burlington County's trusted golf cart dealer with years of experience.",
    heroImage: getBackgroundImageForPage("/about")
  });
  
  const teamMembers = [
    {
      name: "Mike Johnson",
      role: "General Manager",
      experience: "15+ years",
      description: "Leading our team with passion for customer service and golf cart expertise"
    },
    {
      name: "Sarah Davis",
      role: "Service Manager",
      experience: "12+ years",
      description: "Certified technician ensuring quality service and customer satisfaction"
    },
    {
      name: "Tom Wilson",
      role: "Sales Director",
      experience: "10+ years",
      description: "Helping customers find the perfect golf cart for their needs"
    }
  ];

  const milestones = [
    { year: "2010", event: "Burlington County Golf Carts founded in Mount Holly, Burlington County" },
    { year: "2012", event: "Became authorized EVOLUTION dealer serving Burlington County" },
    { year: "2015", event: "Expanded to serve all 40 municipalities in Burlington County" },
    { year: "2018", event: "Added DENAGO electric vehicles to our eco-friendly portfolio" },
    { year: "2020", event: "Launched comprehensive service program across Burlington County" },
    { year: "2023", event: "Reached 1,000+ satisfied customers throughout Burlington County" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Head */}
      <SEOHead 
        title={seoData.title}
        description={seoData.description}
        ogImage={seoData.ogImage}
        ogImageWidth={seoData.ogImageWidth}
        ogImageHeight={seoData.ogImageHeight}
        canonicalUrl={seoData.canonicalUrl}
      />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-gray-600 to-gray-700 text-white bg-cover bg-center bg-no-repeat" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url('${getBackgroundImageForPage('/about')}')`}}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">About Burlington County Golf Carts</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Burlington County's premier golf cart dealership, dedicated to providing 
            exceptional service and quality vehicles since 2010.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2010 in Mount Holly, Burlington County Golf Carts began with a simple mission: 
                to provide high-quality golf carts and exceptional service to customers throughout Burlington County and beyond.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What started as a small local dealership has grown into Burlington County's premier golf cart destination, 
                serving all 40 municipalities across the county with a comprehensive selection of new and pre-owned vehicles, 
                professional service, and flexible rental options.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Today, we're proud to be authorized dealers for leading brands like EVOLUTION and DENAGO, 
                offering Burlington County residents the latest in electric golf cart technology and sustainable transportation solutions.
              </p>
              <Button className="bg-red-primary hover:bg-red-700 text-white w-full sm:w-auto">
                Learn More About Our Services
              </Button>
            </div>
            <div className="relative">
              <div className="bg-red-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">1,000+</div>
                    <div className="text-gray-700">Happy Customers</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
                    <div className="text-gray-700">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">40</div>
                    <div className="text-gray-700">Burlington County Towns</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">37+</div>
                    <div className="text-gray-700">Models Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customer First</h3>
              <p className="text-gray-600">
                Every decision we make starts with our customers' needs and satisfaction in mind.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards in our products, services, and customer experience.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Integrity</h3>
              <p className="text-gray-600">
                Honest, transparent business practices build lasting relationships with our customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              Experienced professionals dedicated to your satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-gray-400" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <div className="text-blue-600 font-semibold">{member.role}</div>
                  <div className="text-sm text-gray-500">{member.experience}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Journey</h2>
            <p className="text-xl text-gray-600">
              Key milestones in our company's growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                <p className="text-gray-700">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas with Map */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">About Burlington County Golf Carts</h2>
              <p className="text-lg text-gray-600 mb-6">
                From our headquarters in Mount Holly, Burlington County, we proudly serve customers throughout 
                all 40 municipalities in Burlington County and beyond. Our commitment to quality service extends 
                across the entire region, from Bass River Township to Wrightstown Borough.
              </p>
              <div className="flex items-center gap-4 mb-6">
                <MapPin className="w-6 h-6 text-blue-600" />
                <span className="text-gray-700">Statewide delivery available</span>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <Clock className="w-6 h-6 text-blue-600" />
                <span className="text-gray-700">Monday-Friday: 9AM-5PM, Saturday: 9AM-5PM</span>
              </div>
              <Button className="bg-red-primary hover:bg-red-700 text-white">
                Contact Us Today
              </Button>
            </div>
            
            {/* Google Maps Embed */}
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196115.73214689275!2d-74.7890!3d39.9500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6cc287049b687%3A0x8c25d4d20966015a!2sBurlington%20County%2C%20NJ!5e0!3m2!1sen!2sus!4v1753141001225!5m2!1sen!2sus" 
                width="100%" 
                height="450" 
                style={{border:0}}
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Burlington County, NJ Map"
              />
            </div>
          </div>
          
          {/* Towns List Below Map */}
          <div className="mt-12 bg-blue-50 p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-center">Burlington County Towns We Serve</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-sm text-gray-700">
              {[
                "Bass River Township", "Beverly City", "Bordentown City", "Bordentown Township", 
                "Burlington City", "Burlington Township", "Chesterfield Township", "Cinnaminson Township",
                "Delanco Township", "Delran Township", "Eastampton Township", "Edgewater Park Township",
                "Evesham Township", "Fieldsboro Borough", "Florence Township", "Hainesport Township",
                "Lumberton Township", "Mansfield Township", "Maple Shade Township", "Medford Township",
                "Medford Lakes Borough", "Moorestown Township", "Mount Holly Township", "Mount Laurel Township",
                "New Hanover Township", "North Hanover Township", "Palmyra Borough", "Pemberton Borough",
                "Pemberton Township", "Riverside Township", "Riverton Borough", "Shamong Township",
                "Southampton Township", "Springfield Township", "Tabernacle Township", "Washington Township",
                "Westampton Township", "Willingboro Township", "Woodland Township", "Wrightstown Borough"
              ].map((town, index) => (
                <div key={index} className="py-1">
                  {town}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Join Our Family?
          </h2>
          <p className="text-xl mb-8">
            Experience the Burlington County Golf Carts difference for yourself
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-primary hover:bg-red-700 text-white">
              Visit Our Showroom
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
              Call 1-844-844-6638
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}