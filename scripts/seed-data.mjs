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
      { section: "Percentages", prompt: "A monthly salary of ₹24,000 rises by 12.5%. What is the new salary?", options: ["₹26,000", "₹26,500", "₹27,000", "₹27,500"], answer: "₹27,000", explanation: "12.5% is one eighth. One eighth of ₹24,000 is ₹3,000, so the new salary is ₹27,000." },
      { section: "Time and Work", prompt: "Worker A can complete a job in 12 days and worker B in 18 days. How long will they take working together at constant rates?", options: ["6 days", "7.2 days", "8 days", "9 days"], answer: "7.2 days", explanation: "Their combined daily rate is 1/12 + 1/18 = 5/36 of the job, so the time is 36/5 = 7.2 days." },
    ],
  },
  {
    topicSlug: "data-interpretation",
    questions: [
      { prompt: "A table shows 40, 50, 60, and 70 units sold over four months. What is the average monthly sale?", options: ["55", "60", "65", "70"], answer: "55", explanation: "The total is 220 units. Dividing by four months gives an average of 55 units." },
      { prompt: "Sales rise from 80 to 100 units. What is the percentage increase?", options: ["20%", "25%", "30%", "40%"], answer: "25%", explanation: "The increase is 20 units on a base of 80 units: (20 ÷ 80) × 100 = 25%." },
      { prompt: "Revenue shares are 20%, 30%, 25%, and 25%. If revenue is ₹400,000, what is the third share?", options: ["₹80,000", "₹100,000", "₹120,000", "₹140,000"], answer: "₹100,000", explanation: "25% of ₹400,000 is ₹100,000." },
      { section: "Bar Charts", prompt: "A delivery chart records 120 packages on Monday and 180 on Wednesday. What is the percentage increase?", options: ["40%", "50%", "60%", "75%"], answer: "50%", explanation: "The increase is 60 packages on a Monday baseline of 120. The percentage increase is 60 ÷ 120 × 100 = 50%." },
      { section: "Tables", prompt: "A survey records 18 votes for A, 27 for B, and 15 for C. What fraction of all votes went to B, in simplest form?", options: ["3/10", "9/20", "2/5", "1/2"], answer: "9/20", explanation: "There are 60 votes in total. B received 27, so the fraction is 27/60, which reduces to 9/20." },
    ],
  },
  {
    topicSlug: "verbal-ability",
    questions: [
      { prompt: "Choose the word closest in meaning to 'concise'.", options: ["Lengthy", "Brief", "Detailed", "Confusing"], answer: "Brief", explanation: "Concise means giving much information clearly in few words, so brief is the closest meaning." },
      { prompt: "Select the correct sentence.", options: ["The team are ready for the presentation.", "The team is ready for the presentation.", "The team were been ready.", "The team have ready."], answer: "The team is ready for the presentation.", explanation: "When team is treated as one collective unit, the singular verb is is." },
      { prompt: "Choose the antonym of 'scarce'.", options: ["Rare", "Limited", "Abundant", "Unsteady"], answer: "Abundant", explanation: "Scarce means insufficient or hard to find; abundant means available in large quantity." },
      { section: "Grammar and Usage", prompt: "Neither the manager nor the assistants ___ available for the morning briefing.", options: ["is", "was", "were", "has been"], answer: "were", explanation: "With neither...nor, the verb agrees with the nearer subject. Assistants is plural, so were is correct." },
      { section: "Reading Comprehension", prompt: "A library extended its weekday hours. Evening visits increased, while weekend totals stayed the same. Which conclusion is supported?", options: ["Weekend visits declined.", "The longer hours coincided with more weekday evening visits.", "Every visitor stayed longer.", "The library reduced its weekend hours."], answer: "The longer hours coincided with more weekday evening visits.", explanation: "The passage reports an increase in weekday evening visits after the schedule changed, but gives no evidence about visit length or a weekend decline." },
    ],
  },
  {
    topicSlug: "logical-reasoning",
    questions: [
      { prompt: "Find the next number: 2, 6, 12, 20, 30, ...", options: ["38", "40", "42", "44"], answer: "42", explanation: "Differences are 4, 6, 8, 10; the next difference is 12, so 30 + 12 = 42." },
      { prompt: "All roses are flowers. All flowers need sunlight. Which conclusion follows?", options: ["All sunlight is roses.", "All roses need sunlight.", "No flowers are roses.", "No roses need sunlight."], answer: "All roses need sunlight.", explanation: "Roses belong to flowers, and all flowers need sunlight, so the conclusion is valid." },
      { prompt: "A, B, C are seated in a row. B is in the middle. Which arrangement is possible?", options: ["A-C-B", "C-B-A", "B-A-C", "B-C-A"], answer: "C-B-A", explanation: "C-B-A places B in the middle, while either C or A can occupy the two outside seats." },
      { section: "Number Patterns", prompt: "What number comes next in the sequence 3, 7, 15, 31, ...?", options: ["47", "55", "62", "63"], answer: "63", explanation: "Each term is twice the previous term plus one: 31 × 2 + 1 = 63." },
      { section: "Syllogisms", prompt: "Some engineers are designers. All designers use CAD software. Which statement must be true?", options: ["All engineers use CAD software.", "Some engineers use CAD software.", "No designers are engineers.", "Everyone who uses CAD is an engineer."], answer: "Some engineers use CAD software.", explanation: "The engineers who are designers must use CAD because every designer uses CAD. This proves that some engineers use CAD." },
    ],
  },
  {
    topicSlug: "current-affairs",
    questions: [
      { prompt: "Which body is primarily responsible for preparing India's Union Budget?", options: ["Reserve Bank of India", "Ministry of Finance", "NITI Aayog", "Election Commission"], answer: "Ministry of Finance", explanation: "The Union Budget is prepared under the Ministry of Finance and presented to Parliament." },
      { prompt: "Which international observance is dedicated to environmental protection every 5 June?", options: ["Earth Day", "World Environment Day", "Wildlife Day", "Ocean Day"], answer: "World Environment Day", explanation: "World Environment Day is observed annually on 5 June." },
      { prompt: "A central bank mainly manages which of the following?", options: ["Railway fares", "National monetary policy", "Municipal waste", "University exams"], answer: "National monetary policy", explanation: "Central banks manage monetary policy, currency stability, and the banking system." },
      { section: "Indian Government", prompt: "In India's parliamentary system, who is the constitutional head of state?", options: ["Prime Minister", "President", "Chief Justice of India", "Speaker of the Lok Sabha"], answer: "President", explanation: "The President is India's constitutional head of state. The Prime Minister heads the government." },
      { section: "Indian Economy", prompt: "Which institution is responsible for issuing most currency notes in India?", options: ["State Bank of India", "Reserve Bank of India", "Ministry of Commerce", "Election Commission of India"], answer: "Reserve Bank of India", explanation: "The Reserve Bank of India issues banknotes in India, except the one-rupee note, which is issued by the Government of India." },
    ],
  },
  {
    topicSlug: "general-science",
    questions: [
      { prompt: "What is the basic unit of an element?", options: ["Molecule", "Atom", "Cell", "Compound"], answer: "Atom", explanation: "An atom is the smallest unit of an element that retains its chemical properties." },
      { prompt: "Which energy conversion occurs in a solar photovoltaic panel?", options: ["Light to electricity", "Heat to sound", "Motion to light", "Chemical to motion"], answer: "Light to electricity", explanation: "Photovoltaic cells convert sunlight directly into electrical energy." },
      { prompt: "Plants absorb which gas during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide", explanation: "Plants use carbon dioxide, water, and light energy to produce glucose and oxygen." },
      { section: "Chemistry", prompt: "At standard atmospheric pressure, pure water boils at approximately what temperature?", options: ["0°C", "50°C", "100°C", "150°C"], answer: "100°C", explanation: "At one atmosphere of pressure, pure water's normal boiling point is 100°C." },
      { section: "Biology", prompt: "Which blood cells carry most oxygen by using hemoglobin?", options: ["Platelets", "Red blood cells", "White blood cells", "Plasma cells"], answer: "Red blood cells", explanation: "Hemoglobin in red blood cells binds oxygen in the lungs and transports it to body tissues." },
    ],
  },
  {
    topicSlug: "hr-interview",
    questions: [
      { prompt: "What is the strongest structure for an answer about a past challenge?", options: ["Give a long personal history", "Use situation, action, and result", "Avoid specific outcomes", "Describe a colleague's failure"], answer: "Use situation, action, and result", explanation: "The STAR structure gives enough context, explains your action, and shows measurable results." },
      { prompt: "Which response best demonstrates teamwork?", options: ["I avoid every group task.", "I credit the team and explain my contribution.", "I only discuss who made mistakes.", "I claim all success for myself."], answer: "I credit the team and explain my contribution.", explanation: "Good teamwork answers recognize shared effort while honestly describing individual responsibility." },
      { prompt: "What should you do first when asked for your salary expectation?", options: ["Demand the highest figure", "Research the role and market range", "Refuse to discuss compensation", "Mention a family expense"], answer: "Research the role and market range", explanation: "Market research provides a professional basis for a range that reflects the role and your experience." },
      { section: "Behavioral Questions", prompt: "An interviewer asks about a mistake at work. Which response is strongest?", options: ["Say that mistakes are always someone else's fault.", "Describe a real mistake, the steps taken to correct it, and what changed afterward.", "Avoid answering and change the subject.", "Claim never to have made a mistake."], answer: "Describe a real mistake, the steps taken to correct it, and what changed afterward.", explanation: "A specific, accountable example demonstrates learning and follow-through without shifting blame." },
      { section: "Self-Awareness", prompt: "What makes an answer about a professional strength persuasive?", options: ["A broad claim without evidence.", "A relevant strength supported by a specific example and outcome.", "A list of unrelated personal interests.", "A comparison that criticizes other candidates."], answer: "A relevant strength supported by a specific example and outcome.", explanation: "A focused example lets the interviewer assess how the strength was applied and what impact it had." },
    ],
  },
  {
    topicSlug: "placement-papers",
    questions: [
      { prompt: "If a train travels 180 km in 3 hours, what is its average speed?", options: ["45 km/h", "60 km/h", "75 km/h", "90 km/h"], answer: "60 km/h", explanation: "Average speed is total distance divided by total time: 180 ÷ 3 = 60 km/h." },
      { prompt: "A work takes 12 days for 3 workers. How long should 6 equally efficient workers take?", options: ["3 days", "6 days", "12 days", "24 days"], answer: "6 days", explanation: "Doubling the workers halves the time, assuming equal efficiency, so 12 ÷ 2 = 6 days." },
      { prompt: "A number is divisible by 3. Which property must it have?", options: ["It ends in 3", "Its digits sum to a multiple of 3", "It is an even number", "Its last two digits are 25"], answer: "Its digits sum to a multiple of 3", explanation: "The divisibility rule for 3 is that the sum of the digits is divisible by 3." },
      { section: "Logical Reasoning", prompt: "All analysts at a firm use spreadsheets. Mira is an analyst at that firm. What follows?", options: ["Mira uses spreadsheets.", "Everyone who uses spreadsheets is an analyst.", "Mira manages the firm.", "No analysts use spreadsheets."], answer: "Mira uses spreadsheets.", explanation: "Mira belongs to the group of analysts, and the stated rule applies to every analyst at the firm." },
      { section: "Quantitative Aptitude", prompt: "A candidate earns 72 points out of a possible 90. What percentage score is that?", options: ["72%", "75%", "80%", "90%"], answer: "80%", explanation: "72 ÷ 90 × 100 = 80%." },
    ],
  },
  {
    topicSlug: "mechanical-engineering",
    questions: [
      { prompt: "Which law states that force equals mass times acceleration?", options: ["Newton's first law", "Newton's second law", "Hooke's law", "Boyle's law"], answer: "Newton's second law", explanation: "Newton's second law is F = ma, relating net force, mass, and acceleration." },
      { prompt: "What quantity is represented by stress divided by strain within the elastic limit?", options: ["Power", "Young's modulus", "Viscosity", "Thermal conductivity"], answer: "Young's modulus", explanation: "Young's modulus is the ratio of tensile stress to tensile strain in the elastic region." },
      { prompt: "Which mode transfers heat by bulk fluid motion?", options: ["Conduction", "Convection", "Radiation", "Insulation"], answer: "Convection", explanation: "Convection is heat transfer through the movement of a fluid or gas." },
      { section: "Thermodynamics", prompt: "An ideal gear reducer lowers output speed while transmitting approximately the same power. What happens to output torque?", options: ["It increases.", "It decreases to zero.", "It remains zero.", "It must reverse direction."], answer: "It increases.", explanation: "For approximately constant power, power equals torque multiplied by angular speed. Lower speed therefore corresponds to higher torque." },
      { section: "Structural Mechanics", prompt: "For a simply supported beam carrying a single point load at midspan, where does the maximum bending moment occur?", options: ["At midspan", "At either support", "At every point equally", "Only at one-quarter span"], answer: "At midspan", explanation: "For a simply supported beam with a central point load, the bending moment reaches its maximum at the load location, which is midspan." },
    ],
  },
  {
    topicSlug: "civil-engineering",
    questions: [
      { prompt: "Which material is commonly used to increase tensile strength in concrete?", options: ["Sand", "Steel reinforcement", "Clay", "Timber"], answer: "Steel reinforcement", explanation: "Concrete is strong in compression but weak in tension, while reinforced steel resists tensile forces." },
      { prompt: "What does a levelling instrument primarily measure?", options: ["Relative elevation", "Wind speed", "Concrete strength", "Traffic volume"], answer: "Relative elevation", explanation: "Levelling establishes differences in height and elevations between survey points." },
      { prompt: "Which load acts due to the weight of a structure itself?", options: ["Live load", "Dead load", "Wind load", "Seismic load"], answer: "Dead load", explanation: "Dead load is the permanent weight of structural members and fixed building components." },
      { section: "Concrete Technology", prompt: "Which field test is commonly used to assess the workability of fresh concrete?", options: ["Slump test", "Vicat test", "Los Angeles abrasion test", "Sieve analysis"], answer: "Slump test", explanation: "The slump test gives a practical indication of the consistency and workability of fresh concrete." },
      { section: "Construction", prompt: "Why is concrete kept moist during curing?", options: ["To support cement hydration and limit early moisture loss.", "To remove all cement from the mix.", "To prevent aggregates from bonding.", "To make the concrete set instantly."], answer: "To support cement hydration and limit early moisture loss.", explanation: "Maintaining moisture allows cement hydration to continue and helps concrete develop strength while reducing premature drying." },
    ],
  },
  {
    topicSlug: "c-programming",
    questions: [
      { prompt: "Which C keyword declares a variable that cannot be modified after initialization?", options: ["static", "const", "volatile", "extern"], answer: "const", explanation: "const indicates a value that should not be modified through that object after initialization." },
      { prompt: "What does a pointer variable store?", options: ["Another pointer's name", "A memory address", "A function return", "Only integer values"], answer: "A memory address", explanation: "A pointer stores the address of an object or function rather than the referenced value itself." },
      { prompt: "Which operator retrieves the value stored at a pointer address?", options: ["&", "*", "->", "%"], answer: "*", explanation: "The dereference operator * accesses the value at the address held by a pointer." },
      { section: "Types", prompt: "What value is guaranteed by the C language for sizeof(char)?", options: ["0", "1", "2", "The value depends on the operating system."], answer: "1", explanation: "sizeof(char) is defined as 1. A C byte is the size of a char, though it is not necessarily eight bits." },
      { section: "Memory Management", prompt: "Which standard C header declares malloc?", options: ["<stdio.h>", "<stdlib.h>", "<string.h>", "<math.h>"], answer: "<stdlib.h>", explanation: "The standard declaration for malloc is provided by the <stdlib.h> header." },
    ],
  },
  {
    topicSlug: "database-concepts",
    questions: [
      { prompt: "Which key uniquely identifies each row in a relational table?", options: ["Foreign key", "Primary key", "Composite index", "View"], answer: "Primary key", explanation: "A primary key contains unique, non-null values that identify table rows." },
      { prompt: "Which SQL clause filters grouped rows?", options: ["WHERE", "HAVING", "ORDER BY", "FROM"], answer: "HAVING", explanation: "HAVING filters rows after aggregation, while WHERE filters rows before grouping." },
      { prompt: "Which ACID property ensures committed transactions survive system failures?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: "Durability", explanation: "Durability guarantees that the effects of committed transactions remain after a failure." },
      { section: "Normalization", prompt: "What is a primary goal of normalization in relational database design?", options: ["Increase unnecessary data duplication.", "Reduce redundancy and update anomalies.", "Remove every candidate key.", "Store all values in one text field."], answer: "Reduce redundancy and update anomalies.", explanation: "Normalization organizes related facts to reduce repeated data and anomalies during inserts, updates, and deletes." },
      { section: "Integrity", prompt: "What does a foreign key constraint primarily help enforce?", options: ["Referential integrity between related tables.", "A specific screen layout.", "The physical order of every row.", "Automatic encryption of all columns."], answer: "Referential integrity between related tables.", explanation: "A foreign key restricts references to valid keys in a related table, keeping relationships consistent." },
    ],
  },
  {
    topicSlug: "number-puzzles",
    questions: [
      { prompt: "What number comes next in the sequence 1, 4, 9, 16, 25, ?", options: ["30", "35", "36", "49"], answer: "36", explanation: "The sequence contains consecutive perfect squares: 1², 2², 3², 4², 5², and 6² = 36." },
      { prompt: "If three boxes hold 2, 4, and 8 units, what is the next quantity if the pattern doubles?", options: ["10", "12", "16", "20"], answer: "16", explanation: "Each quantity is twice the preceding quantity, so the next value after 8 is 16." },
      { prompt: "What is the missing number in 7, 14, 28, ?, 112?", options: ["42", "56", "64", "70"], answer: "56", explanation: "Every number is twice the previous number: 28 × 2 = 56." },
      { section: "Number Patterns", prompt: "What number comes next: 4, 9, 19, 39, ...?", options: ["59", "69", "79", "89"], answer: "79", explanation: "Each term is twice the previous term plus one: 39 × 2 + 1 = 79." },
      { section: "Digit Relationships", prompt: "A two-digit number has digits that sum to 12. Its tens digit is 2 greater than its ones digit. What is the number?", options: ["57", "75", "84", "93"], answer: "75", explanation: "The digits are 7 and 5: they sum to 12, and the tens digit is 2 greater than the ones digit." },
    ],
  },
  {
    topicSlug: "logical-puzzles",
    questions: [
      { prompt: "Three switches control three lamps in another room. You may operate the switches once and then enter the room once. How can you identify every switch?", options: ["Observe only the switches", "Use heat and light together", "Use a clock", "Replace all lamps"], answer: "Use heat and light together", explanation: "Turn one switch on, one on briefly then off, and leave one off. The lit, warm, and cold lamps reveal all three switches." },
      { prompt: "A cup contains coffee and a separate cup contains the same amount of tea. One spoon of coffee is moved to tea, then one spoon of the mixture returns. Which quantity statement is true?", options: ["More coffee is in tea", "More tea is in coffee", "The removed amounts are equal", "One cup becomes empty"], answer: "The removed amounts are equal", explanation: "The total amount in each cup is restored, so the amount displaced is the same for both liquids even though concentrations differ." },
      { prompt: "Four cards are labeled A, B, 2, and 3. To test the rule 'if a card has an even number on one side, it has a vowel on the other', which cards must be checked?", options: ["A and 2", "A and 3", "B and 2", "B and 3"], answer: "B and 2", explanation: "The 2 must have a vowel on its reverse, and the B must not have an even number. The A and 3 cannot disprove the rule." },
      { section: "Ordering", prompt: "In a race, Anna finishes ahead of Ben, and Ben finishes ahead of Carlos. Who must finish ahead of Carlos?", options: ["Only Ben", "Only Anna", "Both Anna and Ben", "There is not enough information"], answer: "Both Anna and Ben", explanation: "The stated order is Anna before Ben before Carlos, so both Anna and Ben finish ahead of Carlos." },
      { section: "Classification", prompt: "Three boxes are labeled Apples, Oranges, and Mixed, but every label is wrong. From which box should you draw one fruit to identify all three boxes?", options: ["The box labeled Apples", "The box labeled Oranges", "The box labeled Mixed", "Any box, without using the fruit drawn"], answer: "The box labeled Mixed", explanation: "Because every label is wrong, the box labeled Mixed contains only one fruit type. Drawing one fruit identifies that box, and the remaining two labels can then be resolved by elimination." },
    ],
  },
  {
    topicSlug: "statistics-basics",
    questions: [
      { prompt: "What is the median of 3, 7, 9, 12, 15?", options: ["7", "9", "12", "15"], answer: "9", explanation: "The median is the middle ordered value. With five values, that is 9." },
      { prompt: "Two independent events have probabilities 0.3 and 0.4. What is the probability both occur?", options: ["0.12", "0.35", "0.70", "1.00"], answer: "0.12", explanation: "For independent events, multiply the probabilities: 0.3 × 0.4 = 0.12." },
      { prompt: "Which measure is least affected by one extremely large outlier?", options: ["Mean", "Median", "Range", "Sum"], answer: "Median", explanation: "The median is based on the middle position and is generally more resistant to extreme values than the mean." },
      { section: "Descriptive Statistics", prompt: "What is the arithmetic mean of 2, 4, 6, and 8?", options: ["4", "5", "6", "8"], answer: "5", explanation: "The values sum to 20, and 20 divided by 4 values is 5." },
      { section: "Probability", prompt: "What is the probability of drawing an ace from a standard 52-card deck?", options: ["1/4", "1/13", "1/26", "4/13"], answer: "1/13", explanation: "There are four aces among 52 equally likely cards, so the probability is 4/52 = 1/13." },
    ],
  },
  {
    topicSlug: "sql-analytics",
    questions: [
      { prompt: "Which SQL clause combines rows into summary groups?", options: ["WHERE", "GROUP BY", "HAVING", "LIMIT"], answer: "GROUP BY", explanation: "GROUP BY organizes rows sharing a value so aggregate functions can summarize each group." },
      { prompt: "Which join returns every row from the left table and matching rows from the right table?", options: ["Inner join", "Left join", "Cross join", "Self join"], answer: "Left join", explanation: "A left join preserves all rows from the left table, filling unmatched right-side values with NULL." },
      { prompt: "Which function counts non-NULL values in a column?", options: ["SUM", "COUNT", "AVG", "DISTINCT"], answer: "COUNT", explanation: "COUNT(column_name) counts rows whose selected column value is not NULL." },
      { section: "Aggregation", prompt: "Which SQL clause filters groups after aggregate functions have been calculated?", options: ["WHERE", "HAVING", "FROM", "ORDER BY"], answer: "HAVING", explanation: "HAVING applies conditions to grouped results after aggregation; WHERE filters individual rows before grouping." },
      { section: "Aggregation", prompt: "In an Orders table with customer_id and total columns, which SELECT list returns each customer's total order value?", options: ["customer_id, SUM(total)", "total, COUNT(customer_id)", "customer_id, total", "SUM(customer_id), total"], answer: "customer_id, SUM(total)", explanation: "Grouping by customer_id and summing total produces one total order value per customer." },
    ],
  },
  {
    topicSlug: "heat-transfer",
    questions: [
      { section: "Conduction", prompt: "Which mode of heat transfer occurs through direct molecular interaction in solids?", options: ["Convection", "Conduction", "Radiation", "Advection", "Evaporation"], answer: "Conduction", explanation: "Conduction transfers heat through direct interaction and vibration of molecules in a material." },
      { section: "Convection", prompt: "Which heat-transfer mechanism requires a moving fluid?", options: ["Conduction", "Radiation", "Convection", "Insulation", "Diffusion"], answer: "Convection", explanation: "Convection combines heat conduction with bulk fluid motion." },
      { section: "Radiation", prompt: "Thermal radiation can transfer energy through which environment?", options: ["Only a solid", "Only a liquid", "A vacuum", "Only a moving gas", "A material conductor"], answer: "A vacuum", explanation: "Thermal radiation travels as electromagnetic waves and does not require a material medium." },
      { section: "Thermal Resistance", prompt: "For a cylindrical insulation layer, the critical radius is given by:", options: ["r = 2k/h", "r = k/h", "r = k/2h", "r = h/k", "r = 2h/k"], answer: "r = k/h", explanation: "For a cylinder, the critical radius is k/h, where k is insulation thermal conductivity and h is the outside convection coefficient." },
      { section: "Thermal Properties", prompt: "What does a material's thermal conductivity describe?", options: ["Its ability to conduct heat", "Its resistance to fluid flow", "Its surface color", "Its electrical charge"], answer: "Its ability to conduct heat", explanation: "Thermal conductivity quantifies how readily heat flows through a material under a temperature gradient." },
    ],
  },
  {
    topicSlug: "chemical-process",
    questions: [
      { section: "Reaction Equilibrium", prompt: "The gas-phase oxidation of SO₂ to SO₃ is exothermic and reduces the number of gas molecules. Which conditions favour the products at equilibrium?", options: ["Low temperature and low pressure", "Low temperature and high pressure", "High temperature and low pressure", "High temperature and high pressure", "No change in temperature or pressure"], answer: "Low temperature and high pressure", explanation: "Lower temperature favours the exothermic direction, while higher pressure favours the side with fewer gas molecules." },
      { section: "Catalysis", prompt: "What does a catalyst primarily change in a chemical reaction?", options: ["The equilibrium constant", "The reaction pathway and rate", "The final equilibrium composition", "The overall enthalpy change", "The conservation of atoms"], answer: "The reaction pathway and rate", explanation: "A catalyst provides an alternative pathway with a lower activation energy, increasing the rate without changing equilibrium composition." },
      { section: "Reaction Engineering", prompt: "An ideal continuous stirred-tank reactor is assumed to be:", options: ["Perfectly mixed with uniform composition", "Unmixed with plug flow", "A closed batch with no inflow", "A vessel with no reaction"], answer: "Perfectly mixed with uniform composition", explanation: "The ideal CSTR model assumes complete mixing, so conditions inside the reactor match those in the outlet stream." },
      { section: "Reactors", prompt: "For a reversible exothermic reaction, lowering temperature generally shifts equilibrium in which direction?", options: ["Toward products", "Toward reactants", "It always stops the reaction", "It changes the catalyst into a reactant", "It has no possible effect"], answer: "Toward products", explanation: "Lower temperature favours the exothermic direction, which releases heat." },
      { section: "Recycle and Separation", prompt: "Why might an industrial process recycle unreacted feed after product separation?", options: ["To reuse reactants and improve overall material utilization.", "To guarantee that no reaction occurs.", "To eliminate every separation step.", "To increase the amount of unreacted feed leaving as waste."], answer: "To reuse reactants and improve overall material utilization.", explanation: "Separating products and returning unreacted material can increase overall conversion and reduce feed waste." },
    ],
  },
];

