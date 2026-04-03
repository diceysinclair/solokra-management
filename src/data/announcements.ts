export interface Announcement {
  id: string;
  date: string;
  title: string;
  summary: string;
  category: "Transfer" | "Partnership" | "Award" | "Event" | "News";
}

export const announcements: Announcement[] = [
  {
    id: "1",
    date: "2026-04-01",
    title: "Marcus Johnson Signs Five-Year Extension",
    summary: "Solokra client Marcus Johnson has committed his long-term future with a five-year contract extension at his current club, one of the biggest deals in Premier League history.",
    category: "Transfer",
  },
  {
    id: "2",
    date: "2026-03-22",
    title: "Solokra Partners with Global Sportswear Brand",
    summary: "We are proud to announce a strategic partnership with a leading sportswear brand to provide exclusive endorsement opportunities for our roster of athletes.",
    category: "Partnership",
  },
  {
    id: "3",
    date: "2026-03-15",
    title: "Alejandro Silva Named Midfielder of the Year",
    summary: "Congratulations to Alejandro Silva for being awarded Midfielder of the Year at the annual football awards ceremony in Paris.",
    category: "Award",
  },
  {
    id: "4",
    date: "2026-03-05",
    title: "Nikolas Petrov Completes Move to Serie A",
    summary: "Solokra is delighted to confirm that Nikolas Petrov has completed a high-profile transfer to one of Italy's top clubs ahead of the new season.",
    category: "Transfer",
  },
  {
    id: "5",
    date: "2026-02-20",
    title: "Solokra Annual Gala — Save the Date",
    summary: "Join us for the Solokra Annual Gala on May 15, 2026, in London. An evening celebrating excellence in football with our clients, partners, and industry leaders.",
    category: "Event",
  },
];
