export const categorySeeds = [
  { slug: "general-aptitude", title: "General Aptitude", icon: "gauge", description: "Core quantitative, arithmetic, and data-analysis skills." },
  { slug: "verbal-reasoning", title: "Verbal and Reasoning", icon: "check", description: "Language comprehension and analytical reasoning practice." },
  { slug: "current-affairs", title: "Current Affairs & GK", icon: "calendar", description: "General knowledge, public affairs, and everyday science." },
  { slug: "interview", title: "Interview", icon: "people", description: "Placement preparation, interviews, and group discussions." },
  { slug: "engineering", title: "Engineering", icon: "settings", description: "Fundamental practice for major engineering disciplines." },
  { slug: "programming", title: "Programming", icon: "code", description: "Programming concepts, syntax, and problem-solving practice." },
  { slug: "puzzles", title: "Puzzles & Brain Teasers", icon: "brain", description: "Logic puzzles and pattern-solving challenges." },
  { slug: "data-analytics", title: "Data Analytics", icon: "chart", description: "Statistics, data quality, SQL, and analytical thinking." },
];

export const topicSeeds = [
  { slug: "arithmetic-aptitude", title: "Arithmetic Aptitude", categorySlug: "general-aptitude", description: "Percentages, ratios, averages, and time-and-work questions." },
  { slug: "data-interpretation", title: "Data Interpretation", categorySlug: "general-aptitude", description: "Tables, charts, and quantitative data analysis." },
  { slug: "verbal-ability", title: "Verbal Ability", categorySlug: "verbal-reasoning", description: "Grammar, vocabulary, sentence structure, and comprehension." },
  { slug: "logical-reasoning", title: "Logical Reasoning", categorySlug: "verbal-reasoning", description: "Patterns, arrangements, deductions, and puzzles." },
  { slug: "current-affairs", title: "Current Affairs", categorySlug: "current-affairs", description: "Recent public, civic, economic, and international developments." },
  { slug: "general-science", title: "General Science", categorySlug: "current-affairs", description: "Foundational science concepts for competitive examinations." },
  { slug: "hr-interview", title: "HR Interview", categorySlug: "interview", description: "Behavioural questions and professional communication." },
  { slug: "placement-papers", title: "Placement Papers", categorySlug: "interview", description: "Common aptitude and interview patterns from placement rounds." },
  { slug: "mechanical-engineering", title: "Mechanical Engineering", categorySlug: "engineering", description: "Core principles of mechanics, materials, and thermodynamics." },
  { slug: "civil-engineering", title: "Civil Engineering", categorySlug: "engineering", description: "Structural, surveying, and construction fundamentals." },
  { slug: "c-programming", title: "C Programming", categorySlug: "programming", description: "Data types, control flow, pointers, and memory basics." },
  { slug: "database-concepts", title: "Database Concepts", categorySlug: "programming", description: "Relational data modeling, SQL, keys, and transactions." },
  { slug: "number-puzzles", title: "Number Puzzles", categorySlug: "puzzles", description: "Sequences, digit relationships, and numeric deduction." },
  { slug: "logical-puzzles", title: "Logical Puzzles", categorySlug: "puzzles", description: "Constraint solving and deduction-based scenarios." },
  { slug: "statistics-basics", title: "Statistics Basics", categorySlug: "data-analytics", description: "Descriptive statistics and probability fundamentals." },
  { slug: "sql-analytics", title: "SQL Analytics", categorySlug: "data-analytics", description: "Aggregations, joins, and analytical SQL practice." },
  { slug: "heat-transfer", title: "Heat Transfer", categorySlug: "engineering", description: "Conduction, convection, radiation, and thermal system problems." },
  { slug: "chemical-process", title: "Chemical Process", categorySlug: "engineering", description: "Process fundamentals, reaction conditions, and industrial chemical operations." },
];