export const sectionSeeds = {
  "arithmetic-aptitude": ["Formulas", "Percentages", "Ratios", "Averages", "Time and Work"],
  "data-interpretation": ["Tables", "Bar Charts", "Pie Charts", "Line Graphs", "Data Analysis"],
  "verbal-ability": ["Vocabulary", "Grammar and Usage", "Antonyms", "Sentence Correction", "Reading Comprehension"],
  "logical-reasoning": ["Number Patterns", "Deduction", "Arrangements", "Syllogisms", "Sequences"],
  "current-affairs": ["Public Finance", "Environment", "Monetary Policy", "Indian Government", "Indian Economy"],
  "general-science": ["Foundations", "Energy", "Plant Biology", "Chemistry", "Biology"],
  "hr-interview": ["Behavioral Questions", "Teamwork", "Compensation", "Communication", "Self-Awareness"],
  "placement-papers": ["Quantitative Aptitude", "Work and Time", "Number Properties", "Logical Reasoning", "Percentages"],
  "mechanical-engineering": ["Mechanics", "Materials", "Thermal Sciences", "Thermodynamics", "Structural Mechanics"],
  "civil-engineering": ["Construction Materials", "Surveying", "Structural Engineering", "Concrete Technology", "Construction"],
  "c-programming": ["Fundamentals", "Pointers", "Operators", "Types", "Memory Management"],
  "database-concepts": ["Keys", "SQL", "Transactions", "Normalization", "Integrity"],
  "number-puzzles": ["Sequences", "Operations", "Factors", "Number Patterns", "Digit Relationships"],
  "logical-puzzles": ["Deduction", "Constraint Solving", "Conditional Rules", "Ordering", "Classification"],
  "statistics-basics": ["Descriptive Statistics", "Probability", "Outliers", "Mean and Median", "Probability Models"],
  "sql-analytics": ["Aggregation", "Joins", "Counting", "Filtering", "Grouping"],
  "heat-transfer": ["Conduction", "Convection", "Radiation", "Thermal Resistance", "Thermal Properties"],
  "chemical-process": ["Reaction Equilibrium", "Catalysis", "Reaction Engineering", "Reactors", "Recycle and Separation"],
};
