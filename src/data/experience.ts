/**
 * Work experience data for the "Career Overview" section.
 *
 * Placeholder content adapted from adrianhajdin/3d-portfolio
 * (src/constants/index.js -> expCards): https://github.com/adrianhajdin/3d-portfolio
 *
 * TODO: Replace with your own experience, logos and images
 * (put assets in /public/assets/experience/).
 */

export type Experience = {
  /** Job title / role */
  title: string;
  /** Company or organisation name */
  company: string;
  /** Period, e.g. "January 2023 - Present" */
  date: string;
  /** Short testimonial / summary shown inside the glow card */
  review: string;
  /** Large company image shown inside the glow card */
  imgPath: string;
  /** Small round logo shown on the timeline */
  logoPath: string;
  /** Bullet list of responsibilities / achievements */
  responsibilities: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    title: "Frontend Developer",
    company: "Hostinger",
    date: "January 2023 - Present",
    review:
      "Brought creativity and technical expertise to the team, significantly improving our frontend performance. The work has been invaluable in delivering faster experiences.",
    imgPath: "/assets/experience/exp1.png",
    logoPath: "/assets/experience/logo1.png",
    responsibilities: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Docker",
    date: "June 2020 - December 2023",
    review:
      "Contributions to Docker's web applications have been outstanding. Approaches challenges with a problem-solving mindset.",
    imgPath: "/assets/experience/exp3.png",
    logoPath: "/assets/experience/logo3.png",
    responsibilities: [
      "Led the development of Docker's web applications, focusing on scalability.",
      "Worked with backend engineers to integrate APIs seamlessly with the frontend.",
      "Contributed to open-source projects that were used with the Docker ecosystem.",
    ],
  },
  {
    title: "React Native Developer",
    company: "Appwrite",
    date: "March 2019 - May 2020",
    review:
      "Work on Appwrite's mobile app brought a high level of quality and efficiency. Delivered solutions that enhanced our mobile experience & met our product goals.",
    imgPath: "/assets/experience/exp2.png",
    logoPath: "/assets/experience/logo2.png",
    responsibilities: [
      "Built cross-platform mobile apps using React Native, integrating with Appwrite's backend services.",
      "Improved app performance and user experience through code optimization and testing.",
      "Coordinated with the product team to implement features based on feedback.",
    ],
  },
];
