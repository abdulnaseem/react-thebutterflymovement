import { photos } from "./photos";

/**
 * The people on the Meet Our Team page, in display order.
 *
 * Optional for each person: `qualifications`, `skills`, `motto`, `photo` (an
 * entry in photos.js) and `link`. Leave out whatever is not available.
 */
export const team = [
  {
    id: "leadership",
    title: "Leadership",
    members: [
      {
        name: "Abdul Hannan",
        role: "Founder and Head Coach",
        bio: "Founder of The Butterfly Movement, leading the organisation’s vision through boxing, grappling, mentoring and youth development. Abdul is committed to helping young people build confidence, discipline, resilience and positive life skills through structured community programmes.",
        skills: "Youth mentor, community leader",
        photo: photos.abdulHannan,
        link: { to: "/founder", label: "Read the founder’s story" },
      },
      {
        name: "Abdul Khan",
        role: "Director of Technology and Operations",
        bio: "Leads technology, digital strategy and operational systems across The Butterfly Movement. A qualified Computing Teacher and former Software Engineer, Abdul oversees the organisation’s digital infrastructure, programme operations and technology strategy.",
        skills: "Computing teacher, former software engineer",
        qualifications: [
          "Qualified Teacher Status (QTS)",
          "Postgraduate Certificate in Education (PGCE)",
          "BSc (Hons) Computer Science (Network Computing)",
        ],
      },
    ],
  },
  {
    id: "coaching",
    title: "Coaching and mentoring team",
    members: [
      {
        name: "Fajlur Rahman Al Jamee",
        role: "Lead Coach",
        bio: "Fajlur is a Senior Youth Worker and Lead Coach with over six years’ experience supporting vulnerable young people across Tower Hamlets. Having progressed from participant and amateur boxer to Lead Coach, he uses boxing to build confidence, discipline, resilience and positive life skills within local communities.",
        skills: "Youth work, boxing, mentoring, safeguarding",
        qualifications: [
          "Level 2 & 3 Youth Work",
          "Level 3 Personal Training",
          "Level 2 Conflict Management",
          "Level 2 Safeguarding Young People and Protecting Children",
        ],
      },
      {
        name: "Muhammed Hoque",
        role: "Assistant Coach",
        bio: "Muhammed is a qualified Level 1 Boxing Coach, PE Teacher and Youth Worker who has supported The Butterfly Movement since the very beginning. Drawing on his experience as a former amateur boxer and educator, he helps young people develop confidence, resilience and discipline through structured boxing sessions, believing that the lessons learned in sport can be carried into everyday life.",
        skills: "Boxing coach, PE teacher, youth worker, mentoring",
        motto: "Knowledge is Power",
        qualifications: [
          "Qualified Teacher Status (QTS)",
          "Postgraduate Certificate in Education (PGCE)",
          "BA (Hons) Physical Education",
          "Level 1 Boxing Coach",
        ],
      },
      {
        name: "Emon",
        role: "Assistant Coach",
        bio: "Emon assists in coaching sessions and community activities, helping create an inclusive environment where young people can learn, grow and develop confidence.",
        skills: "Community, inclusive support",
      },
    ],
  },
];