export const questionSeeds = [
  {
    topicSlug: "arithmetic-aptitude",
    questions: [
      { prompt: "A shop offers a 20% discount, and an item originally costs ₹500. What is the sale price?", options: ["₹380", "₹400", "₹420", "₹450"], answer: "₹400", explanation: "The discount is 20% of ₹500, which is ₹100. Subtracting ₹100 leaves ₹400." },
      { prompt: "The ratio of two numbers is 3:5 and their sum is 64. What is the larger number?", options: ["24", "32", "40", "48"], answer: "40", explanation: "Eight ratio parts equal 64, so one part is 8. The larger number is 5 × 8 = 40." },
      { prompt: "Averages of five values are 18, 20, 22, 24, and 26. What is the overall average?", options: ["20", "22", "24", "26"], answer: "22", explanation: "The five values form an equally spaced sequence, so their mean is the middle value, 22." },
    ],
  },
  {
    topicSlug: "data-interpretation",
    questions: [
      { prompt: "A table shows 40, 50, 60, and 70 units sold over four months. What is the average monthly sale?", options: ["55", "60", "65", "70"], answer: "55", explanation: "The total is 220 units. Dividing by four months gives an average of 55 units." },
      { prompt: "Sales rise from 80 to 100 units. What is the percentage increase?", options: ["20%", "25%", "30%", "40%"], answer: "25%", explanation: "The increase is 20 units on a base of 80 units: (20 ÷ 80) × 100 = 25%." },
      { prompt: "Revenue shares are 20%, 30%, 25%, and 25%. If revenue is ₹400,000, what is the third share?", options: ["₹80,000", "₹100,000", "₹120,000", "₹140,000"], answer: "₹100,000", explanation: "25% of ₹400,000 is ₹100,000." },
    ],
  },
  {
    topicSlug: "verbal-ability",
    questions: [
      { prompt: "Choose the word closest in meaning to 'concise'.", options: ["Lengthy", "Brief", "Detailed", "Confusing"], answer: "Brief", explanation: "Concise means giving much information clearly in few words, so brief is the closest meaning." },
      { prompt: "Select the correct sentence.", options: ["The team are ready for the presentation.", "The team is ready for the presentation.", "The team were been ready.", "The team have ready."], answer: "The team is ready for the presentation.", explanation: "When team is treated as one collective unit, the singular verb is is." },
      { prompt: "Choose the antonym of 'scarce'.", options: ["Rare", "Limited", "Abundant", "Unsteady"], answer: "Abundant", explanation: "Scarce means insufficient or hard to find; abundant means available in large quantity." },
    ],
  },
  {
    topicSlug: "logical-reasoning",
    questions: [
      { prompt: "Find the next number: 2, 6, 12, 20, 30, ...", options: ["38", "40", "42", "44"], answer: "42", explanation: "Differences are 4, 6, 8, 10; the next difference is 12, so 30 + 12 = 42." },
      { prompt: "All roses are flowers. All flowers need sunlight. Which conclusion follows?", options: ["All sunlight is roses.", "All roses need sunlight.", "No flowers are roses.", "No roses need sunlight."], answer: "All roses need sunlight.", explanation: "Roses belong to flowers, and all flowers need sunlight, so the conclusion is valid." },
      { prompt: "A, B, C are seated in a row. B is in the middle. Which arrangement is possible?", options: ["A-C-B", "C-B-A", "B-A-C", "B-C-A"], answer: "C-B-A", explanation: "C-B-A places B in the middle, while either C or A can occupy the two outside seats." },
    ],
  },
  {
    topicSlug: "current-affairs",
    questions: [
      { prompt: "Which body is primarily responsible for preparing India's Union Budget?", options: ["Reserve Bank of India", "Ministry of Finance", "NITI Aayog", "Election Commission"], answer: "Ministry of Finance", explanation: "The Union Budget is prepared under the Ministry of Finance and presented to Parliament." },
      { prompt: "Which international observance is dedicated to environmental protection every 5 June?", options: ["Earth Day", "World Environment Day", "Wildlife Day", "Ocean Day"], answer: "World Environment Day", explanation: "World Environment Day is observed annually on 5 June." },
      { prompt: "A central bank mainly manages which of the following?", options: ["Railway fares", "National monetary policy", "Municipal waste", "University exams"], answer: "National monetary policy", explanation: "Central banks manage monetary policy, currency stability, and the banking system." },
    ],
  },
  {
    topicSlug: "general-science",
    questions: [
      { prompt: "What is the basic unit of an element?", options: ["Molecule", "Atom", "Cell", "Compound"], answer: "Atom", explanation: "An atom is the smallest unit of an element that retains its chemical properties." },
      { prompt: "Which energy conversion occurs in a solar photovoltaic panel?", options: ["Light to electricity", "Heat to sound", "Motion to light", "Chemical to motion"], answer: "Light to electricity", explanation: "Photovoltaic cells convert sunlight directly into electrical energy." },
      { prompt: "Plants absorb which gas during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide", explanation: "Plants use carbon dioxide, water, and light energy to produce glucose and oxygen." },
    ],
  },
  {
    topicSlug: "hr-interview",
    questions: [
      { prompt: "What is the strongest structure for an answer about a past challenge?", options: ["Give a long personal history", "Use situation, action, and result", "Avoid specific outcomes", "Describe a colleague's failure"], answer: "Use situation, action, and result", explanation: "The STAR structure gives enough context, explains your action, and shows measurable results." },
      { prompt: "Which response best demonstrates teamwork?", options: ["I avoid every group task.", "I credit the team and explain my contribution.", "I only discuss who made mistakes.", "I claim all success for myself."], answer: "I credit the team and explain my contribution.", explanation: "Good teamwork answers recognize shared effort while honestly describing individual responsibility." },
      { prompt: "What should you do first when asked for your salary expectation?", options: ["Demand the highest figure", "Research the role and market range", "Refuse to discuss compensation", "Mention a family expense"], answer: "Research the role and market range", explanation: "Market research provides a professional basis for a range that reflects the role and your experience." },
    ],
  },
  {
    topicSlug: "placement-papers",
    questions: [
      { prompt: "If a train travels 180 km in 3 hours, what is its average speed?", options: ["45 km/h", "60 km/h", "75 km/h", "90 km/h"], answer: "60 km/h", explanation: "Average speed is total distance divided by total time: 180 ÷ 3 = 60 km/h." },
      { prompt: "A work takes 12 days for 3 workers. How long should 6 equally efficient workers take?", options: ["3 days", "6 days", "12 days", "24 days"], answer: "6 days", explanation: "Doubling the workers halves the time, assuming equal efficiency, so 12 ÷ 2 = 6 days." },
      { prompt: "A number is divisible by 3. Which property must it have?", options: ["It ends in 3", "Its digits sum to a multiple of 3", "It is an even number", "Its last two digits are 25"], answer: "Its digits sum to a multiple of 3", explanation: "The divisibility rule for 3 is that the sum of the digits is divisible by 3." },
    ],
  },
  {
    topicSlug: "mechanical-engineering",
    questions: [
      { prompt: "Which law states that force equals mass times acceleration?", options: ["Newton's first law", "Newton's second law", "Hooke's law", "Boyle's law"], answer: "Newton's second law", explanation: "Newton's second law is F = ma, relating net force, mass, and acceleration." },
      { prompt: "What quantity is represented by stress divided by strain within the elastic limit?", options: ["Power", "Young's modulus", "Viscosity", "Thermal conductivity"], answer: "Young's modulus", explanation: "Young's modulus is the ratio of tensile stress to tensile strain in the elastic region." },
      { prompt: "Which mode transfers heat by bulk fluid motion?", options: ["Conduction", "Convection", "Radiation", "Insulation"], answer: "Convection", explanation: "Convection is heat transfer through the movement of a fluid or gas." },
    ],
  },
  {
    topicSlug: "civil-engineering",
    questions: [
      { prompt: "Which material is commonly used to increase tensile strength in concrete?", options: ["Sand", "Steel reinforcement", "Clay", "Timber"], answer: "Steel reinforcement", explanation: "Concrete is strong in compression but weak in tension, while reinforced steel resists tensile forces." },
      { prompt: "What does a levelling instrument primarily measure?", options: ["Relative elevation", "Wind speed", "Concrete strength", "Traffic volume"], answer: "Relative elevation", explanation: "Levelling establishes differences in height and elevations between survey points." },
      { prompt: "Which load acts due to the weight of a structure itself?", options: ["Live load", "Dead load", "Wind load", "Seismic load"], answer: "Dead load", explanation: "Dead load is the permanent weight of structural members and fixed building components." },
    ],
  },
  {
    topicSlug: "c-programming",
    questions: [
      { prompt: "Which C keyword declares a variable that cannot be modified after initialization?", options: ["static", "const", "volatile", "extern"], answer: "const", explanation: "const indicates a value that should not be modified through that object after initialization." },
      { prompt: "What does a pointer variable store?", options: ["Another pointer's name", "A memory address", "A function return", "Only integer values"], answer: "A memory address", explanation: "A pointer stores the address of an object or function rather than the referenced value itself." },
      { prompt: "Which operator retrieves the value stored at a pointer address?", options: ["&", "*", "->", "%"], answer: "*", explanation: "The dereference operator * accesses the value at the address held by a pointer." },
    ],
  },
  {
    topicSlug: "database-concepts",
    questions: [
      { prompt: "Which key uniquely identifies each row in a relational table?", options: ["Foreign key", "Primary key", "Composite index", "View"], answer: "Primary key", explanation: "A primary key contains unique, non-null values that identify table rows." },
      { prompt: "Which SQL clause filters grouped rows?", options: ["WHERE", "HAVING", "ORDER BY", "FROM"], answer: "HAVING", explanation: "HAVING filters rows after aggregation, while WHERE filters rows before grouping." },
      { prompt: "Which ACID property ensures committed transactions survive system failures?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: "Durability", explanation: "Durability guarantees that the effects of committed transactions remain after a failure." },
    ],
  },
  {
    topicSlug: "number-puzzles",
    questions: [
      { prompt: "What number comes next in the sequence 1, 4, 9, 16, 25, ?", options: ["30", "35", "36", "49"], answer: "36", explanation: "The sequence contains consecutive perfect squares: 1², 2², 3², 4², 5², and 6² = 36." },
      { prompt: "If three boxes hold 2, 4, and 8 units, what is the next quantity if the pattern doubles?", options: ["10", "12", "16", "20"], answer: "16", explanation: "Each quantity is twice the preceding quantity, so the next value after 8 is 16." },
      { prompt: "What is the missing number in 7, 14, 28, ?, 112?", options: ["42", "56", "64", "70"], answer: "56", explanation: "Every number is twice the previous number: 28 × 2 = 56." },
    ],
  },
  {
    topicSlug: "logical-puzzles",
    questions: [
      { prompt: "Three switches control three lamps in another room. You may operate the switches once and then enter the room once. How can you identify every switch?", options: ["Observe only the switches", "Use heat and light together", "Use a clock", "Replace all lamps"], answer: "Use heat and light together", explanation: "Turn one switch on, one on briefly then off, and leave one off. The lit, warm, and cold lamps reveal all three switches." },
      { prompt: "A cup contains coffee and a separate cup contains the same amount of tea. One spoon of coffee is moved to tea, then one spoon of the mixture returns. Which quantity statement is true?", options: ["More coffee is in tea", "More tea is in coffee", "The removed amounts are equal", "One cup becomes empty"], answer: "The removed amounts are equal", explanation: "The total amount in each cup is restored, so the amount displaced is the same for both liquids even though concentrations differ." },
      { prompt: "Four cards are labeled A, B, 2, and 3. To test the rule 'even cards have vowel labels', which cards must be checked?", options: ["A and 2", "A and 3", "B and 2", "B and 3"], answer: "A and 2", explanation: "Check whether the vowel card violates the rule and whether the even card lacks a vowel." },
    ],
  },
  {
    topicSlug: "statistics-basics",
    questions: [
      { prompt: "What is the median of 3, 7, 9, 12, 15?", options: ["7", "9", "12", "15"], answer: "9", explanation: "The median is the middle ordered value. With five values, that is 9." },
      { prompt: "Two independent events have probabilities 0.3 and 0.4. What is the probability both occur?", options: ["0.12", "0.35", "0.70", "1.00"], answer: "0.12", explanation: "For independent events, multiply the probabilities: 0.3 × 0.4 = 0.12." },
      { prompt: "Which measure is least affected by one extremely large outlier?", options: ["Mean", "Median", "Range", "Sum"], answer: "Median", explanation: "The median is based on the middle position and is generally more resistant to extreme values than the mean." },
    ],
  },
  {
    topicSlug: "sql-analytics",
    questions: [
      { prompt: "Which SQL clause combines rows into summary groups?", options: ["WHERE", "GROUP BY", "HAVING", "LIMIT"], answer: "GROUP BY", explanation: "GROUP BY organizes rows sharing a value so aggregate functions can summarize each group." },
      { prompt: "Which join returns every row from the left table and matching rows from the right table?", options: ["Inner join", "Left join", "Cross join", "Self join"], answer: "Left join", explanation: "A left join preserves all rows from the left table, filling unmatched right-side values with NULL." },
      { prompt: "Which function counts non-NULL values in a column?", options: ["SUM", "COUNT", "AVG", "DISTINCT"], answer: "COUNT", explanation: "COUNT(column_name) counts rows whose selected column value is not NULL." },
    ],
  },
  {
    topicSlug: "heat-transfer",
    questions: [
      { section: "Section 1", prompt: "Which mode of heat transfer occurs through direct molecular interaction in solids?", options: ["Convection", "Conduction", "Radiation", "Advection", "Evaporation"], answer: "Conduction", explanation: "Conduction transfers heat through direct interaction and vibration of molecules in a material." },
      { section: "Section 2", prompt: "Which heat-transfer mechanism requires a moving fluid?", options: ["Conduction", "Radiation", "Convection", "Insulation", "Diffusion"], answer: "Convection", explanation: "Convection combines heat conduction with bulk fluid motion." },
      { section: "Section 3", prompt: "Radiation heat transfer does not require:", options: ["A temperature difference", "Electromagnetic waves", "A material medium", "An emitting surface", "Energy conversion"], answer: "A material medium", explanation: "Thermal radiation can propagate through a vacuum because it travels as electromagnetic waves." },
      { section: "Section 4", prompt: "The critical radius of insulation for a pipe is given by:", options: ["r = 2k/h", "r = k/h", "r = k/2h", "r = h/k", "r = 2h/k"], answer: "r = k/h", explanation: "For a cylindrical insulation surface, the critical radius is k/h, where k is thermal conductivity and h is convection coefficient." },
      { section: "Section 5", prompt: "Thermal conductivity is a property that describes:", options: ["Heat capacity", "Resistance to fluid flow", "Ability to conduct heat", "Surface emissivity", "Radiation wavelength"], answer: "Ability to conduct heat", explanation: "Thermal conductivity measures the rate at which a material conducts heat for a given gradient." },
      { section: "Section 6", prompt: "A black surface is best described as:", options: ["A perfect reflector", "A perfect absorber and emitter", "A transparent surface", "A poor emitter", "An electrical conductor"], answer: "A perfect absorber and emitter", explanation: "An ideal black body absorbs all incident radiation and emits the maximum possible radiation." },
    ],
  },
  {
    topicSlug: "chemical-process",
    questions: [
      { section: "Section 1", prompt: "Oxidation of SO₂ to SO₃ is favoured by:", options: ["low temperature and low pressure", "low temperature and high pressure", "high temperature and low pressure", "high temperature and high pressure", "no change in temperature or pressure"], answer: "low temperature and high pressure", explanation: "The oxidation is exothermic and reduces the gas volume, so lower temperature and higher pressure favour the reaction equilibrium." },
      { section: "Section 2", prompt: "A catalyst primarily changes:", options: ["The equilibrium constant", "The reaction pathway and rate", "The final product composition", "The enthalpy change", "The total process volume"], answer: "The reaction pathway and rate", explanation: "A catalyst provides an alternative pathway and increases reaction rate without changing equilibrium composition." },
      { section: "Section 3", prompt: "An equilibrium conversion is most affected by:", options: ["Only the catalyst", "Temperature and pressure", "Only feed pipe diameter", "Only storage capacity", "Only ambient lighting"], answer: "Temperature and pressure", explanation: "Temperature affects reaction equilibrium and pressure affects equilibria involving gas volume changes." },
      { section: "Section 4", prompt: "A reversible exothermic reaction is generally favoured at:", options: ["High temperature", "Low temperature", "Maximum catalyst loading", "No pressure", "High temperature and pressure"], answer: "Low temperature", explanation: "Lower temperature favours the exothermic direction according to equilibrium behaviour." },
      { section: "Section 5", prompt: "The primary purpose of a process recycle stream is to:", options: ["Reduce feed conversion", "Reuse unreacted material", "Increase waste generation", "Remove all products", "Eliminate separation"], answer: "Reuse unreacted material", explanation: "Recycle streams return unconverted reactants to the process, improving overall conversion and efficiency." },
      { section: "Section 6", prompt: "A continuous stirred-tank reactor is commonly modelled as:", options: ["Plug flow", "Perfectly mixed", "Batch with no mixing", "Zero-volume vessel", "Adiabatic piston only"], answer: "Perfectly mixed", explanation: "An ideal CSTR assumes uniform composition throughout the reactor because of complete mixing." },
    ],
  },
];

export const sectionSeeds = {
  "arithmetic-aptitude": ["Formulas", "Percentages", "Ratios", "Averages", "Time and Work"],
  "data-interpretation": ["Tables", "Bar Charts", "Pie Charts", "Line Graphs", "Data Analysis"],
  "mechanical-engineering": ["Mechanics", "Materials", "Thermodynamics", "Fluid Mechanics", "Manufacturing"],
  "heat-transfer": ["Section 1", "Section 2", "Section 3", "Section 4", "Section 5", "Section 6"],
  "chemical-process": ["Section 1", "Section 2", "Section 3", "Section 4", "Section 5", "Section 6"],
  "general": ["Fundamentals", "Concept Review", "Practice Questions", "Worked Examples"],
};
