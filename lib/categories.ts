export type CategoryIcon =
  | "gauge"
  | "check"
  | "calendar"
  | "people"
  | "settings"
  | "code"
  | "chart"
  | "brain"
  | "briefcase";

export type LearningCategory = {
  slug: string;
  title: string;
  items: string[];
  icon: CategoryIcon;
};

export const defaultCategories: LearningCategory[] = [
  {
    slug: "general-aptitude",
    title: "General Aptitude",
    items: [
      "Arithmetic Aptitude",
      "Data Interpretation",
      "Online Aptitude Test",
      "Data Interpretation Test",
    ],
    icon: "gauge",
  },
  {
    slug: "verbal-reasoning",
    title: "Verbal and Reasoning",
    items: [
      "Verbal Ability",
      "Logical Reasoning",
      "Verbal Reasoning",
      "Non Verbal Reasoning",
    ],
    icon: "check",
  },
  {
    slug: "current-affairs",
    title: "Current Affairs & GK",
    items: [
      "Current Affairs",
      "Basic General Knowledge",
      "General Science",
      "Read more...",
    ],
    icon: "calendar",
  },
  {
    slug: "interview",
    title: "Interview",
    items: ["Placement Papers", "Group Discussion", "HR Interview", "Read more..."],
    icon: "people",
  },
  {
    slug: "engineering",
    title: "Engineering",
    items: [
      "Mechanical Engineering",
      "Civil Engineering",
      "ECE,  EEE,  CSE",
      "Chemical Engineering",
    ],
    icon: "settings",
  },
  {
    slug: "programming",
    title: "Programming",
    items: [
      "C Programming",
      "C++ Programming",
      "C# Programming",
      "Java Programming",
    ],
    icon: "code",
  },
  {
    slug: "data-science",
    title: "Data Science",
    items: ["Data Science Basics", "Statistics", "Machine Learning", "Python for Data"],
    icon: "chart",
  },
  {
    slug: "puzzles",
    title: "Puzzles & Brain Teasers",
    items: ["Number Puzzles", "Logical Puzzles", "Riddles", "Brain Teasers"],
    icon: "brain",
  },
  {
    slug: "business",
    title: "Business & Management",
    items: ["Marketing", "Finance", "Human Resources", "Management Skills"],
    icon: "briefcase",
  },
];