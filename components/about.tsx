import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Users, Clock, Camera } from "lucide-react"

const stats = [
  { icon: Users, number: "500+", label: "Happy Clients" },
  { icon: Camera, number: "1000+", label: "Photos Captured" },
  { icon: Award, number: "15+", label: "Awards Won" },
  { icon: Clock, number: "8+", label: "Years Experience" },
]

const team = [
  {
    name: "Alex Thompson",
    role: "Lead Photographer",
    image: "/professional-photographer-with-camera-smiling.jpg",
    bio: "With over 8 years of experience, Alex specializes in wedding and portrait photography.",
  },
  {
    name: "Sarah Chen",
    role: "Creative Director",
    image: "/female-photographer-with-artistic-background.jpg",
    bio: "Sarah brings artistic vision to every shoot, specializing in fashion and editorial work.",
  },
  {
    name: "Mike Rodriguez",
    role: "Event Photographer",
    image: "/male-photographer-at-corporate-event.jpg",
    bio: "Mike captures the energy and emotion of events with his documentary-style approach.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
            About <span className="text-primary">TeamEze</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We are passionate photographers dedicated to capturing life's most precious moments with artistic excellence
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-slide-in-left">
            <h3 className="text-3xl font-bold text-foreground mb-6 font-serif">Our Story</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded in 2016, TeamEze Photography began as a passion project between friends who shared a love for
              capturing authentic moments. What started as weekend photography sessions has grown into a full-service
              photography studio serving clients across the region.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe that every moment tells a story, and our mission is to preserve those stories through
              beautiful, timeless imagery. Our approach combines technical expertise with artistic vision to create
              photographs that not only document events but evoke the emotions and memories of the moment.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Award Winning
              </Badge>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Professional
              </Badge>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Experienced
              </Badge>
            </div>
          </div>
          <div className="animate-fade-in">
            <img
              src="/photography-studio-with-professional-equipment-and.jpg"
              alt="TeamEze Photography Studio"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center font-serif">Meet Our Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card
                key={member.name}
                className="bg-card border-border hover-scale"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="text-xl font-bold text-card-foreground mb-2">{member.name}</h4>
                  <p className="text-primary font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
