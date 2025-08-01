import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DraftingCompassIcon as Drafting, Building, Cog, Ruler } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Drafting,
      title: "CAD Drafting",
      description: "Precise technical drawings and blueprints using latest CAD software and industry standards.",
    },
    {
      icon: Building,
      title: "Structural Detailing",
      description: "Comprehensive structural drawings including plans, sections, and connection details.",
    },
    {
      icon: Cog,
      title: "Mechanical Detailing",
      description: "Detailed mechanical drawings for HVAC, plumbing, and industrial equipment systems.",
    },
    {
      icon: Ruler,
      title: "3D Modeling",
      description: "Advanced 3D modeling and visualization services for better project understanding.",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive detailing services across multiple disciplines, ensuring precision and quality in
            every project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
