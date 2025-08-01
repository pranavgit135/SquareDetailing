import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Projects() {
  const projects = [
    {
      title: "Commercial Complex",
      category: "Structural Detailing",
      image: "/placeholder.svg?height=300&width=400&text=Commercial+Building",
    },
    {
      title: "Industrial Facility",
      category: "Mechanical Systems",
      image: "/placeholder.svg?height=300&width=400&text=Industrial+Plant",
    },
    {
      title: "Residential Tower",
      category: "Architectural Plans",
      image: "/placeholder.svg?height=300&width=400&text=Residential+Tower",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore some of our recent successful projects that showcase our expertise and commitment to excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-blue-600 font-medium mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg">View All Projects</Button>
        </div>
      </div>
    </section>
  )
}
