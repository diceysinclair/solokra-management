import { Target, Eye, Shield, Award, Users, Globe } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import managerImg from "@/assets/manager.jpg";

const values = [
  { icon: Shield, title: "Integrity", desc: "Transparent and ethical representation at every level." },
  { icon: Target, title: "Excellence", desc: "Relentless pursuit of the highest standards in sports management." },
  { icon: Users, title: "Partnership", desc: "Building lasting relationships with players, clubs, and brands." },
  { icon: Globe, title: "Global Reach", desc: "A worldwide network spanning 40+ countries." },
];

const milestones = [
  { year: "2015", event: "Founded in London with a vision to revolutionize sports management." },
  { year: "2017", event: "Expanded operations across Europe and South America." },
  { year: "2019", event: "Facilitated €200M+ in combined transfer deals." },
  { year: "2021", event: "Opened offices in Dubai and São Paulo." },
  { year: "2023", event: "Named Agency of the Year by Sports Business Journal." },
  { year: "2025", event: "Representing 50+ elite athletes across 12 leagues." },
];

const About = () => (
  <div className="pt-16">
    {/* Hero */}
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <AnimatedSection>
          <p className="text-primary font-heading uppercase tracking-widest text-sm mb-4">About Us</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold uppercase leading-tight">
            The <span className="text-gold-gradient">Future</span> of Sports Management
          </h1>
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto leading-relaxed">
            Solokra Management Firm was founded with a singular mission: to provide elite athletes with the strategic guidance, personal attention, and global connections they need to thrive on and off the pitch.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Manager / Founder */}
    <section className="py-20 px-4 bg-card">
      <div className="container mx-auto max-w-5xl">
        <AnimatedSection>
          <div className="grid md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-2">
              <div className="relative rounded-lg overflow-hidden border border-border">
                <img
                  src={managerImg}
                  alt="Solomon Okra — Founder & CEO"
                  loading="lazy"
                  width={768}
                  height={960}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            </div>
            <div className="md:col-span-3">
              <p className="text-primary font-heading uppercase tracking-widest text-sm mb-2">Founder &amp; CEO</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-foreground mb-4">
                Solomon <span className="text-gold-gradient">Okra</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Solomon Okra is a UEFA-licensed football agent and the visionary behind Solokra Management Firm. With over 15 years of experience in the sports industry, Solomon has brokered more than €500 million in transfer deals across Europe's top five leagues. His journey began as a youth coach in Lagos, Nigeria, where he witnessed first-hand the untapped potential of African talent — a realisation that inspired him to build bridges between emerging players and the world's biggest clubs.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                After earning a Master's degree in Sports Management from Loughborough University, Solomon worked at two leading agencies before founding Solokra in 2015. Under his leadership, the firm has grown from a two-person operation to a global agency with offices in London, Dubai, and São Paulo, representing over 50 elite athletes in 12 leagues worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Solomon is known for his hands-on approach, often personally overseeing every transfer negotiation and career plan. Beyond business, he is a passionate advocate for athlete welfare, mental health in sport, and grassroots football development across Africa and the Caribbean.
              </p>
              <div className="mt-6 flex flex-wrap gap-6 text-sm">
                <div>
                  <p className="text-primary font-heading font-semibold uppercase text-xs tracking-wider">Position</p>
                  <p className="text-foreground">Founder &amp; CEO</p>
                </div>
                <div>
                  <p className="text-primary font-heading font-semibold uppercase text-xs tracking-wider">Based In</p>
                  <p className="text-foreground">London, UK</p>
                </div>
                <div>
                  <p className="text-primary font-heading font-semibold uppercase text-xs tracking-wider">Experience</p>
                  <p className="text-foreground">15+ Years</p>
                </div>
                <div>
                  <p className="text-primary font-heading font-semibold uppercase text-xs tracking-wider">Deals Brokered</p>
                  <p className="text-foreground">€500M+</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 max-w-5xl">
        <AnimatedSection>
          <div className="flex items-start gap-4">
            <Target className="text-primary mt-1 shrink-0" size={28} />
            <div>
              <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower athletes with world-class representation, strategic career planning, and commercial opportunities that maximize their potential and secure their legacy.
              </p>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div className="flex items-start gap-4">
            <Eye className="text-primary mt-1 shrink-0" size={28} />
            <div>
              <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and innovative sports management agency in the world, setting new standards for athlete representation and career development.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Values */}
    <section className="py-24 px-4 bg-card">
      <div className="container mx-auto">
        <SectionHeading title="Our Values" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="text-center p-6 rounded-lg border border-border bg-background">
                <v.icon className="text-primary mx-auto mb-4" size={32} />
                <h4 className="font-heading text-lg font-semibold mb-2 text-foreground">{v.title}</h4>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Milestones */}
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-3xl">
        <SectionHeading title="Milestones" subtitle="Key moments in our journey." />
        <div className="space-y-8">
          {milestones.map((m, i) => (
            <AnimatedSection key={m.year} delay={i * 0.08}>
              <div className="flex gap-6 items-start">
                <div className="font-heading text-2xl font-bold text-primary shrink-0 w-16">{m.year}</div>
                <div className="border-l border-border pl-6">
                  <p className="text-foreground">{m.event}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-24 px-4 bg-card">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
          {[
            { val: "50+", label: "Elite Athletes" },
            { val: "€500M+", label: "Transfer Value" },
            { val: "40+", label: "Countries" },
            { val: "10+", label: "Years Experience" },
          ].map((s, i) => (
            <AnimatedSection key={s.label} delay={i * 0.1}>
              <div className="font-heading text-3xl md:text-4xl font-bold text-gold-gradient">{s.val}</div>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
