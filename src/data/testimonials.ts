export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  club?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "Solokra's professionalism and dedication to their players is unmatched. They negotiated one of the smoothest transfers we've ever been part of.",
    author: "James Whitfield",
    role: "Sporting Director",
    club: "Arsenal FC",
  },
  {
    id: "t2",
    quote: "Joining Solokra was the best decision of my career. They don't just manage contracts — they build futures.",
    author: "Marcus Johnson",
    role: "Forward",
    club: "Solokra Client",
  },
  {
    id: "t3",
    quote: "We've worked with many agencies, but Solokra stands apart. Their attention to detail and genuine care for athlete welfare is remarkable.",
    author: "Elena Rossi",
    role: "Head of Recruitment",
    club: "AC Milan",
  },
  {
    id: "t4",
    quote: "From day one, Solokra treated me like family. They handled everything so I could focus on what matters — football.",
    author: "Alejandro Silva",
    role: "Midfielder",
    club: "Solokra Client",
  },
  {
    id: "t5",
    quote: "Their scouting network is phenomenal. Solokra consistently brings us players who fit our system perfectly.",
    author: "Thomas Keller",
    role: "Technical Director",
    club: "Borussia Dortmund",
  },
];
