import { Users, FileText, Search, Trophy, Star, Handshake } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Users, title: "Player Representation", desc: "We act as dedicated advocates for our players, ensuring their interests are protected at every stage. From transfer negotiations to day-to-day management, we provide comprehensive support." },
  { icon: FileText, title: "Contract Negotiation", desc: "Our experienced legal and negotiation team secures the most favorable terms for our clients. We analyze market trends and leverage our network to achieve optimal outcomes." },
  { icon: Search, title: "Talent Scouting", desc: "Our global scouting network spans five continents, identifying emerging talent before they hit the mainstream. We combine data analytics with traditional scouting expertise." },
  { icon: Trophy, title: "Career Management", desc: "We develop personalized career roadmaps that align with each player's ambitions. From youth development to post-retirement planning, we guide every step of the journey." },
  { icon: Star, title: "Branding & Sponsorship", desc: "We build powerful personal brands that extend beyond the pitch. Our commercial team connects players with premium sponsors and media opportunities." },
  { icon: Handshake, title: "Transfer Advisory", desc: "Strategic guidance through the complex world of football transfers. We ensure seamless transitions that benefit players, selling clubs, and buying clubs alike." },
];

const Services = () => (
  <div className="pt-16">
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <AnimatedSection>
          <p className="text-primary font-heading uppercase tracking-widest text-sm mb-4">What We Do</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold uppercase leading-tight">
            World-Class <span className="text-gold-gradient">Services</span>
          </h1>
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
            Comprehensive management solutions tailored for elite athletes and their unique career needs.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="pb-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.08}>
              <div className="p-8 rounded-lg border border-border bg-card hover:border-primary/40 transition-colors group h-full">
                <s.icon className="text-primary mb-5" size={36} />
                <h3 className="font-heading text-xl font-bold mb-3 text-foreground">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;
