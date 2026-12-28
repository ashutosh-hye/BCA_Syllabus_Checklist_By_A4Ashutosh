// Admin roles are loaded securely from Firestore `admin_access/{email}` after Google Sign-In.
// No email addresses are stored in client-side code or GitHub.
let activeAdminConfig = null;
let activeAdminEmail = '';
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCjK6hvr-faQTcV5mRA1QTkZw8LoZyO2bU",
  authDomain: "project-b2096ed9-f6e9-4bfc-9ef.firebaseapp.com",
  projectId: "project-b2096ed9-f6e9-4bfc-9ef",
  storageBucket: "project-b2096ed9-f6e9-4bfc-9ef.firebasestorage.app",
  messagingSenderId: "877614629020",
  appId: "1:877614629020:web:caa36f9228c7d5539ead59"
};

const YEAR_1_SEM_1_SUBJECTS = [
  {
    id: 'y1s1_pst',
    shortName: 'Problem Solving (C)',
    name: '1. Problem Solving Techniques',
    code: 'F0160701T',
    category: 'CC 01 (Theory + Lab)',
    units: [
      {
        id: 'y1s1_pst-u1',
        title: 'Unit I — Problem Solving and Algorithmic Thinking',
        groups: [
          {
            name: 'Problem Analysis & Algorithms',
            topics: [
              'Define and explain problems and problem instances',
              'Differentiate between generalization and special cases',
              'Classify different types of computational problems',
              'Analyze problems for inputs, outputs, constraints, and solution approaches',
              'Develop algorithms and analyze efficiency and correctness',
              'Role of data structures in problem solving',
              'Systematic problem-solving steps (understanding, planning, execution, review)',
              'Breaking problems into sub-problems',
              'Input/output specifications, validation rules, preconditions & postconditions'
            ]
          }
        ]
      },
      {
        id: 'y1s1_pst-u2',
        title: 'Unit II — Structured Programming & Algorithm Representation',
        groups: [
          {
            name: 'Structured Programming Concepts',
            topics: [
              'Sequence, selection, and repetition concepts',
              'Control structures: if, if-else, for, while, do-while',
              'Nesting and stacking of control structures',
              'Repetition mechanisms (entry/exit, counter, definite, indefinite, sentinel-controlled loops)'
            ]
          },
          {
            name: 'Algorithm Representation & Communication',
            topics: [
              'Construct pseudocode and flowcharts',
              'Algorithm characteristics and formats',
              'Data representation of integers and floating-point numbers in memory',
              'Character encoding schemes: ASCII and Unicode',
              'Implement structured programming concepts using C language'
            ]
          }
        ]
      },
      {
        id: 'y1s1_pst-u3',
        title: 'Unit III — C Language Fundamentals',
        groups: [
          {
            name: 'C Basics & Constructs',
            topics: [
              'Evolution and generations of programming languages',
              'Typed versus typeless languages',
              'History and structure of a basic C program',
              'C constructs for input, output, assignment, arithmetic, relational, and logical operations',
              'Decision-making, looping statements, and selecting data types',
              'Translation of algorithms and pseudocode into executable C programs'
            ]
          }
        ]
      },
      {
        id: 'y1s1_pst-u4',
        title: 'Unit IV — Problems on Numbers & Control Flow',
        groups: [
          {
            name: 'Number Programs & C Statements',
            topics: [
              'Extracting digits of a number (Left to Right and Right to Left)',
              'Palindrome number',
              'Prime number and Prime factors',
              'Amicable number, Perfect number, Armstrong number, Factorial',
              'Converting number from one base to another',
              'else-if ladder and switch-case',
              'Increment/Decrement operators, break and continue statements'
            ]
          }
        ]
      },
      {
        id: 'y1s1_pst-u5',
        title: 'Unit V — Modular Programming, Arrays & Ethics',
        groups: [
          {
            name: 'Functions, Arrays & Searching/Sorting',
            topics: [
              'Modular programming: Top-Down and Bottom-Up approaches',
              'Recursion',
              'Array operations: Reading, writing, max, min, sum, average, median, mode',
              'Sequential and Binary Search',
              'Sorting algorithm',
              'Matrix operations',
              'Function definition, declaration (prototype), and return statement',
              '1D and 2D arrays, String functions',
              'Other operators, Operator Precedence and Associativity'
            ]
          },
          {
            name: 'Professional & Ethical Issues',
            topics: [
              'Responsible use of algorithms and societal impact of software solutions'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'y1s1_csa',
    shortName: 'Computer Architecture',
    name: '2. Computer System Architecture',
    code: 'F0160702T',
    category: 'CC 02',
    units: [
      {
        id: 'y1s1_csa-u1',
        title: 'Unit I — Basic Computer Organization',
        groups: [
          {
            name: 'Architecture & CPU Basics',
            topics: [
              'Computer systems and evolution of computer architecture',
              'Functional units, block diagram, and working of a digital computer',
              'Structure of CPU, ALU, Control Unit, and registers',
              'Register organization and instruction cycle',
              'Fetch–decode–execute cycle',
              'System bus organization (data bus, address bus, control bus)'
            ]
          }
        ]
      },
      {
        id: 'y1s1_csa-u2',
        title: 'Unit II — Data Representation & Computer Arithmetic',
        groups: [
          {
            name: 'Number Systems & Digital Logic',
            topics: [
              'Number systems, complements, fixed and floating-point representation',
              'Addition, subtraction, magnitude comparison, multiplication and division algorithms',
              'Logic gates and Boolean algebra',
              'Combinational circuits and circuit simplification',
              'Flip-flops and sequential circuits',
              'Decoders, multiplexers, registers, and counters'
            ]
          }
        ]
      },
      {
        id: 'y1s1_csa-u3',
        title: 'Unit III — Basic Computer Organization and Design',
        groups: [
          {
            name: 'Registers, Instructions & Bus Design',
            topics: [
              'Computer registers and bus system',
              'Instruction set, timing and control',
              'Instruction cycle and memory reference',
              'Input-output and interrupt',
              'Interconnection structures and bus interconnection design'
            ]
          }
        ]
      },
      {
        id: 'y1s1_csa-u4',
        title: 'Unit IV — Central Processing Unit',
        groups: [
          {
            name: 'CPU Design & Pipelining',
            topics: [
              'Register organization, arithmetic and logical micro-operations',
              'Stack organization and micro-programmed control',
              'Instruction formats, addressing modes, and instruction codes',
              'Machine language, assembly language, and I/O programming',
              'RISC and CISC architectures',
              'Pipelining and parallel architecture'
            ]
          }
        ]
      },
      {
        id: 'y1s1_csa-u5',
        title: 'Unit V — Memory, I/O & Green Computing',
        groups: [
          {
            name: 'Memory & I/O Organization',
            topics: [
              'Cache memory, Associative memory, and mapping',
              'External devices and I/O modules',
              'Programmed I/O, Interrupt-Driven I/O, Direct Memory Access (DMA), I/O Channels'
            ]
          },
          {
            name: 'Green Computing & Ethical Hardware',
            topics: [
              'Energy-efficient computer systems',
              'Environmental impact of computer hardware and e-waste management'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'y1s1_hist',
    shortName: 'Ancient Indian Sci & Tech',
    name: '3. History of Science and Technology in Ancient India',
    code: 'F0160703T',
    category: 'CC 02',
    units: [
      {
        id: 'y1s1_hist-u1',
        title: 'Unit I — Indus Civilization',
        groups: [
          {
            name: 'Indus Valley Science & Planning',
            topics: [
              'Metallurgy',
              'Mathematics and Astronomy',
              'Town Planning',
              'Flora and Fauna'
            ]
          }
        ]
      },
      {
        id: 'y1s1_hist-u2',
        title: 'Unit II — Astronomy in Ancient India',
        groups: [
          {
            name: 'Historical Periods',
            topics: ['Vedic Period', 'Vedanga', 'Classical Age']
          }
        ]
      },
      {
        id: 'y1s1_hist-u3',
        title: 'Unit III — Chemistry in Ancient India (upto NBPW Period)',
        groups: [
          {
            name: 'Metallurgy & Materials',
            topics: [
              'Copper in Chalcolithic to pre-NBPW Period',
              'Iron Technology from earliest time to NBPW Period',
              'Glass Technology from earliest time to NBPW Period'
            ]
          }
        ]
      },
      {
        id: 'y1s1_hist-u4',
        title: 'Unit IV — Mathematics in Ancient India (up to Gupta Period)',
        groups: [
          {
            name: 'Mathematical Developments',
            topics: ['Bakhshali Mathematics', 'Geometry', 'Algebra', 'Arithmetic']
          }
        ]
      }
    ]
  },
  {
    id: 'y1s1_math',
    shortName: 'Foundation of Math',
    name: '4. Foundation of Mathematics for Computer Applications',
    code: 'F0160704T',
    category: 'MDE 01',
    units: [
      {
        id: 'y1s1_math-u1',
        title: 'Unit I — Set Theory, Relations & Functions',
        groups: [
          {
            name: 'Sets & Functions',
            topics: [
              'Basic concepts of set theory',
              'Operations on sets: power set, Venn diagram, Cartesian product',
              'Relations and functions',
              'Types of functions and composition of functions'
            ]
          }
        ]
      },
      {
        id: 'y1s1_math-u2',
        title: 'Unit II — Mathematical Logic',
        groups: [
          {
            name: 'Propositional & Predicate Logic',
            topics: [
              'Introduction, statements, connectives (negation, conjunction, disjunction)',
              'Statement formulas and truth tables',
              'Conditional and bi-conditional statements',
              'Tautology, contradiction, equivalence of formulas, duality law',
              'Predicates, Quantifiers, and Arguments'
            ]
          }
        ]
      },
      {
        id: 'y1s1_math-u3',
        title: 'Unit III — Matrix Algebra',
        groups: [
          {
            name: 'Matrices & Linear Systems',
            topics: [
              'Types of matrices, matrix operations, transpose of a matrix',
              "Determinant, inverse of a matrix, Cramer's rule",
              'Rank of a matrix, normal form, echelon form',
              'Cayley-Hamilton theorem',
              'Eigen values and Eigen vectors'
            ]
          }
        ]
      },
      {
        id: 'y1s1_math-u4',
        title: 'Unit IV — Differential Calculus',
        groups: [
          {
            name: 'Limits & Derivatives',
            topics: [
              'Functions and limits',
              'Simple differentiation of algebraic functions',
              'Evaluation of first and second order derivatives',
              'Maxima and Minima'
            ]
          }
        ]
      },
      {
        id: 'y1s1_math-u5',
        title: 'Unit V — Integral Calculus',
        groups: [
          {
            name: 'Integration Techniques',
            topics: [
              'Integral as limit of sum & Fundamental Theorem of Calculus',
              'Indefinite integrals',
              'Methods of integration: Substitution, By Parts, Partial Fractions',
              'Reduction formulae for trigonometric functions',
              'Gamma and Beta functions (definition)'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'y1s1_ict',
    shortName: 'ICT (SEC 01)',
    name: '5. Information and Communication Technology',
    code: 'SEC 01',
    category: 'Skill Enhancement',
    missingNotice: 'Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released.',
    units: []
  },
  {
    id: 'y1s1_firstaid',
    shortName: 'First Aid & Health',
    name: '6. First aid and Basic Health',
    code: 'AEC 01',
    category: 'Ability Enhancement',
    missingNotice: 'Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released.',
    units: []
  }
];

// BCA 1st Year Semester II (LIVE)
const YEAR_1_SEM_2_RESERVE = {
  isLive: true,
  subjects: [
    {
      id: 'y1s2_cpp',
      shortName: 'OOP Using C++',
      name: '1. Object Oriented Programming Using C++',
      code: 'F0260701T',
      category: 'CC I (Theory + Lab)',
      units: [
        {
          id: 'y1s2_cpp-u1',
          title: 'UNIT-I — Introduction & Basic Terms',
          groups: [{ name: 'OOP Paradigms & C++ Basics', topics: ['Object-Oriented Approach vs Functional/Data decomposition', 'Abstraction, Encapsulation, Inheritance, Polymorphism', 'Review of C, Difference between C and C++ (cin, cout, new, delete, operators)'] }]
        },
        {
          id: 'y1s2_cpp-u2',
          title: 'UNIT-II — Classes and Objects',
          groups: [{ name: 'Objects, Constructors & Memory', topics: ['Encapsulation, information hiding, abstract data types', 'Object & classes, attributes, methods, C++ class declaration', 'State, identity and behaviour of an object', 'Constructors, destructors, instantiation, default parameter value', 'C++ garbage collection, dynamic memory allocation, Metaclass/abstract classes'] }]
        },
        {
          id: 'y1s2_cpp-u3',
          title: 'UNIT-III — Inheritance and Polymorphism',
          groups: [{ name: 'Inheritance & Overloading', topics: ['Inheritance, Class hierarchy, public/private/protected derivation', 'Aggregation, composition vs classification hierarchies', 'Polymorphism categorization, method polymorphism, polymorphism by parameter', 'Operator overloading, Parametric Polymorphism'] }]
        },
        {
          id: 'y1s2_cpp-u4',
          title: 'UNIT-IV — Generic Function',
          groups: [{ name: 'Templates & Runtime Polymorphism', topics: ['Template function, function name overloading', 'Overriding inheritance methods', 'Run time polymorphism, Multiple Inheritance'] }]
        },
        {
          id: 'y1s2_cpp-u5',
          title: 'UNIT-V — Files and Exception Handling',
          groups: [{ name: 'Streams, Namespaces & Exceptions', topics: ['Streams and files', 'Namespaces', 'Exception handling', 'Generic Classes'] }]
        }
      ]
    },
    {
      id: 'y1s2_ds',
      shortName: 'Data Structure',
      name: '2. Concepts of Data Structure',
      code: 'F0260702T',
      category: 'CC II (Theory + Lab)',
      units: [
        {
          id: 'y1s2_ds-u1',
          title: 'UNIT-I — Introduction & Arrays',
          groups: [{ name: 'Arrays & Matrices', topics: ['Introduction to Data Structure and its characteristics', 'Single and multidimensional arrays', 'Sparse arrays, lower/upper triangular and Tridiagonal matrices with Vector representation'] }]
        },
        {
          id: 'y1s2_ds-u2',
          title: 'UNIT-II — Stacks and Queues',
          groups: [{ name: 'Stack & Queue Operations', topics: ['Primitive operations on stack and stack applications', 'Infix, postfix, prefix expressions, evaluation & conversion', 'Primitive operations on queues, D-queues, and priority queues'] }]
        },
        {
          id: 'y1s2_ds-u3',
          title: 'UNIT-III — Lists',
          groups: [{ name: 'Linked Lists', topics: ['Introduction to linked lists (sequential and linked)', 'Traversal, insertion, deletion, searching', 'Two-way lists and use of headers'] }]
        },
        {
          id: 'y1s2_ds-u4',
          title: 'UNIT-IV — Trees',
          groups: [{ name: 'Binary Trees & BST', topics: ['Introduction and terminology, traversal of binary trees', 'Recursive algorithms for traversal, insertion, deletion', 'Binary Search Tree'] }]
        },
        {
          id: 'y1s2_ds-u5',
          title: 'UNIT-V — B-Trees, Sorting & Searching',
          groups: [{ name: 'Indexing, Sorting & Searching', topics: ['B-Trees: invention, indexing, creating a B-Tree', 'Sorting: Insertion, selection, merge, heap sort', 'Searching: linear search, binary search, hashing'] }]
        }
      ]
    }
  ]
};

const YEAR_2_SEM_3_SUBJECTS = [
  {
    id: 'java',
    shortName: 'JAVA & Web Design',
    name: '1. JAVA Programming and Dynamic Web Design',
    code: 'BCA301T',
    category: 'Major 08',
    units: [
      {
        id: 'java-u1',
        title: 'UNIT-I',
        groups: [
          {
            name: 'Java Programming',
            topics: ['Data types', 'Control structures', 'Arrays', 'Strings', 'Vector']
          }
        ]
      },
      {
        id: 'java-u2',
        title: 'UNIT-II',
        groups: [
          {
            name: 'Core OOP & Multithreading',
            topics: [
              'Classes',
              'Inheritance',
              'Abstract Class',
              'Interface',
              'Package',
              'Exception Handling',
              'Multithreaded Programming'
            ]
          },
          {
            name: 'Applets, AWT & String Handling',
            topics: [
              'Java Applets',
              'How to Run an Applet',
              'AWT Controls – Button, Label, Combo, List',
              'Event Listeners',
              'Menu Bar',
              'Layout Manager',
              'String Handling (only main functions)'
            ]
          }
        ]
      },
      {
        id: 'java-u3',
        title: 'UNIT-III',
        groups: [
          {
            name: 'Networking',
            topics: ['Datagram Socket', 'TCP/IP based Server Socket', 'Event Handling']
          },
          {
            name: 'JDBC',
            topics: ['Introduction', 'Drivers', 'Establishing Connection', 'Connection Pooling']
          }
        ]
      },
      {
        id: 'java-u4',
        title: 'UNIT-IV',
        groups: [
          {
            name: 'HTML',
            topics: [
              'Use of commenting',
              'Headers',
              'Text styling',
              'Images',
              'Formatting text with <FONT>',
              'Special characters',
              'Horizontal rules',
              'Line breaks',
              'Table',
              'Forms',
              'Image maps',
              '<META> tags',
              '<FRAMESET> tags',
              'File formats including image formats'
            ]
          },
          {
            name: 'Java Servlets',
            topics: [
              'Introduction',
              'HTTP Servlet Basics',
              'The Servlet Lifecycle',
              'Retrieving Information',
              'Sending HTML Information',
              'Session Tracking',
              'Database Connectivity'
            ]
          }
        ]
      },
      {
        id: 'java-u5',
        title: 'UNIT-V',
        groups: [
          {
            name: 'Java Server Pages',
            topics: [
              'Introducing Java Server Pages',
              'JSP Overview',
              'Setting Up the JSP Environment',
              'Generating Dynamic Content',
              'Using Custom Tag Libraries',
              'JSP Standard Tag Library',
              'Processing Input and Output'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'os',
    shortName: 'Operating System',
    name: '2. Operating System',
    code: 'BCA302T',
    category: 'Major 09',
    units: [
      {
        id: 'os-u1',
        title: 'UNIT-I',
        groups: [
          {
            name: 'Introduction',
            topics: [
              'What is an Operating System',
              'Simple Batch Systems',
              'Multi-programmed Batch Systems',
              'Time-Sharing Systems',
              'Personal-Computer Systems',
              'Parallel Systems',
              'Distributed Systems',
              'Real-Time Systems'
            ]
          },
          {
            name: 'Memory Management',
            topics: [
              'Background',
              'Logical versus Physical Address Space',
              'Swapping',
              'Contiguous Allocation',
              'Paging',
              'Segmentation'
            ]
          },
          {
            name: 'Virtual Memory',
            topics: [
              'Demand Paging',
              'Page Replacement',
              'Page-Replacement Algorithms',
              'Performance of Demand Paging',
              'Allocation of Frames',
              'Thrashing',
              'Other Considerations'
            ]
          }
        ]
      },
      {
        id: 'os-u2',
        title: 'UNIT-II',
        groups: [
          {
            name: 'Processes',
            topics: ['Process Concept', 'Process Scheduling', 'Operation on Processes']
          },
          {
            name: 'CPU Scheduling',
            topics: [
              'Basic Concepts',
              'Scheduling Criteria',
              'Scheduling Algorithms',
              'Multiple-Processor Scheduling'
            ]
          },
          {
            name: 'Process Synchronization',
            topics: [
              'Background',
              'The Critical-Section Problem',
              'Synchronization Hardware',
              'Semaphores',
              'Classical Problems of Synchronization'
            ]
          }
        ]
      },
      {
        id: 'os-u3',
        title: 'UNIT-III',
        groups: [
          {
            name: 'Deadlocks',
            topics: [
              'System Model',
              'Deadlock Characterization',
              'Methods for Handling Deadlocks',
              'Deadlock Prevention',
              'Deadlock Avoidance',
              'Deadlock Detection',
              'Recovery from Deadlock'
            ]
          }
        ]
      },
      {
        id: 'os-u4',
        title: 'UNIT-IV',
        groups: [
          {
            name: 'Device Management',
            topics: [
              'Techniques for Device Management',
              'Dedicated Devices',
              'Shared Devices',
              'Virtual Devices',
              'Input or Output Devices',
              'Storage Devices',
              'Buffering'
            ]
          },
          {
            name: 'Secondary Storage Structure',
            topics: [
              'Disk Structure',
              'Disk Scheduling',
              'Disk Management',
              'Swap-Space Management',
              'Disk Reliability'
            ]
          }
        ]
      },
      {
        id: 'os-u5',
        title: 'UNIT-V',
        groups: [
          {
            name: 'Information Management',
            topics: [
              'Introduction',
              'A Simple File System',
              'General Model of a File System',
              'Symbolic File System',
              'Basic File System',
              'Access Control Verification',
              'Logical File System',
              'Physical File System',
              'File-System Interface',
              'File Concept',
              'Access Methods',
              'Directory Structure',
              'Protection',
              'Consistency Semantics'
            ]
          },
          {
            name: 'File-System Implementation',
            topics: ['File-System Structure', 'Allocation Methods', 'Free-Space Management']
          }
        ]
      }
    ]
  },
  {
    id: 'nm',
    shortName: 'Numerical Methods',
    name: '3. Numerical Methods',
    code: 'BCA303',
    category: 'Major 10',
    units: [
      {
        id: 'nm-u1',
        title: 'UNIT-I',
        groups: [
          {
            name: 'Roots of Equations',
            topics: [
              'Bisection Method',
              'False Position Method',
              "Newton's Raphson Method",
              "Rate of Convergence of Newton's Method"
            ]
          }
        ]
      },
      {
        id: 'nm-u2',
        title: 'UNIT-II',
        groups: [
          {
            name: 'Interpolation and Extrapolation',
            topics: [
              'Finite Differences',
              'The Operator E',
              "Newton's Forward Differences",
              "Newton's Backward Differences",
              "Newton's Divided Differences Formula",
              "Lagrange's Interpolation Formula for Unequal Intervals",
              "Gauss's Interpolation Formula",
              'Stirling Formula',
              "Bessel's Formula",
              'Laplace-Everett Formula'
            ]
          }
        ]
      },
      {
        id: 'nm-u3',
        title: 'UNIT-III',
        groups: [
          {
            name: 'Numerical Differentiation',
            topics: ['Numerical Differentiation']
          },
          {
            name: 'Numerical Integration',
            topics: [
              'Introduction',
              'Direct Methods',
              'Maxima and Minima of a Tabulated Function',
              'General Quadratic Formula',
              'Trapezoidal Rule',
              "Simpson's One-Third Rule",
              "Simpson's Three-Eighth Rule"
            ]
          }
        ]
      },
      {
        id: 'nm-u4',
        title: 'UNIT-IV',
        groups: [
          {
            name: 'Solution of Linear Equation',
            topics: ["Gauss's Elimination Method", "Gauss's Siedel Iterative Method"]
          }
        ]
      },
      {
        id: 'nm-u5',
        title: 'UNIT-V',
        groups: [
          {
            name: 'Solution of Differential Equations',
            topics: ["Euler's Method", "Picard's Method", 'Fourth-Order Runge-Kutta Method']
          }
        ]
      }
    ]
  },
  {
    id: 'stats',
    shortName: 'Statistics',
    name: '4. Elements of Statistics',
    code: 'BCA308',
    category: 'Minor 2',
    units: [
      {
        id: 'stats-u1',
        title: 'UNIT-I',
        groups: [
          {
            name: 'Population, Sample and Data Condensation',
            topics: [
              'Definition and Scope of Statistics',
              'Concept of Population and Sample with Illustration',
              'Raw Data',
              'Attributes and Variables',
              'Classification',
              'Frequency Distribution',
              'Cumulative Frequency Distribution'
            ]
          }
        ]
      },
      {
        id: 'stats-u2',
        title: 'UNIT-II',
        groups: [
          {
            name: 'Measures of Central Tendency',
            topics: [
              'Concept of Central Tendency',
              'Requirements of a Good Measure of Central Tendency',
              'Arithmetic Mean',
              'Median',
              'Mode',
              'Harmonic Mean',
              'Geometric Mean for Grouped and Ungrouped Data'
            ]
          }
        ]
      },
      {
        id: 'stats-u3',
        title: 'UNIT-III',
        groups: [
          {
            name: 'Measures of Dispersion',
            topics: [
              'Concept of Dispersion',
              'Absolute and Relative Measure of Dispersion',
              'Range',
              'Variance',
              'Standard Deviation',
              'Coefficient of Variation'
            ]
          }
        ]
      },
      {
        id: 'stats-u4',
        title: 'UNIT-IV',
        groups: [
          {
            name: 'Permutations and Combinations',
            topics: [
              'Permutations of n dissimilar objects taken r at a time',
              'With or without repetitions',
              'nPr = n!/(n-r)! (without proof)',
              'Combinations of r objects taken from n objects',
              'nCr = n!/[r!(n-r)!] (without proof)',
              'Simple Examples',
              'Applications'
            ]
          }
        ]
      },
      {
        id: 'stats-u5',
        title: 'UNIT-V',
        groups: [
          {
            name: 'Probability Theory',
            topics: [
              'Experiments and Random Experiments',
              'Ideas of Deterministic and Non-Deterministic Experiments',
              'Definition of Sample Space',
              'Discrete Sample Space',
              'Events',
              'Types of Events',
              'Union and Intersection of Two or More Events',
              'Mutually Exclusive Events',
              'Complementary Event',
              'Exhaustive Event',
              'Simple Examples',
              'Classical Definition of Probability',
              'Addition Theorem of Probability without Proof',
              'Up to Three Events are Expected',
              'Conditional Probability',
              'Independence of Two Events'
            ]
          },
          {
            name: 'Statistical Quality Control',
            topics: [
              'Introduction',
              'Control Limits',
              'Specification Limits',
              'Tolerance Limits',
              'Process and Product Control'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'web',
    shortName: 'Web Designing',
    name: '5. Web Designing',
    code: '1180101T',
    category: 'Vocational',
    missingNotice: 'Official syllabus has not been provided by the college yet. Topics will be updated once released.',
    units: []
  },
  {
    id: 'hv',
    shortName: 'Human Values & EVS',
    name: '6. Human Values and Environmental Studies',
    code: 'BCA305',
    category: 'AECC 3',
    units: [
      {
        id: 'hv-u1',
        title: 'UNIT-I',
        groups: [
          {
            name: 'Human Values',
            topics: [
              'Introduction',
              'Values',
              'Characteristics',
              'Types',
              'Developing Value System in Indian Organisation',
              'Values in Business Management',
              'Value Based Organisation',
              'Trans-cultural Human Values in Management',
              "Swami Vivekananda's Philosophy of Character Building",
              "Gandhi's Concept of Seven Sins",
              'APJ Abdul Kalam View on Role of Parents and Teachers'
            ]
          },
          {
            name: 'Human Values and Present Practices',
            topics: [
              'Issues: Corruption and Bribe',
              'Privacy Policy in Web and Social Media',
              'Cyber Threats',
              'Online Shopping etc.'
            ]
          }
        ]
      },
      {
        id: 'hv-u2',
        title: 'UNIT-II',
        missingNotice: 'Unit-II details have not been provided in the official syllabus yet.',
        groups: []
      },
      {
        id: 'hv-u3',
        title: 'UNIT-III',
        groups: [
          {
            name: 'Remedies',
            topics: [
              'UK Bribery Act',
              'Introduction to Sustainable Policies and Practices in Indian Economy'
            ]
          },
          {
            name: 'Principles of Ethics',
            topics: ['Principles of Ethics']
          },
          {
            name: 'Secular and Spiritual Values in Management',
            topics: [
              'Introduction',
              'Secular and Spiritual Values',
              'Features',
              'Levels of Value Implementation',
              'Features of Spiritual Values'
            ]
          },
          {
            name: 'Corporate Social Responsibility',
            topics: ['Nature', 'Levels', 'Phases and Models of CSR']
          },
          {
            name: 'Corporate Governance',
            topics: ['Corporate Governance']
          },
          {
            name: 'CSR and Modern Business Tycoons',
            topics: ['Ratan Tata', 'Azim Premji', 'Bill Gates']
          }
        ]
      },
      {
        id: 'hv-u4',
        title: 'UNIT-IV',
        groups: [
          {
            name: 'Holistic Approach in Decision Making',
            topics: [
              'Decision Making',
              'The Decision-Making Process',
              'The Bhagavad Gita: Techniques in Management',
              'Dharma and Holistic Management'
            ]
          },
          {
            name: 'Discussion through Dilemmas',
            topics: [
              'Dilemmas in Marketing and Pharma Organisations',
              'Moving from Public to Private – Monopoly Context',
              'Dilemma of Privatisation',
              'Dilemma on Liberalization',
              'Dilemma on Social Media and Cyber Security',
              'Dilemma on Organic Food',
              'Dilemma on Standardization',
              'Dilemma on Quality Standards'
            ]
          }
        ]
      },
      {
        id: 'hv-u5',
        title: 'UNIT-V',
        groups: [
          {
            name: 'Ecosystem',
            topics: [
              'Concept',
              'Structure & Functions of Ecosystem',
              'Producer',
              'Consumer',
              'Decomposer',
              'Food Web',
              'Food Chain',
              'Energy Flow',
              'Ecological Pyramids'
            ]
          },
          {
            name: 'Conservation of Biodiversity',
            topics: ['In-situ Conservation', 'Ex-situ Conservation of Biodiversity']
          },
          {
            name: 'Other Topics',
            topics: [
              'Role of Individual in Pollution Control',
              'Human Population & Environment',
              'Sustainable Development',
              'India and UN Sustainable Development Goals',
              'Concept of Circular Economy and Entrepreneurship'
            ]
          }
        ]
      },
      {
        id: 'hv-u6',
        title: 'UNIT-VI',
        groups: [
          {
            name: 'Environmental Laws',
            topics: [
              'International Advancements in Environmental Conservation',
              'Role of National Green Tribunal',
              'Air Quality Index',
              'Importance of Indian Traditional Knowledge on Environment',
              'Bio Assessment of Environmental',
              'Quality Environmental Management System',
              'Environmental Impact Assessment',
              'Environmental Audit'
            ]
          }
        ]
      }
    ]
  }
];

const BCOM_1_SEM_1_SUBJECTS = [
  {
    id: 'bcom_bom',
    shortName: 'Business Org & Mgmt',
    name: '1. Business Organization and Management',
    code: 'DSC-1',
    category: '4 Credits',
    units: [
      {
        id: 'bcom_bom-u1',
        title: 'Unit I — Introduction',
        groups: [
          {
            name: 'Lesson 1: Management: An Overview',
            topics: [
              '1.2 Introduction',
              '1.3 Evolution of Management (Classical, Neoclassical & Modern Era Theories)',
              '1.4 Principles of Management',
              '1.5 Nature of Management',
              '1.6 Characteristics of Management',
              '1.7 Levels of Management',
              '1.8 Purpose of Management',
              '1.9 Significance of Management',
              '1.10 Functions of Management',
              "1.11 Saint Kabir's Model of Managerial Competencies"
            ]
          },
          {
            name: 'Lesson 2: Organizations',
            topics: [
              '2.2 Introduction: Organisation',
              "2.3 Stakeholder's Outlook about Organisation (Entrepreneur, Employees, Community, Consumers)",
              '2.4 Scope of Organisation',
              '2.5 Forms of Organisation',
              '2.6 Business Formats (Brick and Mortar, Brick and Click, Click)',
              '2.7 Difference between Brick & Mortar, Brick & Click and Click Organisation',
              '2.8 E-Commerce (Types, Benefits, Drawbacks)',
              '2.9 Franchising (Channels, Levels, Location, Benefits, Drawbacks)',
              '2.10 Outsourcing (Classification, Benefits, Disadvantages)',
              '2.11 Difference between Organisation and Management'
            ]
          }
        ]
      },
      {
        id: 'bcom_bom-u2',
        title: 'Unit II — Business Environment and Entrepreneurship',
        groups: [
          {
            name: 'Lesson 3: Business Environment',
            topics: [
              '3.2 Introduction: Business Environment',
              '3.3 Characteristics of Business Environment',
              '3.4 Components of Business Environment',
              '3.5 Business Friendly Environment',
              '3.6 Elements of Business Friendly Environment',
              '3.7 Ethics in Business',
              '3.8 The Importance of Business Ethics',
              '3.9 Principles of Business Ethics',
              '3.10 Steps to Develop Business Ethics in a Company',
              '3.11 Social Responsibility in Business',
              '3.12 Reasons for Corporate Social Responsibility',
              '3.13 Companies Act 2013: The CSR Legislations',
              '3.14 Properties of Corporate Social Responsibility',
              '3.15 Social Responsibility Components'
            ]
          },
          {
            name: 'Lesson 4: Entrepreneurship',
            topics: [
              '4.2 Introduction: Entrepreneurship',
              '4.3 The Role of Entrepreneurs',
              '4.4 Competencies for Entrepreneurs',
              '4.5 Functions of an Entrepreneur',
              '4.6 Types of Entrepreneurship',
              '4.7 The Importance of Entrepreneurship',
              '4.8 Entrepreneurship Process',
              '4.9 Social Entrepreneurship',
              '4.10 Features of Social Entrepreneurship',
              '4.11 Qualities of Social Entrepreneurship',
              '4.12 Social Entrepreneurship Process',
              '4.13 Micro, Small and Medium Enterprises (MSMEs)',
              "4.14 India's MSME Industry",
              '4.15 Investments in the MSMEs',
              '4.16 Major MSME Support Strategies'
            ]
          }
        ]
      },
      {
        id: 'bcom_bom-u3',
        title: 'Unit III — Planning and Organizing',
        groups: [
          {
            name: 'Lesson 5: Planning',
            topics: [
              '5.2 Introduction: Planning',
              '5.3 Types of Planning',
              '5.4 Importance of Planning',
              '5.5 Features of Planning',
              '5.6 Goals of Planning',
              '5.7 Planning Restrictions',
              '5.8 Procedure for the Planning Function',
              '5.9 External Planning Limitations',
              '5.10 Strategic Planning',
              '5.11 Operational Planning',
              '5.12 Characteristics of Operational Planning',
              '5.13 Decision-Making',
              '5.14 Decision-Making Models',
              '5.15 Decision-Making Techniques',
              '5.16 Qualitative Decision-Making Techniques'
            ]
          },
          {
            name: 'Lesson 6: Organizing',
            topics: [
              '6.2 Introduction',
              '6.3 Features of Organising',
              '6.4 Elements of Organising',
              '6.5 Importance of Organising',
              '6.6 Process of Organising',
              '6.7 Principles of Organising',
              '6.8 Organisation',
              '6.9 Organisational Process',
              '6.10 Structure of Organisation',
              '6.11 Virtual Organisation',
              '6.12 Types of Virtual Organisation',
              '6.13 Foundations of Organisational Structure',
              '6.14 Departmentation',
              '6.15 Configuration'
            ]
          }
        ]
      },
      {
        id: 'bcom_bom-u4',
        title: 'Unit IV — Directing and Controlling',
        groups: [
          {
            name: 'Lesson 7: Motivation',
            topics: [
              '7.2 Introduction',
              '7.3 Factors Essential for Effective Motivation',
              '7.4 Features of Motivation',
              '7.5 Significance of Motivation',
              '7.6 Theories of Motivation',
              '7.7 Rewards',
              '7.8 The Efficacy of Rewards',
              '7.9 Organisational Incentive System',
              '7.10 Incentive-Based Motivation',
              '7.11 Distinction between Reward and Incentives',
              '7.12 Types of Incentives'
            ]
          },
          {
            name: 'Lesson 8: Leadership, Communication and Control',
            topics: [
              '8.2 Introduction: Leadership',
              '8.3 Significance of Leadership',
              '8.4 Features of Leadership',
              '8.5 Leadership Styles',
              '8.6 Qualities of a Leader',
              '8.7 Leadership across the Organisation',
              '8.8 Practices for Developing Leadership',
              '8.9 Relationship among Leadership and Followership',
              '8.10 Importance of Good Followership',
              '8.11 Qualities of a Good Follower',
              '8.12 Types of Follower',
              '8.13 Communication',
              '8.14 Features of Communication',
              '8.15 Components of Communication',
              '8.16 Process of Communication',
              '8.17 Types of Communication',
              '8.18 Qualities of a Good Communicator',
              '8.19 Goals of Communication Effectiveness',
              '8.20 Factors Influencing Communication Effectiveness',
              '8.21 Controlling',
              '8.22 Features of Controlling',
              '8.23 Process of Controlling',
              '8.24 Kinds of Control',
              '8.25 Benefits of Controlling',
              '8.26 Drawbacks of Controlling',
              '8.27 Types of Control Mechanism'
            ]
          }
        ]
      },
      {
        id: 'bcom_bom-u5',
        title: 'Unit V — Indian Ethos and Contemporary Issues in Management',
        groups: [
          {
            name: 'Lesson 9: Indian Ethos in Management',
            topics: [
              '9.2 Introduction',
              '9.3 Nature of Ethics',
              '9.4 Benefits of Ethics',
              '9.5 Aims of Ethics',
              '9.6 Principles of Ethics',
              '9.7 Sources of Ethics',
              '9.8 Theories of Ethics',
              '9.9 Indian Culture and Ethics',
              '9.10 Indian Ethos in Management (Bhagwad Gita, Lord Ganesha, Ramayana, Lord Hanuman, Saint Kabir, Ethical Leadership: Adi Godrej)',
              '9.11 Holistic Management',
              '9.12 Features of Holistic Management',
              '9.13 Benefits of Holistic Management'
            ]
          },
          {
            name: 'Lesson 10: Business Organization and Management: Recent Developments',
            topics: [
              '10.2 Business Process Reengineering (BPR) (Principles, Process, Benefits, Drawbacks)',
              '10.3 Learning Organisations (Features, Advantages, Elements, Limitations)',
              '10.4 Six Sigma (Objectives, Benefits, Principles, DMAIC Life Cycle Model, Role)',
              '10.5 Supply Chain Management (Features, Principles, Functions, Components)'
            ]
          },
          {
            name: 'Lesson 11: Emerging Concepts in Management',
            topics: [
              '11.2 Introduction: Diversity at Workplace',
              '11.3 The Case for Workplace Diversity (Advantages, Disadvantages)',
              '11.4 Workplace Diversity and Inclusion',
              '11.5 Workforce Inclusion at Workplace',
              '11.6 Work-Life Balance',
              '11.7 The Case of Work-Life Balance (Negative Consequences)',
              '11.8 Workplace Strategies for Improving Work-Life Balance (Advantages, Disadvantages)',
              '11.9 Freelancing (Benefits, Drawbacks)',
              '11.10 Internet and Freelance at Work',
              '11.11 Difference between Freelancing and Working from Home',
              '11.12 Flexi Time (Benefits, Drawbacks)',
              '11.13 Work from Home',
              '11.14 Characteristics of Work from Home (Advantages, Disadvantages)',
              '11.15 Co-Sharing / Co-Working (Benefits, Drawbacks)'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bcom_law',
    shortName: 'Business Laws',
    name: '2. Business Laws',
    code: 'DSC-2',
    category: '4 Credits',
    units: [
      {
        id: 'bcom_law-u1',
        title: 'Unit I — Indian Contract Act, 1872',
        groups: [
          {
            name: 'Lesson 1: Indian Contract Act, 1972 (1872)',
            topics: [
              '1.2 Introduction',
              '1.3 Application of The English Law',
              '1.4 Meaning and Nature of Contract (Requirements, Essential Elements, Kinds of Contracts)',
              '1.5 Offer and Acceptance (Determination, Essentials, Tender, Cross Offers, Acceptance, Communication & Revocation, Modes of Revocation/Lapse)',
              "1.6 Capacity of Parties (Disqualification by Infancy, Minor's Agreement, Disqualification by Insanity)",
              '1.7 Consideration (Definition, Essential Elements, When No Consideration is Necessary, Stranger to Contract)',
              '1.8 Lawful Consideration or Objects',
              '1.9 Free Consent (Coercion, Undue Influence, Distinction)',
              '1.10 Fraud and Misrepresentation (Fraud, Misrepresentation, Distinction)',
              '1.11 Void Agreement (Void Agreement vs Void Contract, Illegal vs Opposed to Public Policy, Mistake of Law, Wager, Collateral Transaction, Contingent Contract, Wagering vs Contingent)'
            ]
          }
        ]
      },
      {
        id: 'bcom_law-u2',
        title: 'Unit II — Discharge of Contract and Remedies for Breach',
        groups: [
          {
            name: 'Lesson 2: Discharge of Contracts',
            topics: [
              '2.2 Introduction',
              '2.3 Discharge of Contract (Agreement, Performance, Lapse of Time, Operation of Law, Material Alteration, Subsequent Impossibility, Breach)',
              '2.4 Remedies for Breach of Contract (Rescission, Damages, Quantum Meruit, Specific Performance, Injunction)'
            ]
          },
          {
            name: 'Lesson 3: Contingent Contract and Quasi Contract',
            topics: [
              '3.2 Introduction',
              '3.3 Contingent Contracts (Introduction, Characteristics, Rules)',
              '3.4 Quasi Contracts (Introduction, Quasi-Contractual Obligations Sec. 68–72)'
            ]
          }
        ]
      },
      {
        id: 'bcom_law-u3',
        title: 'Unit III — Introduction to Special Contract',
        groups: [
          {
            name: 'Lesson 4: Indemnity, Guarantee, Bailment, Pledge & Agency',
            topics: [
              '4.2 Introduction',
              "4.3 Contract of Indemnity (Commencement of Indemnifier's Liability, Rights of Indemnity-Holder)",
              "4.4 Contract of Guarantee (Definition, Essentials, Invalid Guarantee, Indemnity vs Guarantee, Kinds, Revocation, Surety's Liability, Rights of Surety, Co-Sureties Sec. 147, Discharge)",
              '4.5 Contract of Bailment (Definition, Characteristics, Rights & Duties of Bailor & Bailee, Third Parties, Finder of Goods, Lien)',
              '4.6 Contract of Pledge (Definition, Rights & Duties of Pawner & Pawnee, Termination of Bailment)',
              '4.7 Contract of Agency (Definition, Creation, Extent & Delegation of Authority Sec. 186–195, Third Persons, Personal Liability, Rights & Duties, Termination)'
            ]
          }
        ]
      },
      {
        id: 'bcom_law-u4',
        title: 'Unit IV — The Sale of Goods Act, 1930',
        groups: [
          {
            name: 'Lesson 5: The Sale of Goods Act 1930',
            topics: [
              '5.2 Introduction',
              '5.3 Fundamental Concepts (Goods, Kinds of Goods, Effect of Perishing of Goods)',
              '5.4 Contract of Sale',
              '5.5 Sale Distinguished from Other Transactions (Hire Purchase, Work & Labour, Conditions & Warranties)',
              '5.6 Implied Conditions and Warranties (Implied Warranties Sec. 14, Doctrine of Caveat Emptor)',
              '5.7 Essentials of a Contract of Sale of Goods'
            ]
          },
          {
            name: 'Lesson 6: Transfer of Property in Contracts of Sale of Goods',
            topics: [
              '6.2 Introduction',
              '6.3 Transfer of Property (Specific & Ascertained Goods, Appropriation of Goods, Transfer of Title)',
              '6.4 Sale by Non-Owners',
              '6.5 Reservation of Right of Disposal by Seller',
              '6.6 Rights of Unpaid Seller (Against Goods, Against the Buyer Personally)'
            ]
          }
        ]
      },
      {
        id: 'bcom_law-u5',
        title: 'Unit V — The Limited Liability Partnership Act, 2008',
        groups: [
          {
            name: 'Lesson 7: Meaning of Limited Liability Partnership',
            topics: [
              '7.2 Introduction',
              '7.3 Meaning of LLP',
              '7.4 Administration and Amendments in the Act',
              '7.5 Features of LLP',
              '7.6 LLP Agreement (Contents, Advantages, Disadvantages)',
              '7.7 Difference between Partnership, Company and LLP',
              '7.8 Incorporation of LLP (Sec. 11)',
              '7.9 Registered Office of LLP (Sec. 13)',
              '7.10 Provisions Relating to Name of LLP and Changes Therein (Sec. 15–21)'
            ]
          },
          {
            name: 'Lesson 8: Partners, Their Relations and Liabilities in a LLP',
            topics: [
              '8.2 Introduction',
              '8.3 Who Can Be Partners of LLP (Qualifications, Disqualification Sec. 5)',
              '8.4 Minimum and Maximum Number of Partners',
              '8.5 Designated Partners (Appointment, DPIN, Disqualifications)',
              '8.6 Liabilities of Designated Partners Sec. 8 (Changes, Relations, Punishment)',
              '8.7 Termination of Partnership Interest (Termination, Obligations of Former Partner)',
              '8.8 Registration of Changes in Partners',
              '8.9 Partner as Agent of LLP',
              "8.10 Extent of Liability of LLP (Limits, Partners' Liability, Holding Out, Unlimited Liability in Fraud)",
              '8.11 Whistle Blowing'
            ]
          },
          {
            name: 'Lesson 9: Financial Disclosure and Winding Up of LLP',
            topics: [
              '9.2 Introduction',
              '9.3 Meaning of Financial Disclosures of LLP (Books of Account, Annual Return, Other Compliances)',
              '9.4 Taxation of LLP',
              '9.5 Conversion into LLP (Partnership Firm, Private Company, Unlisted Public Company)',
              '9.6 Effects of Registration of Conversion',
              '9.7 Winding Up of LLP (Meaning, Modes)',
              '9.8 Voluntary Winding Up (Steps Involved, Effect of Liquidation)',
              '9.9 Compulsory Winding Up by the Tribunal (Steps)',
              '9.10 Liquidator'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bcom_fa',
    shortName: 'Financial Accounting',
    name: '3. Financial Accounting',
    code: 'DSC-3',
    category: '4 Credits',
    units: [
      {
        id: 'bcom_fa-u1',
        title: 'Unit I — Theoretical Framework and Accounting Process',
        groups: [
          {
            name: 'Lesson 1: Accounting: Its Concepts and Conventions',
            topics: [
              '1.2 Introduction',
              '1.3 Accounting as an Information System (Functions, Advantages, Limitations, Users, Role of AI & Data Analytics)',
              '1.4 Branches of Accounting',
              '1.5 Basis of Accounting',
              '1.6 Accounting Concepts',
              '1.7 Essential Features of Accounting Principles',
              '1.8 Accounting Conventions'
            ]
          },
          {
            name: 'Lesson 2: Accounting Standards',
            topics: [
              '2.2 Introduction',
              '2.3 Utility of Accounting Standards',
              '2.4 Accounting Standards in India',
              '2.5 Procedure of Preparing Accounting Standards',
              '2.6 Propagation of Accounting Standards',
              '2.7 Preface to the Statements of Accounting Standards (ASB Formation, Scope & Functions, Audited Financial Statements, Compliance)'
            ]
          },
          {
            name: 'Lesson 3: Accounting Process',
            topics: [
              '3.2 Introduction',
              '3.3 Meaning of Accounting Process',
              '3.4 Details Contained in Subsidiary Books',
              '3.5 Purchase Book',
              '3.6 Sales Book',
              '3.7 Purchase Return Book',
              '3.8 Sales Return Book',
              '3.9 Cash Book (and Bills Receivable)',
              '3.10 Cash Book (Cash and Discount Columns)',
              '3.11 Triple Column Cash Book',
              '3.12 Petty Cash Book',
              '3.13 Trial Balance'
            ]
          }
        ]
      },
      {
        id: 'bcom_fa-u2',
        title: 'Unit II — Business Income, PPE & Valuation of Inventory',
        groups: [
          {
            name: 'Lesson 4: Business Income, AS-10 & Inventory',
            topics: [
              '4.2 Introduction',
              '4.3 Business Income',
              '4.4 AS-10 Property, Plant and Equipment',
              '4.5 Meaning of Inventory',
              '4.6 Significance of Inventory Valuation',
              '4.7 Inventory Record Systems – Periodic and Perpetual',
              '4.8 Inventories Taking',
              '4.9 Methods of Inventory Valuation – Introduction of FIFO, LIFO and Weighted Average'
            ]
          },
          {
            name: 'Lesson 5: Inventory Management',
            topics: [
              '5.2 Introduction',
              '5.3 Methods of Inventory Valuation – FIFO Method',
              '5.4 FIFO Method – Periodic FIFO and Perpetual FIFO',
              '5.5 LIFO Method – Periodic LIFO and Perpetual LIFO',
              '5.6 Weighted Average Method – Periodic Average and Perpetual Average',
              '5.7 Miscellaneous / Practical Problems'
            ]
          }
        ]
      },
      {
        id: 'bcom_fa-u3',
        title: 'Unit III — Financial Statements of Sole Proprietorship & NPOs',
        groups: [
          {
            name: 'Lesson 6: Accounts from Incomplete Records: Single Entry System',
            topics: [
              '6.2 Introduction',
              '6.3 Meaning and Definition of Single Entry System and Disadvantages',
              '6.4 How to Ascertain Capital',
              '6.5 Conversion into Double Entry',
              '6.6 Checking Waste Book for Unrecorded Transactions',
              '6.7 Preparation of Trading and P&L A/c & Balance Sheet from Single Entry Records'
            ]
          },
          {
            name: 'Lesson 7: Final Accounts of Not-for-Profit Organizations',
            topics: [
              '7.2 Introduction',
              '7.3 Meaning of Final Accounts of Not-for-Profit Organisation',
              '7.4 Receipt and Payment Account',
              '7.5 Difference between Receipts & Payments A/c and Income & Expenditure A/c',
              '7.6 Steps to Prepare Income and Expenditure A/c from Receipts and Payments A/c'
            ]
          }
        ]
      },
      {
        id: 'bcom_fa-u4',
        title: 'Unit IV — Accounting for Inland Branches, Departments and Leases',
        groups: [
          {
            name: 'Lesson 8: Accounting for Branches and Departments',
            topics: [
              '8.2 Introduction',
              '8.3 Meaning of Branch',
              '8.4 Types of Branches',
              '8.5 Accounting for Dependent Branch',
              '8.6 Goods Returned and Cash Remitted by Branch Customers Directly to Head Office',
              '8.7 Goods Sent to Another Branch and Goods Received from Another Branch',
              '8.8 When Goods Are Sent to Branch at Cost Plus Profit',
              '8.9 Stock and Debtor System',
              '8.10 Department Accounting'
            ]
          },
          {
            name: 'Lesson 9: Lease Transactions: Concept & Classification',
            topics: [
              '9.2 Introduction',
              '9.3 Meaning of Lease and its Accounting Standard',
              '9.4 Features, Advantages and Disadvantages of Lease',
              '9.5 Important Terms Used in Lease Agreement',
              '9.6 Classification of Lease (Finance Lease and Operating Lease)',
              '9.7 Difference between Operating and Financing Lease',
              '9.8 Practical (Classification & MLP)',
              '9.9 Accounting Treatment of Finance Lease',
              '9.10 Accounting Treatment of Operating Lease',
              '9.11 Accounting for Sale and Lease Back',
              '9.12 Ind AS-116 Lease and AS-19'
            ]
          }
        ]
      },
      {
        id: 'bcom_fa-u5',
        title: 'Unit V — Computerized Accounting System',
        groups: [
          {
            name: 'Lesson 10: Computerized Accounting System',
            topics: [
              '10.2 Introduction',
              '10.3 Objectives of Computerized Accounting System',
              '10.4 Creating a Company',
              '10.5 Short Cut Keys Used at Gateways of Tally Related to Company/Companies',
              '10.6 Accounting Features (General, Outstanding, Cost/Profit Centres, Invoicing, Budget & Scenario, Banking, Other)',
              '10.7 General Configurations Used in Tally (Country, Naming, Dates, Numbers, Table, Import/Export, Other)',
              '10.8 Numeric Symbol',
              '10.9 Accounts / Inventories (Master Configuration, Accounts Master, Inventory Masters)',
              '10.10 Ledgers and their Heads',
              '10.11 Creating Groups'
            ]
          },
          {
            name: 'Lesson 11: Groups and Ledgers',
            topics: [
              '11.2 Introduction',
              '11.3 Reserved Groups that Go into Balance Sheet',
              '11.4 Ledger Creation within Groups (Multiple Ledgers, Buttons on Multiple Ledger Screen)',
              '11.5 Groups Formation, Types of Groups and Group Formation under Inventory Info',
              '11.6 Vouchers (Types of Vouchers)',
              '11.7 Conversion of Voucher from One Type to Another'
            ]
          },
          {
            name: 'Lesson 12: Trial Balance, Cash Flow Statement and Reports',
            topics: [
              '12.2 Introduction',
              '12.3 Generating Reports',
              '12.4 Trial Balance',
              '12.5 Cash Flow Statement',
              '12.6 Cash Flow in Tally ERP.9',
              '12.7 Fund Flow Statement',
              '12.8 Selecting and Shutting a Company',
              '12.9 Backup and Restore of Data of a Company'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bcom_evs',
    shortName: 'Environmental Studies',
    name: '4. Environmental Studies',
    code: 'Core Module',
    category: 'Compulsory',
    units: [
      {
        id: 'bcom_evs-u1',
        title: 'Unit 1 — Introduction to Environmental Studies (2 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'Multidisciplinary nature of environmental studies',
              'Scope and importance',
              'Need for public awareness'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u2',
        title: 'Unit 2 — Ecosystems (6 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'What is an ecosystem? Structure and function of ecosystem',
              'Energy flow in an ecosystem: food chains, food webs and ecological succession',
              'Case studies: Forest, Grassland, Desert, and Aquatic ecosystems (ponds, streams, lakes, rivers, oceans, estuaries)'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u3',
        title: 'Unit 3 — Natural Resources: Renewable and Non-renewable Resources (8 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'Land resources and landuse change; Land degradation, soil erosion and desertification',
              'Deforestation: Causes and impacts due to mining, dam building on environment, forests, biodiversity and tribal populations',
              'Water: Use and over-exploitation of surface and ground water, floods, droughts, conflicts over water (international & inter-state)',
              'Energy resources: Renewable and non-renewable energy sources, alternate energy sources, growing energy needs, case studies'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u4',
        title: 'Unit 4 — Biodiversity and Conservation (8 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'Levels of biological diversity: genetic, species and ecosystem diversity',
              'Biogeographic zones of India; Biodiversity patterns and global biodiversity hot spots',
              'India as a mega-biodiversity nation; Endangered and endemic species of India',
              'Threats to biodiversity: Habitat loss, poaching of wildlife, man-wildlife conflicts, biological invasions',
              'Conservation of biodiversity: In-situ and Ex-situ conservation of biodiversity',
              'Ecosystem and biodiversity services: Ecological, economic, social, ethical, aesthetic and Informational value'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u5',
        title: 'Unit 5 — Environmental Pollution (8 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'Environmental pollution: types, causes, effects and controls (Air, water, soil and noise pollution)',
              'Nuclear hazards and human health risks',
              'Solid waste management: Control measures of urban and industrial waste',
              'Pollution case studies'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u6',
        title: 'Unit 6 — Environmental Policies & Practices (7 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'Sustainability and sustainable development',
              'Climate change, global warming, ozone layer depletion, acid rain and impacts on human communities and agriculture',
              'Environment Laws: Environment Protection Act, Air Act, Water Act, Wildlife Protection Act, Forest Conservation Act',
              'Nature reserves, tribal populations and rights, and human-wildlife conflicts in Indian context'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u7',
        title: 'Unit 7 — Human Communities and the Environment (6 Lectures)',
        groups: [
          {
            name: 'Core Topics',
            topics: [
              'Human population growth: Impacts on environment, human health and welfare',
              'Resettlement and rehabilitation of project affected persons; case studies',
              'Disaster management: floods, earthquake, cyclones and landslides',
              'Environmental movements: Chipko, Silent Valley, Bishnois of Rajasthan',
              'Environmental ethics: Role of Indian and other religions and cultures in environmental conservation',
              'Environmental communication and public awareness, case studies (e.g., CNG vehicles in Delhi)'
            ]
          }
        ]
      },
      {
        id: 'bcom_evs-u8',
        title: 'Unit 8 — Field Work (Equal to 5 Lectures)',
        groups: [
          {
            name: 'Field Activities',
            topics: [
              'Visit to an area to document environmental assets: river / forest / flora / fauna, etc.',
              'Visit to a local polluted site – Urban / Rural / Industrial / Agricultural',
              'Study of common plants, insects, birds and basic principles of identification',
              'Study of simple ecosystems – pond, river, Delhi Ridge, etc.'
            ]
          }
        ]
      }
    ]
  }
];


// Official RMLAU 2026-27 NEP Metadata (Marks, Credits, L-T-P, Books, COs)
const OFFICIAL_SUBJECT_META = {
  y1s1_pst: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '3-1-0',
    cos: [
      'CO1: Understand problem-solving principles and algorithmic thinking.',
      'CO2: Apply structured programming constructs and representations.',
      'CO3: Develop C programs using control structures and functions.',
      'CO4: Analyze numerical/array/matrix problems using algorithms.',
      'CO5: Demonstrate professional and ethical programming practices.'
    ],
    books: [
      'Venkatesh, Nagaraju Y — Practical C Programming for Problem Solving, Khanna Book Publishing, 2024',
      'AICTE — Programming for Problem Solving (with Lab Manual), Khanna Book Publishing, 2024',
      'Harvey Deitel & Paul Deitel — C How to Program, 9th Ed., Pearson India',
      'R.G. Dromey — How to Solve It by Computer'
    ]
  },
  y1s1_csa: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '4-0-0',
    cos: [
      'CO1: Understand fundamentals of computer architecture, organization, and components.',
      'CO2: Apply addressing modes, instruction formats, and micro-operations in problem solving.',
      'CO3: Analyze memory hierarchy, I/O organization, and CPU design concepts.',
      'CO4: Evaluate performance based on control unit design, pipelining, and RISC/CISC features.',
      'CO5: Demonstrate professional skills in interpreting computer hardware standards and tools.'
    ],
    books: [
      'M. Morris Mano — Computer System Architecture, Pearson Education',
      'M. Morris Mano — Digital Design, Pearson Education Asia',
      'William Stallings — Computer Organization and Architecture, 8th Ed., PHI'
    ]
  },
  y1s1_hist: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 2, ltp: '2-0-0',
    cos: [
      'CO1: Understand ancient India contribution to mathematics, astronomy, medicine, and technology.',
      'CO2: Demonstrate knowledge of traditional scientific methods and cultural development.',
      'CO3: Analyze historical evidence of scientific growth in ancient civilizations.',
      'CO4: Interpret evolution of Indian innovations and their modern relevance.',
      'CO5: Develop appreciation of ethical, cultural, and intellectual heritage of India.'
    ],
    books: [
      'K.T.M. Hegde — An Introduction to Ancient Indian Metallurgy',
      'D.M. Bose et al. — Concise History of Science in India',
      'Satya Prakash — Prachin Bharat Mein Rasayan Ka Vikas (Hindi)'
    ]
  },
  y1s1_math: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 6, ltp: '6-0-0',
    cos: [
      'CO1: Understand foundational math concepts: sets, relations, functions, and logic.',
      'CO2: Apply matrix algebra, differentiation, and integration for computational problems.',
      'CO3: Analyze discrete structures and mathematical modeling used in computer science.',
      'CO4: Solve real-world problems using mathematical reasoning and quantitative techniques.',
      'CO5: Demonstrate accuracy, logical reasoning, and ethical mathematical practices.'
    ],
    books: [
      'B.S. Grewal — Elementary Engineering Mathematics',
      'H.K. Dass — Advanced Engineering Mathematics, S. Chand',
      'Shanti Narayan — Differential Calculus & Integral Calculus, S. Chand'
    ]
  },
  y1s1_ict: { marks: { ext: 60, int: 40, total: 100 }, credits: 3, ltp: '2-0-2' },
  y1s1_firstaid: { marks: { ext: 75, int: 25, total: 100 }, credits: 2, ltp: '2-0-0' },
  y1s2_cpp: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '4-0-0',
    cos: [
      'CO1: Understand fundamental concepts of Object Oriented Programming Using C++.',
      'CO2: Apply OOP principles in C++ to solve computational problems.',
      'CO3: Analyze and evaluate inheritance, polymorphism, and templates in C++.',
      'CO4: Develop solutions using C++ files, streams, and exception handling.',
      'CO5: Demonstrate professional skills and ethical considerations in C++ applications.'
    ],
    books: [
      'A.R. Venugopal, Rajkumar, T. Ravishanker — Mastering C++, TMH',
      'S.B. Lippman & J. Lajoie — C++ Primer, Addison Wesley',
      'Robert Lafore — Object Oriented Programming using C++, Galgotia',
      'D. Parsons — Object Oriented Programming using C++, BPB'
    ]
  },
  y1s2_ds: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '4-0-0',
    cos: [
      'CO1: Understand fundamental concepts of Data Structures.',
      'CO2: Apply arrays, stacks, queues, and linked lists to solve computational problems.',
      'CO3: Analyze trees, BST, B-Trees, sorting, and searching techniques.',
      'CO4: Develop efficient algorithmic solutions using appropriate data structures.',
      'CO5: Demonstrate professional skills in Data Structure implementations.'
    ],
    books: [
      'E. Horowitz & S. Sahni — Fundamentals of Data Structures, Galgotia',
      'R.S. Salaria — Data Structures & Algorithms, Khanna Publishing',
      'Y. Langsam et al. — Data Structures using C and C++, PHI'
    ]
  },
  java: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '4-0-0',
    cos: [
      'CO1: Understand fundamental concepts of Java Programming & Dynamic Web Design.',
      'CO2: Apply OOP, multithreading, networking, and JDBC to solve problems.',
      'CO3: Develop web applications using HTML, Servlets, and JSP.'
    ],
    books: [
      'Patrick Naughton & Herbert Schildt — Java 2: The Complete Reference, TMH',
      'Jason Hunter — Java Servlet Programming, O Reilly',
      'Hans Bergsten — JavaServer Pages, O Reilly'
    ]
  },
  os: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '4-0-0',
    cos: [
      'CO1: Understand Operating System concepts, memory management, and virtual memory.',
      'CO2: Analyze CPU scheduling, process synchronization, and deadlocks.',
      'CO3: Evaluate device management, disk scheduling, and file system implementation.'
    ],
    books: [
      'Silberschatz & Galvin — Operating System Concepts, Pearson',
      'Andrew S. Tanenbaum — Operating Systems, PHI',
      'Madnick E. & Donovan J. — Operating Systems, TMH'
    ]
  },
  nm: { marks: { ext: 75, int: 25, total: 100 }, credits: 4, ltp: '4-0-0' },
  stats: {
    marks: { ext: 75, int: 25, total: 100 }, credits: 6, ltp: '6-0-0',
    books: [
      'S.C. Gupta — Fundamentals of Statistics, Sultan Chand & Sons',
      'D.N. Elhance — Fundamentals of Statistics, Kitab Mahal',
      'D.C. Montgomery — Statistical Quality Control, Wiley'
    ]
  },
  web: { marks: { ext: 60, int: 40, total: 100 }, credits: 3, ltp: '2-0-2' },
  hv: { marks: { ext: 75, int: 25, total: 100 }, credits: 2, ltp: '2-0-0' }
};

function enrichBuiltInSubjects() {
  const applyMeta = (arr) => (arr || []).forEach((s) => {
    const m = OFFICIAL_SUBJECT_META[s.id];
    if (m) {
      if (!s.marks && m.marks) s.marks = m.marks;
      if (!s.credits && m.credits) s.credits = m.credits;
      if (!s.ltp && m.ltp) s.ltp = m.ltp;
      if (!s.cos && m.cos) s.cos = m.cos;
      if (!s.books && m.books) s.books = m.books;
    }
  });
  applyMeta(YEAR_1_SEM_1_SUBJECTS);
  applyMeta(YEAR_1_SEM_2_RESERVE.subjects);
  applyMeta(YEAR_2_SEM_3_SUBJECTS);
}

// Add Official Practical Lab to Sem I
YEAR_1_SEM_1_SUBJECTS.push({
  id: 'y1s1_pst_lab',
  shortName: 'C Programming Lab',
  name: '7. Practical Lab for Problem Solving Techniques',
  code: 'F0160701P',
  category: 'CC 01 Lab',
  isLab: true,
  marks: { ext: 0, int: 0, total: 50 },
  credits: 2,
  ltp: '0-0-4',
  units: [
    {
      id: 'y1s1_pst_lab-u1',
      title: 'Lab Preparation & Practical Checklist',
      groups: [
        {
          name: 'Core C Programs & Execution',
          topics: [
            'Basic I/O, Operators & Control Statements (if-else, switch)',
            'Loop Programs (Prime, Palindrome, Armstrong, Factorial, Base Conversion)',
            'Functions & Recursion Programs',
            '1D / 2D Arrays, Matrix Operations, Searching & Sorting',
            'String Manipulation Programs'
          ]
        },
        {
          name: 'File & Viva Readiness',
          topics: [
            'Practical File Written & Checked',
            'Viva Revision Completed'
          ]
        }
      ]
    }
  ]
});

// Add Missing Official Subjects & Labs to Sem II (1st Year)
YEAR_1_SEM_2_RESERVE.subjects.push(
  {
    id: 'y1s2_cpp_lab',
    shortName: 'C++ Practical Lab',
    name: '3. Practical Lab for OOP Using C++',
    code: 'F0260701P',
    category: 'CC I Lab',
    isLab: true,
    marks: { ext: 0, int: 0, total: 50 },
    credits: 2,
    ltp: '0-0-4',
    units: [
      {
        id: 'y1s2_cpp_lab-u1',
        title: 'Lab Programs & File Checklist',
        groups: [
          {
            name: 'C++ Lab Experiments',
            topics: [
              'Classes, Objects, Constructors & Destructors',
              'Single, Multilevel & Multiple Inheritance',
              'Function Overloading, Operator Overloading & Runtime Polymorphism',
              'Templates (Generic Functions & Classes)',
              'File Handling & Exception Handling in C++',
              'Practical File Checked & Viva Ready'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'y1s2_ds_lab',
    shortName: 'Data Structure Lab',
    name: '4. Practical Lab for Data Structure',
    code: 'F0260702P',
    category: 'CC II Lab',
    isLab: true,
    marks: { ext: 0, int: 0, total: 50 },
    credits: 2,
    ltp: '0-0-4',
    units: [
      {
        id: 'y1s2_ds_lab-u1',
        title: 'Lab Programs & File Checklist',
        groups: [
          {
            name: 'Data Structure Lab Experiments',
            topics: [
              'Array & Sparse Matrix Operations',
              'Stack Implementation & Infix-to-Postfix Conversion/Evaluation',
              'Queue, Deque & Priority Queue Implementation',
              'Singly & Doubly Linked List Operations',
              'Binary Tree Traversals & BST Operations',
              'Sorting (Insertion, Selection, Merge, Heap) & Searching Programs',
              'Practical File Checked & Viva Ready'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'y1s2_web',
    shortName: 'Web Designing',
    name: '5. Web Designing',
    code: 'SEC 02',
    category: 'Skill Enhancement',
    marks: { ext: 60, int: 40, total: 100 },
    credits: 3,
    ltp: '2-0-2',
    missingNotice: 'Official unit-wise syllabus for SEC 02 (Web Designing) has not been provided in the university PDF yet. Admin can add topics anytime.',
    units: []
  },
  {
    id: 'y1s2_hv',
    shortName: 'Human Values & EVS',
    name: '6. Human Values and Environment Studies',
    code: 'AEC 02',
    category: 'Ability Enhancement',
    marks: { ext: 75, int: 25, total: 100 },
    credits: 2,
    ltp: '2-0-0',
    missingNotice: 'Official unit-wise syllabus for AEC 02 has not been provided in the university PDF yet. Admin can add topics anytime.',
    units: []
  }
);

enrichBuiltInSubjects();

const COURSES = {
  bca: {
    id: 'bca',
    name: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    defaultYear: 'bca_y2',
    years: {
      bca_y1: {
        id: 'bca_y1',
        label: '1st Year (Semester I)',
        shortLabel: '1st Year (Sem I)',
        semLabel: 'BCA 1st Year • Semester I',
        subjects: YEAR_1_SEM_1_SUBJECTS,
        sem2ComingSoon: false
      },
      bca_y1_s2: {
        id: 'bca_y1_s2',
        label: '1st Year (Semester II)',
        shortLabel: '1st Year (Sem II)',
        semLabel: 'BCA 1st Year • Semester II',
        subjects: YEAR_1_SEM_2_RESERVE.subjects,
        sem2ComingSoon: false
      },
      bca_y2: {
        id: 'bca_y2',
        label: '2nd Year (Semester III)',
        shortLabel: '2nd Year',
        semLabel: 'BCA 2nd Year • Semester III',
        subjects: YEAR_2_SEM_3_SUBJECTS,
        sem2ComingSoon: false
      }
    }
  },
  bcom: {
    id: 'bcom',
    name: 'DU B.Com',
    fullName: 'B.Com (Delhi University)',
    defaultYear: 'bcom_y1',
    years: {
      bcom_y1: {
        id: 'bcom_y1',
        label: '1st Year (Semester I)',
        shortLabel: '1st Year',
        semLabel: 'DU B.Com (Delhi University) 1st Year • Semester I',
        subjects: BCOM_1_SEM_1_SUBJECTS,
        sem2ComingSoon: false
      }
    }
  }
};

const BUILT_IN_COURSES_BASE = JSON.parse(JSON.stringify(COURSES));

const STORAGE_KEY = 'syllabus_tracker_checklist_v1';
const COURSE_STORAGE_KEY = 'syllabus_selected_course_v1';
const YEAR_STORAGE_KEY = 'syllabus_selected_year_v1';
const COLLAPSED_UNITS_KEY = 'syllabus_collapsed_units_v1';
const COLLAPSED_CHAPTERS_KEY = 'syllabus_collapsed_chapters_v1';
const TOPIC_TAGS_KEY = 'syllabus_topic_tags_v1';
const EXAM_DATES_KEY = 'syllabus_exam_dates_v1';
const STREAK_STORAGE_KEY = 'syllabus_streak_v1';

let selectedCourse = 'bca';
let selectedYear = 'bca_y2';
let modalCourse = 'bca';
let checkedMap = {};
let activeTab = 'overview';
let filterMode = 'all';
let searchQuery = '';
let collapsedUnits = {};
let collapsedChapters = {};
let topicTags = {};
let examDates = {};
let streakData = { count: 0, lastDate: '' };
let pushDebounceTimer = null;
let pendingModalAction = null;
let promptDismissedThisSession = false;
let guestTickCount = 0;

let fbAuth = null;
let fbDb = null;
let currentUser = null;
let unsubscribeSnapshot = null;
let adminUsersCache = [];
let adminDetailState = null;
let adminDashboardMode = 'students';
let previewDraftState = null;
let editingCourseMeta = null;
let editingSubjectsDraft = null;
let expandedEditSubIdx = null;

const SEMESTER_PROMOTION_MAP = {
  bca_y1: 'bca_y1_s2',
  year1: 'bca_y1_s2'
};

function getPromotedYearId(courseId, yearId) {
  const cObj = COURSES[courseId];
  if (!cObj || !cObj.years) return null;
  const yrs = cObj.years;
  if (yearId && yrs[yearId]) return yearId;
  const mapped = SEMESTER_PROMOTION_MAP[yearId];
  if (mapped && yrs[mapped]) return mapped;
  const keys = Object.keys(yrs);
  return yrs[cObj.defaultYear] ? cObj.defaultYear : (keys[0] || null);
}

function normalizeCourseYear(course, year) {
  let c = course;
  let y = year;
  if (y === 'year1') { c = 'bca'; y = 'bca_y1'; }
  if (y === 'year2') { c = 'bca'; y = 'bca_y2'; }
  if (c && COURSES[c]) {
    const targetYr = getPromotedYearId(c, y);
    if (targetYr) return { course: c, year: targetYr };
  }
  for (const [cId, cObj] of Object.entries(COURSES)) {
    if (y && cObj.years[y]) {
      return { course: cId, year: y };
    }
  }
  const mapped = SEMESTER_PROMOTION_MAP[y];
  if (mapped) {
    for (const [cId, cObj] of Object.entries(COURSES)) {
      if (cObj.years[mapped]) return { course: cId, year: mapped };
    }
  }
  return { course: 'bca', year: getPromotedYearId('bca', 'bca_y2') || 'bca_y2' };
}


function isYearVisibleToUser(yearObj) {
  if (!yearObj) return false;
  if (yearObj.isDraft && !previewDraftState) return false;
  if (yearObj.isDraft && previewDraftState && previewDraftState.yearId !== yearObj.id) return false;
  return true;
}

function getVisibleCourses() {
  const out = {};
  Object.entries(COURSES).forEach(([cId, cObj]) => {
    const visibleYears = {};
    Object.entries(cObj.years || {}).forEach(([yId, yObj]) => {
      if (isYearVisibleToUser(yObj)) visibleYears[yId] = yObj;
    });
    if (Object.keys(visibleYears).length > 0) {
      out[cId] = { ...cObj, years: visibleYears };
    }
  });
  return out;
}

function getCurrentCourseConfig() {
  if (previewDraftState && COURSES[previewDraftState.courseId]) {
    return COURSES[previewDraftState.courseId];
  }
  const vis = getVisibleCourses();
  return vis[selectedCourse] || vis.bca || COURSES.bca;
}

function getCurrentYearConfig() {
  const c = getCurrentCourseConfig();
  if (previewDraftState && c.years[previewDraftState.yearId]) {
    return c.years[previewDraftState.yearId];
  }
  const firstKey = Object.keys(c.years)[0];
  return c.years[selectedYear] || c.years[c.defaultYear] || c.years[firstKey];
}

function getCurrentSubjects() {
  return getCurrentYearConfig().subjects;
}

function getAdminConfig(user) {
  if (!user || !user.email || !activeAdminConfig) return null;
  return user.email.toLowerCase() === activeAdminEmail ? activeAdminConfig : null;
}

function loadAdminAccessForUser(user) {
  if (!fbDb || !user || !user.email) {
    activeAdminConfig = null;
    activeAdminEmail = '';
    return Promise.resolve(null);
  }
  const email = user.email.toLowerCase();
  return fbDb.collection('admin_access').doc(email).get()
    .then((doc) => {
      if (doc.exists && doc.data()) {
        activeAdminEmail = email;
        activeAdminConfig = doc.data();
      } else {
        activeAdminEmail = '';
        activeAdminConfig = null;
      }
      updateAuthUI();
      updateYearUI();
      updateLeaderboardButtonVisibility();
      render();
      return activeAdminConfig;
    })
    .catch(() => {
      activeAdminEmail = '';
      activeAdminConfig = null;
      return null;
    });
}

function getAdminScope(user) {
  const cfg = getAdminConfig(user);
  return cfg ? cfg.scope : null;
}

function isAdminUser(user) {
  return getAdminConfig(user) !== null;
}

function canAdminViewAllSyllabus(user) {
  const cfg = getAdminConfig(user);
  return !!(cfg && cfg.canViewAllSyllabus);
}

function canAdminAddSyllabus(user) {
  const cfg = getAdminConfig(user);
  return !!(cfg && cfg.canAddSyllabus);
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Good Night';
}

function updateGreetingUI() {
  const greetingEl = document.getElementById('greeting-text');
  if (!greetingEl) return;
  const baseGreeting = getTimeGreeting();
  if (currentUser) {
    const firstName = currentUser.displayName
      ? currentUser.displayName.split(' ')[0]
      : currentUser.email.split('@')[0];
    greetingEl.textContent = `Hello ${firstName}! ${baseGreeting}`;
  } else {
    greetingEl.textContent = `Hello! ${baseGreeting}`;
  }
}

function renderHeaderYearButtons() {
  const yearBar = document.getElementById('year-bar');
  if (!yearBar) return;
  const c = getCurrentCourseConfig();
  yearBar.innerHTML = Object.values(c.years)
    .map(
      (y) => `
      <button type="button" data-select-year="${y.id}" class="year-pill ${y.id === selectedYear ? 'active' : ''}">
        ${escapeHtml(y.label)}
      </button>
    `
    )
    .join('');
}

function renderModalYearChoices() {
  const container = document.getElementById('modal-year-choices');
  const modalCourseBar = document.getElementById('modal-course-bar');
  if (modalCourseBar) {
    modalCourseBar.innerHTML = Object.values(getVisibleCourses())
      .map(
        (cObj) => `<button type="button" data-modal-course="${escapeHtml(cObj.id)}" class="year-pill ${cObj.id === modalCourse ? 'active' : ''}">${escapeHtml(cObj.fullName || cObj.name)}</button>`
      )
      .join('');
  }
  if (!container) return;
  const visC = getVisibleCourses();
  const c = visC[modalCourse] || visC.bca || Object.values(visC)[0];
  container.innerHTML = Object.values(c.years)
    .map(
      (y) => `
      <button type="button" data-pick-course="${c.id}" data-pick-year="${y.id}" class="year-choice-btn">
        <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(c.name)} ${escapeHtml(y.shortLabel)}</div>
        <div style="font-size:0.78rem;color:#64748b;margin-top:0.15rem;">${escapeHtml(y.semLabel)}</div>
      </button>
    `
    )
    .join('');
}

function updateYearUI() {
  const banner = document.getElementById('preview-banner');
  const bannerTxt = document.getElementById('preview-banner-text');
  const pubBtn = document.getElementById('btn-preview-publish');
  if (banner) {
    if (previewDraftState && canAdminAddSyllabus(currentUser)) {
      const pCourse = COURSES[previewDraftState.courseId];
      const pYear = pCourse && pCourse.years[previewDraftState.yearId];
      banner.classList.remove('hidden');
      if (bannerTxt && pYear) {
        bannerTxt.innerHTML = `<strong>Preview Mode:</strong> ${escapeHtml(pYear.semLabel)} ${pYear.isDraft ? '(Draft — Only visible to you)' : '(Live)'}`;
      }
      if (pubBtn) pubBtn.classList.toggle('hidden', !(pYear && pYear.isDraft));
    } else {
      banner.classList.add('hidden');
    }
  }
  const cfg = getCurrentYearConfig();
  const badge = document.getElementById('header-sem-badge');
  if (badge) badge.textContent = cfg.semLabel;

  const wrap = document.getElementById('year-selector-wrap');
  if (wrap) {
    if (currentUser) {
      wrap.classList.add('hidden');
    } else {
      wrap.classList.remove('hidden');
    }
  }

  const courseBar = document.getElementById('course-bar');
  if (courseBar) {
    courseBar.innerHTML = Object.values(getVisibleCourses())
      .map(
        (cObj) => `<button type="button" data-select-course="${escapeHtml(cObj.id)}" class="year-pill ${cObj.id === selectedCourse ? 'active' : ''}">${escapeHtml(cObj.fullName || cObj.name)}</button>`
      )
      .join('');
  }
  renderHeaderYearButtons();
  updateLeaderboardButtonVisibility();
}

function setCourseAndYear(course, yr, pushCloud) {
  const norm = normalizeCourseYear(course, yr);
  selectedCourse = norm.course;
  selectedYear = norm.year;
  activeTab = 'overview';
  filterMode = 'all';
  searchQuery = '';
  try {
    localStorage.setItem(COURSE_STORAGE_KEY, selectedCourse);
    localStorage.setItem(YEAR_STORAGE_KEY, selectedYear);
  } catch (e) {}
  updateYearUI();
  render();
  if (pushCloud && currentUser && fbDb) {
    pushToCloud();
  }
}

function saveCollapseState() {
  try {
    localStorage.setItem(COLLAPSED_UNITS_KEY, JSON.stringify(collapsedUnits));
    localStorage.setItem(COLLAPSED_CHAPTERS_KEY, JSON.stringify(collapsedChapters));
  } catch (e) {}
}

function getTodayDateStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayDateStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function recordStudyActivity() {
  const today = getTodayDateStr();
  if (streakData.lastDate === today) return;
  if (streakData.lastDate === getYesterdayDateStr()) {
    streakData = { count: (streakData.count || 0) + 1, lastDate: today };
  } else {
    streakData = { count: 1, lastDate: today };
  }
  try { localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(streakData)); } catch (e) {}
  updateStreakUI();
}

function getDisplayStreakCount() {
  if (!streakData || !streakData.count || !streakData.lastDate) return 0;
  const today = getTodayDateStr();
  const yest = getYesterdayDateStr();
  return (streakData.lastDate === today || streakData.lastDate === yest) ? streakData.count : 0;
}

function updateStreakUI() {
  const badge = document.getElementById('streak-badge');
  if (!badge) return;
  const count = getDisplayStreakCount();
  if (count > 0) {
    badge.textContent = `🔥 ${count}-day streak`;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function saveLocalState() {
  try {
    localStorage.setItem(COURSE_STORAGE_KEY, selectedCourse);
    localStorage.setItem(YEAR_STORAGE_KEY, selectedYear);
    localStorage.setItem(TOPIC_TAGS_KEY, JSON.stringify(topicTags));
    localStorage.setItem(EXAM_DATES_KEY, JSON.stringify(examDates));
    localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(streakData));
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    }
  } catch (e) {}
}

function loadState() {
  checkedMap = {};
  try {
    const savedCourse = localStorage.getItem(COURSE_STORAGE_KEY);
    const savedYr = localStorage.getItem(YEAR_STORAGE_KEY);
    const norm = normalizeCourseYear(savedCourse, savedYr);
    selectedCourse = norm.course;
    selectedYear = norm.year;
    modalCourse = selectedCourse;
    const savedCU = localStorage.getItem(COLLAPSED_UNITS_KEY);
    if (savedCU) collapsedUnits = JSON.parse(savedCU) || {};
    const savedCC = localStorage.getItem(COLLAPSED_CHAPTERS_KEY);
    if (savedCC) collapsedChapters = JSON.parse(savedCC) || {};
    const savedTags = localStorage.getItem(TOPIC_TAGS_KEY);
    if (savedTags) topicTags = JSON.parse(savedTags) || {};
    const savedDates = localStorage.getItem(EXAM_DATES_KEY);
    if (savedDates) examDates = JSON.parse(savedDates) || {};
    const savedStreak = localStorage.getItem(STREAK_STORAGE_KEY);
    if (savedStreak) streakData = JSON.parse(savedStreak) || { count: 0, lastDate: '' };
  } catch (e) {}
}

function saveState(skipCloud) {
  saveLocalState();
  if (!currentUser) return;
  if (!skipCloud && fbDb) {
    schedulePushToCloud();
  }
}

function applyAvatar(imgEl, fallbackEl, user) {
  const name = (user && (user.displayName || user.email)) || 'U';
  const initial = name.trim().charAt(0).toUpperCase();
  fallbackEl.textContent = initial;
  if (user && user.photoURL) {
    imgEl.src = user.photoURL;
    imgEl.classList.remove('hidden');
    fallbackEl.classList.add('hidden');
    imgEl.onerror = () => {
      imgEl.classList.add('hidden');
      fallbackEl.classList.remove('hidden');
    };
  } else {
    imgEl.classList.add('hidden');
    fallbackEl.classList.remove('hidden');
  }
}

function updateAuthUI() {
  const loginBtn = document.getElementById('btn-google-login');
  const userPill = document.getElementById('btn-user-pill');
  const adminBtn = document.getElementById('btn-admin-panel');

  if (currentUser) {
    loginBtn.classList.add('hidden');
    userPill.classList.remove('hidden');
    const shortName = currentUser.displayName
      ? currentUser.displayName.split(' ')[0]
      : currentUser.email.split('@')[0];
    document.getElementById('header-user-name').textContent = shortName;
    applyAvatar(
      document.getElementById('header-avatar-img'),
      document.getElementById('header-avatar-fallback'),
      currentUser
    );
    applyAvatar(
      document.getElementById('modal-avatar-img'),
      document.getElementById('modal-avatar-fallback'),
      currentUser
    );
    document.getElementById('modal-user-name').textContent = currentUser.displayName || 'Google User';
    document.getElementById('modal-user-email').textContent = currentUser.email || '';
  } else {
    loginBtn.classList.remove('hidden');
    userPill.classList.add('hidden');
  }

  if (isAdminUser(currentUser)) {
    adminBtn.classList.remove('hidden');
  } else {
    adminBtn.classList.add('hidden');
  }

  updateGreetingUI();
  updateYearUI();
}

function getYearStatsFor(courseId, yearId) {
  const c = COURSES[courseId] || COURSES.bca;
  const y = c.years[yearId] || c.years[c.defaultYear];
  let total = 0;
  let done = 0;
  const breakdown = {};
  y.subjects.forEach((sub) => {
    const s = getSubjectStats(sub);
    total += s.total;
    done += s.done;
    if (!sub.missingNotice) {
      breakdown[sub.shortName] = s.pct;
    }
  });
  return {
    total,
    done,
    left: total - done,
    pct: total ? Math.round((done / total) * 100) : 0,
    breakdown
  };
}


let initialRankCheckDone = false;

function showRankCongratsModal(rank, pct, semLabel) {
  const iconEl = document.getElementById('congrats-icon');
  const titleEl = document.getElementById('congrats-title');
  const descEl = document.getElementById('congrats-desc');
  const btnEl = document.getElementById('congrats-close');
  const modal = document.getElementById('rank-congrats-modal');
  if (!modal || !iconEl || !titleEl || !descEl) return;

  const badge = rank === 1 ? '🏆' : rank === 2 ? '🥈' : '🥉';
  const rankWord = rank === 1 ? '1st Place' : rank === 2 ? '2nd Place' : '3rd Place';
  iconEl.textContent = badge;
  titleEl.textContent = `Congratulations! ${rankWord}!`;
  descEl.innerHTML = `You've achieved <strong>${rankWord}</strong> in <strong>${escapeHtml(semLabel)}</strong> with <strong>${pct}%</strong> syllabus completion. Keep up the great momentum!`;
  if (btnEl) btnEl.textContent = 'Keep Going!';
  modal.classList.add('open');
}

function showRankDroppedModal(prevRank, newRank, pct, semLabel) {
  const iconEl = document.getElementById('congrats-icon');
  const titleEl = document.getElementById('congrats-title');
  const descEl = document.getElementById('congrats-desc');
  const btnEl = document.getElementById('congrats-close');
  const modal = document.getElementById('rank-congrats-modal');
  if (!modal || !iconEl || !titleEl || !descEl) return;

  iconEl.textContent = '😔';
  titleEl.textContent = 'Your Rank Dropped!';
  descEl.innerHTML = `You slipped from <strong>#${prevRank}</strong> down to <strong>#${newRank}</strong> in <strong>${escapeHtml(semLabel)}</strong> (${pct}%). Others are moving ahead — time to start studying and reclaim your spot!`;
  if (btnEl) btnEl.textContent = "Let's Study!";
  modal.classList.add('open');
}

function checkTop3Achievement(ranked, yrKey, semLabel) {
  if (!isLeaderboardEnabledForYear(yrKey)) return;
  if (!currentUser || !currentUser.email) return;
  const myEmail = currentUser.email.toLowerCase();
  const me = ranked.find((r) => (r.user.email || '').toLowerCase() === myEmail);
  if (!me) return;

  const storageKey = `lb_last_rank_${yrKey}`;
  const legacyKey = `lb_celebrated_rank_${yrKey}`;
  let prevRank = null;
  try {
    const saved = localStorage.getItem(storageKey) || localStorage.getItem(legacyKey);
    if (saved) prevRank = parseInt(saved, 10) || null;
  } catch (e) {}

  if (prevRank === null) {
    // First time seeing rank on this device: save baseline; celebrate only if already in Top 3 with >0%
    try { localStorage.setItem(storageKey, String(me.rank)); } catch (e) {}
    if (me.rank <= 3 && me.pct > 0) {
      showRankCongratsModal(me.rank, me.pct, semLabel);
    }
    return;
  }

  if (me.rank > prevRank) {
    // Rank dropped!
    try { localStorage.setItem(storageKey, String(me.rank)); } catch (e) {}
    showRankDroppedModal(prevRank, me.rank, me.pct, semLabel);
  } else if (me.rank < prevRank) {
    // Rank improved!
    try { localStorage.setItem(storageKey, String(me.rank)); } catch (e) {}
    if (me.rank <= 3 && me.pct > 0) {
      showRankCongratsModal(me.rank, me.pct, semLabel);
    }
  }
}

function getCompactSubjectLabel(name) {
  const map = {
    'JAVA & Web Design': 'JAVA',
    'Operating System': 'OS',
    'Numerical Methods': 'NM',
    'Human Values & EVS': 'HV & EVS',
    'Problem Solving (C)': 'C Prog',
    'Computer Architecture': 'CSA',
    'Ancient Indian Sci & Tech': 'History',
    'Foundation of Math': 'Math',
    'Business Org & Management': 'BOM',
    'Business Org & Mgmt': 'BOM',
    'Business Laws': 'Law',
    'Financial Accounting': 'FA',
    'Environmental Studies': 'EVS'
  };
  if (map[name]) return map[name];
  return name.length > 14 ? name.slice(0, 12).trim() + '..' : name;
}

function fetchClassLeaderboard(yrKey) {
  return fbDb.collection('users').get().then((snap) => {
    const list = [];
    snap.forEach((doc) => {
      const d = doc.data();
      const norm = normalizeCourseYear(d.selectedCourse, d.selectedYear);
      if (norm.year !== yrKey) return;
      const st = getStudentStatsForYear(d, yrKey);
      const completedSubs = [];
      const inProgressSubs = [];
      if (st.subjectsObj) {
        Object.entries(st.subjectsObj).forEach(([sName, sPct]) => {
          const label = getCompactSubjectLabel(sName);
          if (sPct >= 100) {
            completedSubs.push(label);
          } else if (sPct > 0) {
            inProgressSubs.push({ label, pct: sPct });
          }
        });
      }
      inProgressSubs.sort((x, y) => y.pct - x.pct);
      list.push({
        user: d,
        pct: st.pct,
        done: st.done,
        total: st.total,
        completedSubs,
        top3Progress: inProgressSubs.slice(0, 3)
      });
    });
    list.sort((a, b) => b.pct - a.pct || b.done - a.done);
    list.forEach((item, idx) => {
      item.rank = idx + 1;
    });
    return list;
  });
}

let selectedLeaderboardYear = null;
let leaderboardDisabledYears = {};

function isLeaderboardEnabledForYear(yrKey) {
  return !leaderboardDisabledYears[yrKey];
}

function updateLeaderboardButtonVisibility() {
  const lbBtn = document.getElementById('btn-leaderboard');
  if (!lbBtn) return;
  if (canAdminAddSyllabus(currentUser)) {
    lbBtn.classList.remove('hidden');
    return;
  }
  const cfg = getCurrentYearConfig();
  lbBtn.classList.toggle('hidden', !isLeaderboardEnabledForYear(cfg.id));
}

function populateLeaderboardClassSelect(activeYrId) {
  const wrap = document.getElementById('lb-class-selector-wrap');
  const sel = document.getElementById('lb-class-select');
  if (!wrap || !sel) return;
  if (!canAdminAddSyllabus(currentUser)) {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  const opts = [];
  Object.values(getVisibleCourses()).forEach((cObj) => {
    Object.values(cObj.years || {}).forEach((yObj) => {
      opts.push(`<option value="${escapeHtml(cObj.id)}::${escapeHtml(yObj.id)}">${escapeHtml(yObj.semLabel)}</option>`);
    });
  });
  sel.innerHTML = opts.join('');
  if (selectedLeaderboardYear) {
    sel.value = selectedLeaderboardYear;
  } else {
    const curC = getCurrentCourseConfig();
    sel.value = `${curC.id}::${activeYrId}`;
    selectedLeaderboardYear = sel.value;
  }
}

function loadLeaderboard(checkCongrats) {
  const listEl = document.getElementById('lb-list');
  const subEl = document.getElementById('lb-subtitle');
  let cfg = getCurrentYearConfig();

  if (canAdminAddSyllabus(currentUser)) {
    populateLeaderboardClassSelect(cfg.id);
    if (selectedLeaderboardYear && selectedLeaderboardYear.includes('::')) {
      const [cId, yId] = selectedLeaderboardYear.split('::');
      const cObj = COURSES[cId];
      if (cObj && cObj.years[yId]) cfg = cObj.years[yId];
    }
  } else {
    const wrap = document.getElementById('lb-class-selector-wrap');
    if (wrap) wrap.classList.add('hidden');
  }

  const isEnabled = isLeaderboardEnabledForYear(cfg.id);
  const toggleBtn = document.getElementById('btn-lb-toggle-class');
  if (toggleBtn && canAdminAddSyllabus(currentUser)) {
    toggleBtn.textContent = isEnabled ? 'Leaderboard: ON' : 'Leaderboard: OFF';
    toggleBtn.className = isEnabled ? 'btn btn-primary' : 'btn btn-danger-soft';
  }
  if (subEl) {
    subEl.textContent = isEnabled
      ? `${cfg.semLabel} — Ranked by overall completion %`
      : `${cfg.semLabel} — Currently OFF for students (visible only to you)`;
  }
  if (!isEnabled && !canAdminAddSyllabus(currentUser)) {
    if (listEl) listEl.innerHTML = '<p class="unit-sub">Leaderboard is currently turned off for this class by Admin.</p>';
    return;
  }
  if (!listEl) return;

  if (!fbDb) {
    listEl.innerHTML = '<p class="sync-error">Leaderboard requires internet connection.</p>';
    return;
  }
  if (!currentUser) {
    listEl.innerHTML = '<p class="unit-sub">Sign in with Google to view your class leaderboard and rank.</p>';
    return;
  }

  listEl.innerHTML = '<p class="unit-sub">Loading class leaderboard...</p>';
  fetchClassLeaderboard(cfg.id)
    .then((ranked) => {
      if (!ranked.length) {
        listEl.innerHTML = '<p class="unit-sub">No students in this class yet.</p>';
        return;
      }
      const myEmail = (currentUser.email || '').toLowerCase();
      listEl.innerHTML = ranked
        .map((item) => {
          const u = item.user;
          const isMe = (u.email || '').toLowerCase() === myEmail;
          const rankClass = item.rank <= 3 ? `lb-rank-${item.rank}` : '';
          const rankBadge = item.rank === 1 ? '🏆' : item.rank === 2 ? '🥈' : item.rank === 3 ? '🥉' : `#${item.rank}`;
          const name = escapeHtml(u.displayName || (u.email ? u.email.split('@')[0] : 'Student'));
          const initial = name.trim().charAt(0).toUpperCase();
          const avatarHtml = u.photoURL
            ? `<img src="${escapeHtml(u.photoURL)}" class="avatar-img" alt="" />`
            : `<span class="avatar-fallback">${escapeHtml(initial)}</span>`;
          const doneBox = item.completedSubs && item.completedSubs.length
            ? `<span class="lb-done-pill">✓ 100%: ${escapeHtml(item.completedSubs.join(', '))}</span>`
            : '';
          const progPills = item.top3Progress && item.top3Progress.length
            ? item.top3Progress.map((p) => `<span class="lb-prog-pill">${escapeHtml(p.label)} <strong>${p.pct}%</strong></span>`).join('')
            : '';
          const pillsSection = (doneBox || progPills)
            ? `<div class="lb-pills-wrap">${doneBox}${progPills}</div>`
            : `<div class="unit-sub" style="margin-top:0.15rem;">Just getting started</div>`;
          return `
            <div class="lb-row ${rankClass} ${isMe ? 'lb-me' : ''}">
              <div style="display:flex;align-items:center;gap:0.65rem;min-width:0;">
                <span class="lb-rank-badge">${rankBadge}</span>
                ${avatarHtml}
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${name}${isMe ? '<span class="lb-you-pill">You</span>' : ''}
                  </div>
                  <div class="unit-sub">${item.done}/${item.total} topics</div>
                  ${pillsSection}
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;">
                <div style="font-weight:800;font-size:1.08rem;color:#4f46e5;">${item.pct}%</div>
                <div style="font-size:0.68rem;color:#64748b;">Overall</div>
              </div>
            </div>
          `;
        })
        .join('');

      if (checkCongrats && cfg.id === getCurrentYearConfig().id) {
        checkTop3Achievement(ranked, cfg.id, cfg.semLabel);
      }
    })
    .catch((err) => {
      listEl.innerHTML = `<p class="sync-error">Could not load leaderboard: ${escapeHtml(err.message || 'Check Firestore read rules')}</p>`;
    });
}

function schedulePushToCloud() {
  if (!currentUser || !fbDb) return;
  clearTimeout(pushDebounceTimer);
  pushDebounceTimer = setTimeout(() => {
    pushToCloud();
  }, 1400);
}

function pushToCloud() {
  clearTimeout(pushDebounceTimer);
  if (!currentUser || !fbDb) return;
  const activeStats = getYearStatsFor(selectedCourse, selectedYear);
  const y1Stats = getYearStatsFor('bca', 'bca_y1');
  const y2Stats = getYearStatsFor('bca', 'bca_y2');
  const bcomY1Stats = getYearStatsFor('bcom', 'bcom_y1');
  const payload = {
    email: currentUser.email || '',
    displayName:
      currentUser.displayName ||
      (currentUser.email ? currentUser.email.split('@')[0] : 'Student'),
    photoURL: currentUser.photoURL || '',
    selectedCourse: selectedCourse,
    selectedYear: selectedYear,
    checkedMap: checkedMap,
    topicTags: topicTags,
    examDates: examDates,
    streakData: streakData,
    overallPct: activeStats.pct,
    doneCount: activeStats.done,
    totalCount: activeStats.total,
    subjectStats: activeStats.breakdown,
    year1Pct: y1Stats.pct,
    year1Done: y1Stats.done,
    year1Total: y1Stats.total,
    year1Subjects: y1Stats.breakdown,
    year2Pct: y2Stats.pct,
    year2Done: y2Stats.done,
    year2Total: y2Stats.total,
    year2Subjects: y2Stats.breakdown,
    bcomY1Pct: bcomY1Stats.pct,
    bcomY1Done: bcomY1Stats.done,
    bcomY1Total: bcomY1Stats.total,
    bcomY1Subjects: bcomY1Stats.breakdown,
    updatedAt: new Date().toISOString()
  };
  fbDb
    .collection('users')
    .doc(currentUser.uid)
    .set(payload, { merge: true })
    .catch(() => {});
}

function openCourseYearPickerModal() {
  modalCourse = selectedCourse;
  renderModalYearChoices();
  document.getElementById('year-picker-modal').classList.add('open');
}

function startCloudListener(user) {
  if (unsubscribeSnapshot) {
    unsubscribeSnapshot();
    unsubscribeSnapshot = null;
  }
  if (!user || !fbDb) return;
  const docRef = fbDb.collection('users').doc(user.uid);
  unsubscribeSnapshot = docRef.onSnapshot(
    (doc) => {
      if (doc.exists && doc.data()) {
        const data = doc.data();
        if (data.selectedYear) {
          const norm = normalizeCourseYear(data.selectedCourse, data.selectedYear);
          selectedCourse = norm.course;
          selectedYear = norm.year;
          updateYearUI();
        } else if (guestTickCount === 0) {
          openCourseYearPickerModal();
        }
        if (data.topicTags && typeof data.topicTags === 'object') {
          topicTags = { ...data.topicTags };
        }
        if (data.examDates && typeof data.examDates === 'object') {
          examDates = { ...data.examDates };
        }
        if (data.streakData && typeof data.streakData === 'object') {
          streakData = { ...data.streakData };
          updateStreakUI();
        }
        if (data.checkedMap) {
          if (guestTickCount > 0) {
            checkedMap = { ...data.checkedMap, ...checkedMap };
            guestTickCount = 0;
            saveState(false);
          } else {
            checkedMap = data.checkedMap;
            saveState(true);
          }
          render();
          if (!initialRankCheckDone) {
            initialRankCheckDone = true;
            const cfg = getCurrentYearConfig();
            fetchClassLeaderboard(cfg.id)
              .then((ranked) => checkTop3Achievement(ranked, cfg.id, cfg.semLabel))
              .catch(() => {});
          }
        } else {
          guestTickCount = 0;
          pushToCloud();
        }
      } else {
        guestTickCount = 0;
        openCourseYearPickerModal();
        pushToCloud();
      }
    },
    () => {}
  );
}

function initFirebase() {
  if (typeof firebase === 'undefined') return;
  if (!FIREBASE_CONFIG || !FIREBASE_CONFIG.apiKey || !FIREBASE_CONFIG.projectId) return;
  try {
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
    fbAuth = app.auth();
    fbDb = app.firestore();
    fbDb.collection('admin_config').doc('leaderboard').onSnapshot(
      (doc) => {
        leaderboardDisabledYears = (doc.exists && doc.data() && doc.data().disabledYears) || {};
        updateLeaderboardButtonVisibility();
        if (document.getElementById('leaderboard-modal')?.classList.contains('open')) {
          loadLeaderboard(false);
        }
      },
      () => {}
    );
    fbDb.collection('courses').onSnapshot(
      (snap) => {
        let changed = false;
        snap.forEach((doc) => {
          const data = doc.data();
          if (!data || !data.id) return;
          const deletedSet = new Set(Array.isArray(data.deletedYears) ? data.deletedYears : []);
          const baseCourse = BUILT_IN_COURSES_BASE[data.id];
          const rawYears = baseCourse
            ? { ...JSON.parse(JSON.stringify(baseCourse.years || {})), ...(data.years || {}) }
            : { ...(data.years || {}) };
          const mergedYears = {};
          Object.entries(rawYears).forEach(([yk, yv]) => {
            if (!deletedSet.has(yk) && yv) mergedYears[yk] = yv;
          });
          const remainingKeys = Object.keys(mergedYears);
          if (!baseCourse) {
            if (remainingKeys.length === 0) {
              if (COURSES[data.id]) delete COURSES[data.id];
            } else {
              COURSES[data.id] = {
                id: data.id,
                name: data.name || data.id.toUpperCase(),
                fullName: data.fullName || data.name || data.id.toUpperCase(),
                defaultYear: (data.defaultYear && mergedYears[data.defaultYear]) ? data.defaultYear : remainingKeys[0],
                years: mergedYears,
                isCustom: true,
                hasCustomDoc: true
              };
            }
          } else {
            COURSES[data.id].years = mergedYears;
            COURSES[data.id].hasCustomDoc = true;
            if (!mergedYears[COURSES[data.id].defaultYear] && remainingKeys.length > 0) {
              COURSES[data.id].defaultYear = remainingKeys[0];
            }
          }
          changed = true;
        });
        if (changed) {
          if (COURSES[selectedCourse] && COURSES[selectedCourse].years && !COURSES[selectedCourse].years[selectedYear]) {
            const nextYr = getPromotedYearId(selectedCourse, selectedYear);
            if (nextYr && nextYr !== selectedYear) {
              selectedYear = nextYr;
              saveLocalState();
              if (currentUser && fbDb) pushToCloud();
            }
          }
          updateYearUI();
          render();
          if (document.getElementById('admin-modal')?.classList.contains('open') && adminDashboardMode === 'add') {
            renderAdminAddSyllabus();
          }
        }
      },
      () => {}
    );
    fbAuth.getRedirectResult().catch(() => {});
    fbAuth.onAuthStateChanged((user) => {
      currentUser = user || null;
      if (!currentUser) {
        initialRankCheckDone = false;
        activeAdminConfig = null;
        activeAdminEmail = '';
      }
      updateAuthUI();
      if (currentUser) {
        startCloudListener(currentUser);
        loadAdminAccessForUser(currentUser);
      } else if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }
    });
  } catch (e) {
    fbAuth = null;
    fbDb = null;
  }
}

function findYearObjectById(yrKey) {
  for (const [cId, cObj] of Object.entries(COURSES)) {
    if (cObj && cObj.years && cObj.years[yrKey]) {
      return { courseId: cId, yearObj: cObj.years[yrKey] };
    }
  }
  return null;
}

function getAllActiveTopicIds() {
  const valid = new Set();
  Object.values(COURSES).forEach((cObj) => {
    Object.values(cObj.years || {}).forEach((yObj) => {
      (yObj.subjects || []).forEach((sub) => {
        (sub.units || []).forEach((unit) => {
          (unit.groups || []).forEach((g, gi) => {
            (g.topics || []).forEach((_, ti) => {
              valid.add(getTopicId(unit.id, gi, ti));
            });
          });
        });
      });
    });
  });
  return valid;
}

function getStudentStatsForYear(u, yrKey) {
  const found = findYearObjectById(yrKey);
  if (!found) {
    return { pct: 0, done: 0, total: 0, subjectsObj: {} };
  }
  const subList = found.yearObj.subjects || [];
  if (subList.length === 0) {
    return { pct: 0, done: 0, total: 0, subjectsObj: {} };
  }
  if (u && u.checkedMap && typeof u.checkedMap === 'object') {
    let total = 0, done = 0;
    const subjectsObj = {};
    subList.forEach((sub) => {
      let sTotal = 0, sDone = 0;
      (sub.units || []).forEach((unit) => {
        (unit.groups || []).forEach((g, gi) => {
          (g.topics || []).forEach((_, ti) => {
            sTotal++;
            if (u.checkedMap[getTopicId(unit.id, gi, ti)]) sDone++;
          });
        });
      });
      total += sTotal;
      done += sDone;
      if (!sub.missingNotice) subjectsObj[sub.shortName] = sTotal ? Math.round((sDone / sTotal) * 100) : 0;
    });
    return {
      pct: total ? Math.round((done / total) * 100) : 0,
      done,
      total,
      subjectsObj
    };
  }
  if (yrKey === 'bca_y1') {
    return {
      pct: u.year1Pct ?? u.overallPct ?? 0,
      done: u.year1Done ?? u.doneCount ?? 0,
      total: u.year1Total ?? u.totalCount ?? 0,
      subjectsObj: u.year1Subjects || u.subjectStats
    };
  }
  if (yrKey === 'bcom_y1') {
    return {
      pct: u.bcomY1Pct ?? u.overallPct ?? 0,
      done: u.bcomY1Done ?? u.doneCount ?? 0,
      total: u.bcomY1Total ?? u.totalCount ?? 0,
      subjectsObj: u.bcomY1Subjects || u.subjectStats
    };
  }
  if (yrKey === 'bca_y2') {
    return {
      pct: u.year2Pct ?? u.overallPct ?? 0,
      done: u.year2Done ?? u.doneCount ?? 0,
      total: u.year2Total ?? u.totalCount ?? 0,
      subjectsObj: u.year2Subjects || u.subjectStats
    };
  }
  return {
    pct: u.overallPct ?? 0,
    done: u.doneCount ?? 0,
    total: u.totalCount ?? 0,
    subjectsObj: u.subjectStats
  };
}

function syncAllStudentsProgressWithCurrentSyllabus(showSummaryToast) {
  if (!fbDb || !canAdminAddSyllabus(currentUser)) return Promise.resolve(0);
  const validIds = getAllActiveTopicIds();

  let localChanged = false;
  Object.keys(checkedMap).forEach((tid) => {
    if (!validIds.has(tid)) {
      delete checkedMap[tid];
      localChanged = true;
    }
  });
  if (localChanged) {
    saveLocalState();
  }

  return fbDb.collection('users').get().then((snap) => {
    const updates = [];
    snap.forEach((doc) => {
      const u = doc.data() || {};
      const oldMap = u.checkedMap || {};
      const cleanedMap = {};
      let mapChanged = false;
      Object.keys(oldMap).forEach((tid) => {
        if (oldMap[tid] && validIds.has(tid)) {
          cleanedMap[tid] = true;
        } else if (oldMap[tid]) {
          mapChanged = true;
        }
      });
      const norm = normalizeCourseYear(u.selectedCourse, u.selectedYear);
      const yrChanged = (u.selectedCourse !== norm.course || u.selectedYear !== norm.year);
      const payload = computePayloadForStudentMap({ ...u, selectedCourse: norm.course, selectedYear: norm.year }, cleanedMap);
      const statsChanged =
        (u.overallPct ?? 0) !== payload.overallPct ||
        (u.doneCount ?? 0) !== payload.doneCount ||
        (u.totalCount ?? 0) !== payload.totalCount ||
        (u.year1Pct ?? 0) !== payload.year1Pct ||
        (u.year1Total ?? 0) !== payload.year1Total ||
        (u.year2Pct ?? 0) !== payload.year2Pct ||
        (u.year2Total ?? 0) !== payload.year2Total ||
        (u.bcomY1Pct ?? 0) !== payload.bcomY1Pct ||
        (u.bcomY1Total ?? 0) !== payload.bcomY1Total;
      if (mapChanged || yrChanged || statsChanged) {
        if (yrChanged) {
          payload.selectedCourse = norm.course;
          payload.selectedYear = norm.year;
        }
        updates.push(fbDb.collection('users').doc(doc.id).update(payload).catch(() => {}));
      }
    });
    return Promise.all(updates).then(() => {
      if (showSummaryToast) {
        showToast(updates.length > 0 ? `Synced & cleaned ${updates.length} student(s) progress!` : 'All student progress is already clean & synced!');
      }
      return updates.length;
    });
  }).catch(() => 0);
}

function renderAdminUserCard(u, yrKey, cacheIdx) {
  const name = escapeHtml(u.displayName || 'Student');
  const email = escapeHtml(u.email || '');
  const st = getStudentStatsForYear(u, yrKey);
  const updated = u.updatedAt ? new Date(u.updatedAt).toLocaleString() : 'Never';
  const initial = (u.displayName || u.email || 'S').trim().charAt(0).toUpperCase();
  const avatarHtml = u.photoURL
    ? `<img src="${escapeHtml(u.photoURL)}" class="avatar-img" alt="" />`
    : `<span class="avatar-fallback">${escapeHtml(initial)}</span>`;
  const pills = st.subjectsObj
    ? Object.entries(st.subjectsObj)
        .map(([sName, sPct]) => `<span class="admin-sub-pill">${escapeHtml(sName)}: <strong>${sPct}%</strong></span>`)
        .join('')
    : '';
  return `
    <div class="admin-user-card admin-user-card-clickable" data-admin-view-student="${cacheIdx}">
      <div class="admin-user-top">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          ${avatarHtml}
          <div>
            <div style="font-weight:700;font-size:0.92rem;">${name}</div>
            <div style="font-size:0.75rem;color:#64748b;">${email} • Last active: ${escapeHtml(updated)}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;font-size:1rem;color:#4f46e5;">${st.pct}%</div>
          <div style="font-size:0.72rem;color:#64748b;">${st.done}/${st.total} topics</div>
        </div>
      </div>
      <div class="progress-track progress-track-sm" style="margin-top:0.5rem;">
        <div class="progress-fill" style="width:${st.pct}%"></div>
      </div>
      ${pills ? `<div class="admin-sub-pills">${pills}</div>` : ''}
      <div style="margin-top:0.45rem;text-align:right;font-size:0.72rem;font-weight:600;color:#4f46e5;">
        Tap to view ticked topics →
      </div>
    </div>
  `;
}


function computePayloadForStudentMap(u, newCheckedMap) {
  const norm = normalizeCourseYear(u.selectedCourse, u.selectedYear);
  const calcYr = (cId, yId) => {
    const subList = (COURSES[cId]?.years?.[yId]?.subjects) || [];
    let total = 0, done = 0;
    const breakdown = {};
    subList.forEach((sub) => {
      let sTotal = 0, sDone = 0;
      (sub.units || []).forEach((unit) => {
        (unit.groups || []).forEach((g, gi) => {
          (g.topics || []).forEach((_, ti) => {
            sTotal++;
            if (newCheckedMap[getTopicId(unit.id, gi, ti)]) sDone++;
          });
        });
      });
      total += sTotal;
      done += sDone;
      if (!sub.missingNotice) breakdown[sub.shortName] = sTotal ? Math.round((sDone / sTotal) * 100) : 0;
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0, breakdown };
  };

  const active = calcYr(norm.course, norm.year);
  const y1 = calcYr('bca', 'bca_y1');
  const y2 = calcYr('bca', 'bca_y2');
  const bcomY1 = calcYr('bcom', 'bcom_y1');

  return {
    checkedMap: newCheckedMap,
    overallPct: active.pct,
    doneCount: active.done,
    totalCount: active.total,
    subjectStats: active.breakdown,
    year1Pct: y1.pct,
    year1Done: y1.done,
    year1Total: y1.total,
    year1Subjects: y1.breakdown,
    year2Pct: y2.pct,
    year2Done: y2.done,
    year2Total: y2.total,
    year2Subjects: y2.breakdown,
    bcomY1Pct: bcomY1.pct,
    bcomY1Done: bcomY1.done,
    bcomY1Total: bcomY1.total,
    bcomY1Subjects: bcomY1.breakdown,
    updatedAt: new Date().toISOString()
  };
}

function renderAdminStudentDetail(idx, filter) {
  const container = document.getElementById('admin-year-containers');
  const entry = adminUsersCache[idx];
  if (!entry) return;
  adminDetailState = { idx, filter };
  const u = entry.user;
  const courseId = entry.course;
  const yrKey = entry.yr;
  const studentMap = u.checkedMap || {};
  const cCfg = COURSES[courseId] || COURSES.bca;
  const cfg = cCfg.years[yrKey] || cCfg.years[cCfg.defaultYear];
  const st = getStudentStatsForYear(u, yrKey);
  const name = escapeHtml(u.displayName || 'Student');
  const email = escapeHtml(u.email || '');
  const initial = (u.displayName || u.email || 'S').trim().charAt(0).toUpperCase();
  const avatarHtml = u.photoURL
    ? `<img src="${escapeHtml(u.photoURL)}" class="avatar-img" alt="" />`
    : `<span class="avatar-fallback">${escapeHtml(initial)}</span>`;

  let subjectsHtml = '';
  cfg.subjects.forEach((sub) => {
    if (sub.missingNotice) return;
    let subDone = 0;
    let subTotal = 0;
    let unitsHtml = '';
    sub.units.forEach((unit) => {
      if (unit.missingNotice) return;
      let unitTopicsHtml = '';
      unit.groups.forEach((g, gi) => {
        let groupTopicsHtml = '';
        g.topics.forEach((t, ti) => {
          subTotal++;
          const isTicked = !!studentMap[getTopicId(unit.id, gi, ti)];
          if (isTicked) subDone++;
          if (filter === 'completed' && !isTicked) return;
          if (filter === 'pending' && isTicked) return;
          groupTopicsHtml += `
            <div class="admin-topic-item ${isTicked ? 'admin-topic-done' : 'admin-topic-pending'}">
              <span>${isTicked ? '✅' : '⬜'}</span>
              <span>${escapeHtml(t)}</span>
            </div>
          `;
        });
        if (groupTopicsHtml) {
          unitTopicsHtml += `
            <div style="margin-top:0.35rem;">
              <div style="font-size:0.72rem;font-weight:700;color:#64748b;margin-bottom:0.15rem;">${escapeHtml(g.name)}</div>
              ${groupTopicsHtml}
            </div>
          `;
        }
      });
      if (unitTopicsHtml) {
        unitsHtml += `
          <div class="admin-detail-unit">
            <div style="font-size:0.8rem;font-weight:700;margin-bottom:0.2rem;">${escapeHtml(unit.title)}</div>
            ${unitTopicsHtml}
          </div>
        `;
      }
    });
    const subPct = subTotal ? Math.round((subDone / subTotal) * 100) : 0;
    subjectsHtml += `
      <div class="admin-detail-sub">
        <div class="admin-detail-sub-title" style="gap:0.5rem;flex-wrap:wrap;">
          <span>${escapeHtml(sub.name)}</span>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span style="color:#4f46e5;">${subDone}/${subTotal} (${subPct}%)</span>
            ${canAdminAddSyllabus(currentUser) ? `<button type="button" data-admin-reset-sub="${idx}::${escapeHtml(sub.id)}" class="btn btn-danger-soft" style="padding:0.18rem 0.48rem;font-size:0.7rem;">Reset Subject</button>` : ''}
          </div>
        </div>
        ${unitsHtml || '<div class="admin-detail-unit"><span class="unit-sub">No topics in this filter.</span></div>'}
      </div>
    `;
  });

  container.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.75rem;">
      <button type="button" id="btn-admin-back" class="btn btn-outline">← Back to Students</button>
      <div class="filter-group">
        ${['all', 'completed', 'pending']
          .map(
            (f) => `<button type="button" data-admin-detail-filter="${f}" class="filter-btn ${filter === f ? 'active' : ''}">${f}</button>`
          )
          .join('')}
      </div>
    </div>
    <div class="admin-detail-head">
      <div style="display:flex;align-items:center;gap:0.65rem;">
        ${avatarHtml}
        <div>
          <div style="font-weight:700;font-size:0.95rem;">${name}</div>
          <div style="font-size:0.75rem;color:#64748b;">${email} • ${escapeHtml(cfg.semLabel)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700;font-size:1.05rem;color:#4f46e5;">${st.pct}%</div>
        <div style="font-size:0.75rem;color:#64748b;">${st.done}/${st.total} topics done</div>
        ${
          canAdminAddSyllabus(currentUser)
            ? `<div style="display:flex;gap:0.4rem;margin-top:0.45rem;justify-content:flex-end;flex-wrap:wrap;">
                 <button type="button" data-admin-clear-student="${idx}" class="btn btn-outline" style="padding:0.25rem 0.55rem;font-size:0.72rem;">Clear All Progress</button>
                 <button type="button" data-admin-remove-student="${idx}" class="btn btn-danger-soft" style="padding:0.25rem 0.55rem;font-size:0.72rem;">Remove Student</button>
               </div>`
            : ''
        }
      </div>
    </div>
    ${subjectsHtml}
  `;
}


function updateAdminModeTabs() {
  const tabsEl = document.getElementById('admin-mode-tabs');
  const descEl = document.querySelector('#admin-modal .modal-desc');
  const allowSyl = canAdminViewAllSyllabus(currentUser);
  const addTabBtn = document.getElementById('btn-admin-add-tab');
  const allowAdd = canAdminAddSyllabus(currentUser);
  if (addTabBtn) addTabBtn.classList.toggle('hidden', !allowAdd);
  if (!allowAdd && adminDashboardMode === 'add') adminDashboardMode = 'students';
  if (!allowSyl) {
    adminDashboardMode = 'students';
    if (tabsEl) tabsEl.classList.add('hidden');
    if (descEl) descEl.textContent = 'Viewing shared student progress.';
  } else {
    if (tabsEl) tabsEl.classList.remove('hidden');
    if (descEl) descEl.textContent = 'Track student progress or browse all listed syllabus.';
  }
  document.querySelectorAll('[data-admin-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-admin-mode') === adminDashboardMode);
  });
}

function renderAdminAllSyllabus() {
  const container = document.getElementById('admin-year-containers');
  updateAdminModeTabs();
  if (!canAdminViewAllSyllabus(currentUser)) {
    container.innerHTML = '<p class="sync-error">Access denied.</p>';
    return;
  }

  let html = '';
  Object.entries(COURSES).forEach(([cKey, cCfg]) => {
    const yearKeys = Object.keys(cCfg.years);
    const yearsHtml = yearKeys
      .map((yKey) => {
        const yCfg = cCfg.years[yKey];
        const subjectsHtml = yCfg.subjects
          .map((sub) => {
            if (sub.missingNotice) {
              return `
                <div class="admin-detail-sub" style="margin-top:0.5rem;">
                  <div class="admin-detail-sub-title">
                    <span>${escapeHtml(sub.name)} (${escapeHtml(sub.code)})</span>
                    <span class="pill-warn">Pending</span>
                  </div>
                </div>
              `;
            }
            const unitsHtml = sub.units
              .map((u) => {
                if (u.missingNotice) {
                  return `<div class="admin-detail-unit"><strong>${escapeHtml(u.title)}</strong> — <span style="color:#b45309;">Pending</span></div>`;
                }
                const chapsHtml = u.groups
                  .map(
                    (g) => `
                    <div style="margin-top:0.3rem;padding-left:0.5rem;">
                      <div style="font-size:0.75rem;font-weight:700;color:#4f46e5;">${escapeHtml(g.name)} (${g.topics.length} topics)</div>
                      <ul style="margin:0.2rem 0 0.35rem 1.1rem;padding:0;font-size:0.75rem;color:#64748b;">
                        ${g.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
                      </ul>
                    </div>
                  `
                  )
                  .join('');
                return `
                  <div class="admin-detail-unit">
                    <div style="font-size:0.78rem;font-weight:700;">${escapeHtml(u.title)}</div>
                    ${chapsHtml}
                  </div>
                `;
              })
              .join('');
            return `
              <div class="admin-detail-sub" style="margin-top:0.5rem;">
                <div class="admin-detail-sub-title">
                  <span>${escapeHtml(sub.name)} (${escapeHtml(sub.code)})</span>
                  <span style="font-size:0.75rem;color:#64748b;">${sub.units.length} units</span>
                </div>
                ${unitsHtml}
              </div>
            `;
          })
          .join('');

        return `
          <div class="admin-year-box">
            <button type="button" data-admin-syl-year="${yKey}" class="admin-year-header">
              <div>
                <div style="font-weight:700;font-size:0.92rem;">${escapeHtml(cCfg.name)} ${escapeHtml(yCfg.shortLabel)}</div>
                <div style="font-size:0.75rem;color:#64748b;">${escapeHtml(yCfg.semLabel)} • ${yCfg.subjects.length} subjects</div>
              </div>
              <span style="font-size:0.76rem;font-weight:600;color:#4f46e5;">View Subjects ▾</span>
            </button>
            <div id="admin-syl-box-${yKey}" class="admin-year-body hidden">
              ${subjectsHtml}
            </div>
          </div>
        `;
      })
      .join('');

    html += `
      <div class="admin-course-box">
        <button type="button" data-admin-syl-course="${cKey}" class="admin-course-header">
          <div>
            <div style="font-weight:700;font-size:1rem;">${escapeHtml(cCfg.name)} — ${escapeHtml(cCfg.fullName)}</div>
            <div style="font-size:0.78rem;color:#64748b;margin-top:0.15rem;">${yearKeys.length} ${yearKeys.length === 1 ? 'year' : 'years'} listed</div>
          </div>
          <span style="font-size:0.8rem;font-weight:600;color:#4f46e5;">Open Years ▾</span>
        </button>
        <div id="admin-syl-course-${cKey}" class="admin-course-body hidden">
          ${yearsHtml}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}


function detectCourseAndYearFromText(rawText) {
  const txt = String(rawText || '').slice(0, 6000);
  let courseName = '';
  let yearLabel = '';
  if (/\bB\.?\s*C\.?\s*A\.?\b/i.test(txt)) courseName = 'BCA';
  else if (/\bB\.?\s*Com\.?\b/i.test(txt)) courseName = /delhi\s+university|\bDU\b/i.test(txt) ? 'DU B.Com' : 'B.Com';
  else if (/\bB\.?\s*B\.?\s*A\.?\b/i.test(txt)) courseName = 'BBA';
  else if (/\bM\.?\s*C\.?\s*A\.?\b/i.test(txt)) courseName = 'MCA';

  if (/semester\s*[-:]?\s*(iv|4\b)|4th\s*sem/i.test(txt)) yearLabel = '2nd Year (Semester IV)';
  else if (/semester\s*[-:]?\s*(iii|3\b)|3rd\s*sem/i.test(txt)) yearLabel = '2nd Year (Semester III)';
  else if (/semester\s*[-:]?\s*(ii|2\b)|2nd\s*sem/i.test(txt)) yearLabel = '1st Year (Semester II)';
  else if (/semester\s*[-:]?\s*(i\b|1\b)|1st\s*sem/i.test(txt)) yearLabel = '1st Year (Semester I)';
  return { courseName, yearLabel };
}

function parsePlainTextSyllabus(rawText, defaultSubjectName) {
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const units = [];
  let curUnit = null;
  let curGroup = null;
  let uIdx = 0;
  let detectedSubject = '';

  const ensureUnit = (title) => {
    uIdx++;
    curUnit = { id: `u${uIdx}_${Date.now().toString(36).slice(-3)}`, title, groups: [] };
    units.push(curUnit);
    curGroup = null;
  };
  const ensureGroup = (name) => {
    if (!curUnit) ensureUnit('Unit I');
    curGroup = { name, topics: [] };
    curUnit.groups.push(curGroup);
  };

  for (const line of lines) {
    if (/^(suggested\s+readings?|references?|bibliography|recommended\s+books?|text\s+books?)\b/i.test(line)) {
      break;
    }
    if (/^\d{1,3}$/.test(line)) continue;
    if (/^\(?(?:equal\s+to\s+)?\d+\s+lectures?\)?$/i.test(line)) continue;

    if (/^(unit|module)\b/i.test(line)) {
      ensureUnit(line);
    } else if (/^(lesson|chapter|topic group)\b/i.test(line)) {
      ensureGroup(line);
    } else if (!curUnit) {
      if (!/^(department\s+of|university\s+of|faculty\s+of|\()/i.test(line) && !detectedSubject) {
        detectedSubject = line;
      }
    } else {
      const clean = line.replace(/^[-*•\u2022\uf0b7]\s*/, '').replace(/^\[\s*\]\s*/, '').trim();
      if (!clean) continue;
      if (!curGroup) ensureGroup('Topics');
      curGroup.topics.push(clean);
    }
  }

  if (!units.length && detectedSubject) {
    ensureUnit('Unit I');
    ensureGroup('Topics');
    curGroup.topics.push(detectedSubject);
  }
  if (!units.length) return [];

  const finalName = (defaultSubjectName || detectedSubject || '1. New Subject').trim();
  return [
    {
      id: `sub_${Date.now().toString(36)}`,
      shortName: finalName.slice(0, 22),
      name: finalName,
      code: 'CORE',
      category: '4 Credits',
      units
    }
  ];
}

async function extractPdfTextClient(file) {
  if (typeof pdfjsLib === 'undefined') {
    throw new Error('PDF.js failed to load. Check internet connection.');
  }
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  let fullText = '';
  const maxPages = Math.min(pdf.numPages, 80);
  for (let i = 1; i <= maxPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    let lastY = null;
    let line = '';
    content.items.forEach((it) => {
      const y = it.transform ? Math.round(it.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) {
        if (line.trim()) fullText += line.trim() + '\n';
        line = '';
      }
      line += it.str || '';
      if (it.hasEOL) {
        if (line.trim()) fullText += line.trim() + '\n';
        line = '';
        lastY = null;
      } else {
        lastY = y;
      }
    });
    if (line.trim()) fullText += line.trim() + '\n';
  }
  return fullText;
}

let pendingParsedSubjects = null;
let pendingDetectedMeta = null;
let pendingMatchReport = null;
let selectedPdfFile = null;

function normalizeTextKey(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function collectSubjectTopicsSet(sub) {
  const set = new Set();
  (sub.units || []).forEach((u) => {
    (u.groups || []).forEach((g) => {
      (g.topics || []).forEach((t) => set.add(normalizeTextKey(t)));
    });
  });
  return set;
}

function analyzeMatchesForScan(subs, meta, forcedCourse, forcedYear) {
  let matchedCourse = forcedCourse || null;
  let matchedYear = forcedYear || null;

  if (!matchedCourse && meta && meta.courseName) {
    const cn = normalizeTextKey(meta.courseName);
    matchedCourse = Object.values(COURSES).find(
      (c) => normalizeTextKey(c.name) === cn || normalizeTextKey(c.fullName) === cn
    ) || null;
  }
  if (matchedCourse && !matchedYear && meta && meta.yearLabel) {
    const yl = normalizeTextKey(meta.yearLabel);
    matchedYear = Object.values(matchedCourse.years || {}).find(
      (y) => normalizeTextKey(y.label) === yl || yl.includes(normalizeTextKey(y.shortLabel))
    ) || null;
  }

  const subjectMatches = [];
  const compareSubjectInYear = (newSub, idx, cObj, yObj) => {
    const nName = normalizeTextKey(newSub.name).replace(/^\d+\s+/, '');
    const nShort = normalizeTextKey(newSub.shortName);
    const existingSub = (yObj.subjects || []).find((es) => {
      const eName = normalizeTextKey(es.name).replace(/^\d+\s+/, '');
      const eShort = normalizeTextKey(es.shortName);
      return (nName && (eName === nName || eName.includes(nName) || nName.includes(eName))) || (nShort && eShort === nShort);
    });
    if (!existingSub) return null;
    const exSet = collectSubjectTopicsSet(existingSub);
    let sameCount = 0;
    const newTopics = [];
    (newSub.units || []).forEach((u) => {
      (u.groups || []).forEach((g) => {
        (g.topics || []).forEach((t) => {
          if (exSet.has(normalizeTextKey(t))) sameCount++;
          else newTopics.push(t);
        });
      });
    });
    return {
      scannedIdx: idx,
      scannedName: newSub.name,
      courseId: cObj.id,
      courseName: cObj.name,
      yearId: yObj.id,
      yearLabel: yObj.label,
      existingId: existingSub.id,
      existingName: existingSub.name,
      sameCount,
      newTopics
    };
  };

  if (Array.isArray(subs)) {
    subs.forEach((newSub, idx) => {
      if (matchedCourse && matchedYear) {
        const m = compareSubjectInYear(newSub, idx, matchedCourse, matchedYear);
        if (m) subjectMatches.push(m);
      } else {
        // Search across ALL courses and years to find where this subject already exists!
        for (const cObj of Object.values(COURSES)) {
          for (const yObj of Object.values(cObj.years || {})) {
            const m = compareSubjectInYear(newSub, idx, cObj, yObj);
            if (m) {
              subjectMatches.push(m);
              if (!matchedCourse) matchedCourse = cObj;
              if (!matchedYear) matchedYear = yObj;
              break;
            }
          }
          if (matchedYear) break;
        }
      }
    });
  }

  return { matchedCourse, matchedYear, subjectMatches };
}

function renderVisualPreviewHtml(subjects) {
  if (!subjects || !subjects.length) return '';
  return subjects
    .map((sub) => {
      const unitsHtml = (sub.units || [])
        .map((u) => {
          const chapsHtml = (u.groups || [])
            .map(
              (g) => `
              <div style="margin-top:0.25rem;padding-left:0.5rem;">
                <div style="font-size:0.76rem;font-weight:700;color:#4f46e5;">${escapeHtml(g.name)} (${(g.topics || []).length})</div>
                <div style="font-size:0.74rem;color:#64748b;">${(g.topics || []).slice(0, 4).map(escapeHtml).join(' • ')}${(g.topics || []).length > 4 ? ' ...' : ''}</div>
              </div>
            `
            )
            .join('');
          return `
            <div style="margin-top:0.35rem;padding-top:0.35rem;border-top:1px dashed #cbd5e1;">
              <div style="font-size:0.8rem;font-weight:700;">${escapeHtml(u.title)}</div>
              ${chapsHtml}
            </div>
          `;
        })
        .join('');
      return `
        <div class="admin-user-card" style="margin-top:0.5rem;">
          <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(sub.name)} <span class="pill-code">${escapeHtml(sub.code || '')}</span></div>
          ${unitsHtml}
        </div>
      `;
    })
    .join('');
}

function renderYearEditorHtml() {
  if (!editingCourseMeta || !Array.isArray(editingSubjectsDraft)) return '';
  const subsHtml = editingSubjectsDraft
    .map((sub, si) => {
      const isOpen = expandedEditSubIdx === si;
      const unitsHtml = isOpen
        ? (sub.units || [])
            .map((u, ui) => {
              const groupsHtml = (u.groups || [])
                .map(
                  (g, gi) => `
                  <div style="margin-top:0.5rem;padding:0.5rem;border:1px solid #cbd5e1;border-radius:0.5rem;">
                    <div style="display:flex;gap:0.4rem;align-items:center;margin-bottom:0.35rem;">
                      <input type="text" class="add-syl-input" data-edit-group-name="${si}:${ui}:${gi}" value="${escapeHtml(g.name || '')}" placeholder="Chapter / Lesson name" />
                      <button type="button" data-del-edit-group="${si}:${ui}:${gi}" class="btn btn-danger-soft" style="padding:0.3rem 0.55rem;">Del Chapter</button>
                    </div>
                    <label class="add-syl-label">Topics (one per line):</label>
                    <textarea class="add-syl-textarea" style="min-height:85px;" data-edit-group-topics="${si}:${ui}:${gi}">${escapeHtml((g.topics || []).join('\n'))}</textarea>
                  </div>
                `
                )
                .join('');
              return `
                <div style="margin-top:0.6rem;padding:0.65rem;border:1px solid #94a3b8;border-radius:0.6rem;">
                  <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">
                    <input type="text" class="add-syl-input" style="flex:1;" data-edit-unit-title="${si}:${ui}" value="${escapeHtml(u.title || '')}" placeholder="Unit title" />
                    <button type="button" data-add-edit-group="${si}:${ui}" class="btn btn-outline" style="padding:0.3rem 0.6rem;">+ Chapter</button>
                    <button type="button" data-del-edit-unit="${si}:${ui}" class="btn btn-danger-soft" style="padding:0.3rem 0.6rem;">Del Unit</button>
                  </div>
                  ${groupsHtml}
                </div>
              `;
            })
            .join('')
        : '';

      return `
        <div class="admin-user-card" style="margin-top:0.55rem;">
          <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap;">
            <input type="text" class="add-syl-input" style="flex:2;min-width:160px;" data-edit-sub-name="${si}" value="${escapeHtml(sub.name || '')}" placeholder="Subject Name" />
            <input type="text" class="add-syl-input" style="flex:1;min-width:90px;" data-edit-sub-code="${si}" value="${escapeHtml(sub.code || '')}" placeholder="Code" />
            <button type="button" data-toggle-edit-sub="${si}" class="btn btn-outline">${isOpen ? 'Close Units ▲' : `Edit Units (${(sub.units || []).length}) ▼`}</button>
            <button type="button" data-del-edit-sub="${si}" class="btn btn-danger-soft">Delete Subject</button>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.4rem;align-items:center;">
            <input type="number" class="add-syl-input" style="width:82px;" data-edit-sub-ext="${si}" value="${sub.marks?.ext ?? ''}" placeholder="Ext" title="External Marks" />
            <input type="number" class="add-syl-input" style="width:82px;" data-edit-sub-int="${si}" value="${sub.marks?.int ?? ''}" placeholder="Int" title="Internal Marks" />
            <input type="number" class="add-syl-input" style="width:86px;" data-edit-sub-total="${si}" value="${sub.marks?.total ?? ''}" placeholder="Total" title="Total Marks" />
            <input type="number" class="add-syl-input" style="width:82px;" data-edit-sub-credits="${si}" value="${sub.credits ?? ''}" placeholder="Credits" title="Credits" />
            <input type="text" class="add-syl-input" style="width:92px;" data-edit-sub-ltp="${si}" value="${escapeHtml(sub.ltp || '')}" placeholder="L-T-P" title="L-T-P e.g. 3-1-0" />
            <label style="display:inline-flex;align-items:center;gap:0.3rem;font-size:0.78rem;font-weight:600;cursor:pointer;">
              <input type="checkbox" data-edit-sub-lab="${si}" ${sub.isLab ? 'checked' : ''} /> Practical Lab
            </label>
          </div>
          <div style="margin-top:0.45rem;padding:0.45rem 0.6rem;border:1px solid #fcd34d;background:#fffbeb;border-radius:0.45rem;">
            <label style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.84rem;font-weight:600;color:#92400e;cursor:pointer;">
              <input type="checkbox" data-edit-sub-pending="${si}" ${sub.missingNotice ? 'checked' : ''} />
              Syllabus Pending (Yellow Badge)
            </label>
            <div data-edit-sub-notice-wrap="${si}" class="${sub.missingNotice ? '' : 'hidden'}" style="margin-top:0.4rem;">
              <input type="text" class="add-syl-input" style="width:100%;border-color:#fcd34d;" data-edit-sub-notice="${si}" value="${escapeHtml(sub.missingNotice || '')}" placeholder="Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released." />
            </div>
          </div>
          ${
            isOpen
              ? `<div style="margin-top:0.55rem;">
                   <div class="add-syl-grid" style="margin-bottom:0.55rem;">
                     <div>
                       <label class="add-syl-label">📚 Recommended Books (1 per line)</label>
                       <textarea class="add-syl-textarea" style="min-height:70px;" data-edit-sub-books="${si}" placeholder="Author — Book Name, Publisher">${escapeHtml((sub.books || []).join('\n'))}</textarea>
                     </div>
                     <div>
                       <label class="add-syl-label">🎯 Course Outcomes / COs (1 per line)</label>
                       <textarea class="add-syl-textarea" style="min-height:70px;" data-edit-sub-cos="${si}" placeholder="CO1: ...">${escapeHtml((sub.cos || []).join('\n'))}</textarea>
                     </div>
                   </div>
                   ${unitsHtml}
                   <button type="button" data-add-edit-unit="${si}" class="btn btn-outline" style="margin-top:0.5rem;">+ Add Unit</button>
                 </div>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  return `
    <div class="add-syl-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div>
          <div style="font-weight:700;font-size:1rem;">Editing: ${escapeHtml(editingCourseMeta.courseName)} — ${escapeHtml(editingCourseMeta.yearLabel)}</div>
          <div class="unit-sub">Edit or delete any Subject, Unit, Chapter, or Topic below, then click Save Changes.</div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" id="btn-add-edit-subject" class="btn btn-outline">+ Add Subject</button>
          <button type="button" id="btn-cancel-edit-syl" class="btn btn-muted">Cancel</button>
          <button type="button" id="btn-save-edited-year" class="btn btn-primary">Save Changes</button>
        </div>
      </div>
      <div style="margin-top:0.65rem;">
        ${subsHtml || '<p class="unit-sub">No subjects left in this year.</p>'}
      </div>
    </div>
  `;
}

let promoteStudentsCache = [];

function updatePromoteSelectedCount() {
  const chks = Array.from(document.querySelectorAll('.promote-student-chk'));
  const checkedCount = chks.filter((c) => c.checked).length;
  const btn = document.getElementById('btn-promote-students');
  if (btn) {
    btn.textContent = checkedCount > 0 ? `Move ${checkedCount} Selected Student${checkedCount > 1 ? 's' : ''}` : 'Move Selected Students';
  }
  const allChk = document.getElementById('promote-select-all');
  if (allChk) {
    allChk.checked = chks.length > 0 && checkedCount === chks.length;
  }
}

function loadPromoteStudentsChecklist() {
  const listEl = document.getElementById('promote-students-list');
  const labelEl = document.getElementById('promote-select-all-label');
  const fromYr = document.getElementById('promote-from-year')?.value || '';
  if (!listEl || !fbDb) return;
  listEl.innerHTML = '<div class="unit-sub">Loading students...</div>';
  fbDb.collection('users').get().then((snap) => {
    const matched = [];
    snap.forEach((doc) => {
      const u = doc.data() || {};
      const rawYr = u.selectedYear === 'year1' ? 'bca_y1' : (u.selectedYear === 'year2' ? 'bca_y2' : u.selectedYear);
      if (rawYr === fromYr) {
        matched.push({ uid: doc.id, user: u });
      }
    });
    matched.sort((a, b) => (a.user.displayName || a.user.email || '').localeCompare(b.user.displayName || b.user.email || ''));
    promoteStudentsCache = matched;
    if (labelEl) labelEl.textContent = `Select All (${matched.length})`;
    if (matched.length === 0) {
      listEl.innerHTML = '<div class="unit-sub">No students in this semester.</div>';
      updatePromoteSelectedCount();
      return;
    }
    listEl.innerHTML = matched.map((item) => {
      const name = escapeHtml(item.user.displayName || 'Student');
      const email = escapeHtml(item.user.email || '');
      const st = getStudentStatsForYear(item.user, fromYr);
      return `
        <label style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.35rem 0.45rem;border-radius:0.4rem;border:1px solid rgba(148,163,184,0.35);cursor:pointer;">
          <span style="display:flex;align-items:center;gap:0.45rem;min-width:0;">
            <input type="checkbox" class="promote-student-chk" value="${escapeHtml(item.uid)}" />
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.82rem;">
              <strong>${name}</strong> <span style="color:#64748b;font-size:0.74rem;">${email}</span>
            </span>
          </span>
          <span style="font-size:0.74rem;font-weight:700;color:#4f46e5;white-space:nowrap;">${st.pct}%</span>
        </label>
      `;
    }).join('');
    listEl.querySelectorAll('.promote-student-chk').forEach((chk) => {
      chk.addEventListener('change', () => updatePromoteSelectedCount());
    });
    updatePromoteSelectedCount();
  }).catch(() => {
    listEl.innerHTML = '<div class="sync-error">Could not load students.</div>';
  });
}

function renderAdminAddSyllabus() {
  const container = document.getElementById('admin-year-containers');
  updateAdminModeTabs();
  if (!canAdminAddSyllabus(currentUser)) {
    container.innerHTML = '<p class="sync-error">Access denied.</p>';
    return;
  }

  if (editingCourseMeta && Array.isArray(editingSubjectsDraft)) {
    container.innerHTML = renderYearEditorHtml();
    return;
  }

  const customCoursesHtml = Object.values(COURSES)
    .map((c) => {
      const yearsRows = Object.values(c.years || {})
        .map(
          (y) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;padding:0.45rem 0;border-top:1px dashed #cbd5e1;">
            <div>
              <span style="font-weight:600;font-size:0.84rem;">${escapeHtml(y.label)}</span>
              <span class="${y.isDraft ? 'pill-warn' : 'pill-cat'}" style="margin-left:0.35rem;font-size:0.7rem;">
                ${y.isDraft ? 'Draft (Only You)' : 'Live (Public)'}
              </span>
              ${(() => {
                const pendingCnt = (y.subjects || []).filter((s) => !!s.missingNotice).length;
                return pendingCnt > 0 ? `<span class="pill-warn" style="margin-left:0.3rem;font-size:0.7rem;">⚠ ${pendingCnt} Pending</span>` : '';
              })()}
              <div class="unit-sub">${(y.subjects || []).length} subjects</div>
            </div>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <button type="button" data-preview-course="${escapeHtml(c.id)}" data-preview-year="${escapeHtml(y.id)}" class="btn btn-outline">Preview</button>
              <button type="button" data-edit-course="${escapeHtml(c.id)}" data-edit-year="${escapeHtml(y.id)}" class="btn btn-outline">Edit Subjects/Units</button>
              <button type="button" data-toggle-publish-course="${escapeHtml(c.id)}" data-toggle-publish-year="${escapeHtml(y.id)}" class="btn ${y.isDraft ? 'btn-primary' : 'btn-muted'}">${y.isDraft ? 'Publish Live' : 'Hide (Draft)'}</button>
              <button type="button" data-delete-custom-year="${escapeHtml(c.id)}" data-year-id="${escapeHtml(y.id)}" class="btn btn-danger-soft">Delete Semester</button>
            </div>
          </div>
        `
        )
        .join('');
      return `
        <div class="admin-user-card" style="margin-top:0.5rem;">
          <div style="font-weight:700;font-size:0.92rem;margin-bottom:0.35rem;">${escapeHtml(c.fullName || c.name)}</div>
          ${yearsRows}
        </div>
      `;
    })
    .join('');

  const targetOptions = ['<option value="">-- Select Existing Course &amp; Year --</option>'];
  Object.entries(COURSES).forEach(([cId, cObj]) => {
    Object.entries(cObj.years || {}).forEach(([yId, yObj]) => {
      targetOptions.push(`<option value="${escapeHtml(cId)}::${escapeHtml(yId)}">${escapeHtml(cObj.name)} — ${escapeHtml(yObj.label)}</option>`);
    });
  });
  targetOptions.push('<option value="__new__">+ Create New Custom Course / Year</option>');

  const hasDetected = !!(pendingDetectedMeta && (pendingDetectedMeta.courseName || pendingDetectedMeta.yearLabel));

  container.innerHTML = `
    <div class="add-syl-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.4rem;">
        <div style="font-weight:700;font-size:0.95rem;">Manage Courses &amp; Edit Any Subject/Unit</div>
        <button type="button" id="btn-sync-all-progress" class="btn btn-outline" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Sync &amp; Clean Progress</button>
      </div>
      ${customCoursesHtml}
    </div>

    <div class="add-syl-card">
      <button type="button" id="btn-toggle-manual-add" class="admin-year-header" style="width:100%;display:flex;justify-content:space-between;align-items:center;background:transparent;border:none;padding:0;cursor:pointer;text-align:left;color:inherit;">
        <span style="font-weight:700;font-size:0.95rem;">➕ Add Subject Manually (Multi-Unit + Marks/Books)</span>
        <span id="manual-add-arrow" style="font-size:0.85rem;color:#64748b;">▼</span>
      </button>
      <div id="manual-add-body" class="hidden" style="margin-top:0.75rem;">
        <div class="add-syl-grid">
          <div>
            <label class="add-syl-label">Select Course &amp; Semester</label>
            <select id="man-target-select" class="add-syl-input">
              ${Object.entries(COURSES).flatMap(([cid, co]) => Object.entries(co.years || {}).map(([yid, yo]) => `<option value="${escapeHtml(cid)}::${escapeHtml(yid)}">${escapeHtml(co.name)} — ${escapeHtml(yo.label)}</option>`)).join('')}
              <option value="__new__">+ Create New Course / Year / Semester</option>
            </select>
          </div>
          <div>
            <label class="add-syl-label">Paper Code (e.g. BCA401T, SEC 02)</label>
            <input id="man-sub-code" class="add-syl-input" placeholder="e.g. BCA401T" />
          </div>
          <div>
            <label class="add-syl-label">Subject Full Name *</label>
            <input id="man-sub-name" class="add-syl-input" placeholder="e.g. 1. Computer Graphics" />
          </div>
          <div>
            <label class="add-syl-label">Short Name (for card/tab)</label>
            <input id="man-sub-short" class="add-syl-input" placeholder="e.g. Computer Graphics" />
          </div>
          <div>
            <label class="add-syl-label">Category (e.g. CC I, Major, SEC, Lab)</label>
            <input id="man-sub-cat" class="add-syl-input" placeholder="e.g. Major" />
          </div>
          <div style="display:flex;align-items:flex-end;padding-bottom:0.25rem;">
            <label style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.84rem;font-weight:700;cursor:pointer;">
              <input type="checkbox" id="man-is-lab" /> 🧪 Practical / Lab Paper
            </label>
          </div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.55rem;">
          <input id="man-ext-marks" type="number" class="add-syl-input" style="width:92px;" placeholder="Ext (75)" title="External Marks" />
          <input id="man-int-marks" type="number" class="add-syl-input" style="width:92px;" placeholder="Int (25)" title="Internal Marks" />
          <input id="man-tot-marks" type="number" class="add-syl-input" style="width:98px;" placeholder="Total (100)" title="Total Marks" />
          <input id="man-credits" type="number" class="add-syl-input" style="width:92px;" placeholder="Credits (4)" title="Credits" />
          <input id="man-ltp" type="text" class="add-syl-input" style="width:105px;" placeholder="L-T-P (4-0-0)" title="L-T-P" />
        </div>
        <div id="man-new-year-fields" class="add-syl-grid hidden" style="margin-top:0.55rem;padding:0.6rem;border:1px dashed #6366f1;border-radius:0.5rem;">
          <div>
            <label class="add-syl-label">Course Name * (e.g. BCA, BBA, DU B.Com)</label>
            <input id="man-new-course-name" class="add-syl-input" value="BCA" placeholder="e.g. BCA" />
          </div>
          <div>
            <label class="add-syl-label">New Year / Semester Name *</label>
            <input id="man-new-year-label" class="add-syl-input" placeholder="e.g. 2nd Year (Semester IV)" />
          </div>
        </div>
        <div style="margin-top:0.6rem;padding:0.55rem 0.7rem;border:1px solid #fcd34d;background:#fffbeb;border-radius:0.5rem;">
          <label style="display:inline-flex;align-items:center;gap:0.45rem;font-size:0.88rem;font-weight:700;color:#92400e;cursor:pointer;">
            <input type="checkbox" id="man-pending-check" />
            Mark as Syllabus Pending (Yellow Badge — no topics yet)
          </label>
          <div id="man-pending-msg-wrap" class="hidden" style="margin-top:0.45rem;">
            <label class="add-syl-label" style="color:#92400e;">Yellow Notice Message (students ko yahi dikhega)</label>
            <input id="man-pending-msg" class="add-syl-input" style="border-color:#fcd34d;" value="Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released." />
          </div>
        </div>
        <div id="man-topics-section" style="margin-top:0.6rem;">
          <div id="man-units-container">
            <div class="man-unit-block" style="padding:0.65rem;border:1px solid #cbd5e1;border-radius:0.55rem;margin-bottom:0.55rem;">
              <div class="add-syl-grid" style="margin-top:0;">
                <div>
                  <label class="add-syl-label">Unit Title *</label>
                  <input class="add-syl-input man-unit-title" value="UNIT-I" placeholder="e.g. UNIT-I — Introduction" />
                </div>
                <div>
                  <label class="add-syl-label">Chapter / Group Name</label>
                  <input class="add-syl-input man-chap-name" value="Core Topics" placeholder="e.g. Basics" />
                </div>
              </div>
              <div style="margin-top:0.45rem;">
                <label class="add-syl-label">Topics (har line me ek topic likho)</label>
                <textarea class="add-syl-textarea man-topics" style="min-height:90px;" placeholder="Topic 1&#10;Topic 2&#10;Topic 3"></textarea>
              </div>
            </div>
          </div>
          <button type="button" id="btn-man-add-unit" class="btn btn-outline" style="margin-bottom:0.55rem;">+ Add Another Unit</button>
          <div class="add-syl-grid">
            <div>
              <label class="add-syl-label">📚 Recommended Books (optional, 1 per line)</label>
              <textarea id="man-books" class="add-syl-textarea" style="min-height:68px;" placeholder="Author — Book Name"></textarea>
            </div>
            <div>
              <label class="add-syl-label">🎯 Course Outcomes (optional, 1 per line)</label>
              <textarea id="man-cos" class="add-syl-textarea" style="min-height:68px;" placeholder="CO1: ..."></textarea>
            </div>
          </div>
        </div>
        <div style="margin-top:0.65rem;display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
          <button type="button" id="btn-save-manual-subject" class="btn btn-primary">Save Live to Semester</button>
          <button type="button" id="btn-save-manual-draft" class="btn btn-outline">Save as Draft &amp; Preview</button>
        </div>
      </div>
    </div>

    <div class="add-syl-card">
      <button type="button" id="btn-toggle-promote-box" class="admin-year-header" style="width:100%;display:flex;justify-content:space-between;align-items:center;background:transparent;border:none;padding:0;cursor:pointer;text-align:left;color:inherit;">
        <span style="font-weight:700;font-size:0.95rem;">Promote / Move Students (Single or Select All)</span>
        <span id="promote-box-arrow" style="font-size:0.85rem;color:#64748b;">▼</span>
      </button>
      <div id="promote-box-body" class="hidden" style="margin-top:0.7rem;">
        <div class="unit-sub" style="margin-bottom:0.55rem;">Ek-ek student tick karke ya Select All se kisi bhi semester me shift karo (login &amp; profile safe rahega).</div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
          <select id="promote-from-year" class="add-syl-input" style="flex:1;min-width:160px;">
            ${Object.entries(COURSES).flatMap(([cid, co]) => Object.entries(co.years || {}).map(([yid, yo]) => `<option value="${escapeHtml(yid)}" ${yid === 'bca_y2' ? 'selected' : ''}>From: ${escapeHtml(co.name)} — ${escapeHtml(yo.label)}</option>`)).join('')}
            <option value="bca_y1">From: 1st Year (Semester I) [old/deleted]</option>
          </select>
          <select id="promote-to-year" class="add-syl-input" style="flex:1;min-width:160px;">
            ${Object.entries(COURSES).flatMap(([cid, co]) => Object.entries(co.years || {}).map(([yid, yo]) => `<option value="${escapeHtml(cid)}|${escapeHtml(yid)}" ${yid === 'bca_y1_s2' ? 'selected' : ''}>To: ${escapeHtml(co.name)} — ${escapeHtml(yo.label)}</option>`)).join('')}
          </select>
        </div>
        <div style="margin-top:0.55rem;border:1px solid #cbd5e1;border-radius:0.5rem;padding:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.4rem;flex-wrap:wrap;">
            <label style="display:flex;align-items:center;gap:0.4rem;font-size:0.82rem;font-weight:700;cursor:pointer;">
              <input type="checkbox" id="promote-select-all" />
              <span id="promote-select-all-label">Select All (0)</span>
            </label>
            <button type="button" id="btn-promote-students" class="btn btn-primary" style="padding:0.35rem 0.78rem;font-size:0.78rem;">Move Selected Students</button>
          </div>
          <div id="promote-students-list" style="max-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:0.25rem;">
            <div class="unit-sub">Open this box to load students...</div>
          </div>
        </div>
      </div>
    </div>

    <div class="add-syl-card">
      <div style="font-weight:700;font-size:0.95rem;">📋 Smart Paste Syllabus (All Units at Once — 100% Free, No AI)</div>
      <div class="unit-sub" style="margin-top:0.2rem;">WhatsApp ya college PDF se syllabus copy-paste karo (ya niche PDF se raw text load karo), phir Preview karke save karo — koi galat AI output nahi!</div>
      <div class="add-syl-grid" style="margin-top:0.55rem;">
        <div>
          <label class="add-syl-label">Subject Name *</label>
          <input id="add-subject-name" class="add-syl-input" placeholder="e.g. 1. Computer Graphics" />
        </div>
        <div>
          <label class="add-syl-label">Optional: Load Raw Text from PDF</label>
          <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">
            <input id="add-pdf-file" type="file" accept="application/pdf" style="font-size:0.78rem;max-width:190px;" />
            <button type="button" id="btn-read-pdf-free" class="btn btn-outline" style="padding:0.32rem 0.6rem;">Load PDF Text</button>
          </div>
        </div>
      </div>
      <div style="margin-top:0.55rem;">
        <label class="add-syl-label">Paste Full Subject Syllabus (Unit I, Unit II... lines auto-detect ho jayengi)</label>
        <textarea id="smart-paste-text" class="add-syl-textarea" style="min-height:135px;" placeholder="Unit I - Introduction&#10;Topic 1&#10;Topic 2&#10;&#10;Unit II - Next Unit&#10;Topic 3&#10;Topic 4"></textarea>
      </div>
      <div style="margin-top:0.6rem;display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
        <button type="button" id="btn-parse-pasted-text" class="btn btn-primary">Parse &amp; Preview Units</button>
        <button type="button" id="btn-clear-paste-text" class="btn btn-muted" style="padding:0.4rem 0.7rem;font-size:0.78rem;">Clear</button>
      </div>
      <div id="add-scan-progress" class="scan-progress-wrap hidden">
        <div id="add-scan-progress-text" class="scan-progress-text">Reading PDF...</div>
        <div class="scan-progress-track">
          <div id="add-scan-progress-fill" class="scan-progress-fill" style="width: 30%;"></div>
        </div>
      </div>
      <div id="add-parse-status" class="unit-sub" style="margin-top:0.5rem;"></div>
    </div>

    <div id="add-preview-wrap" class="add-syl-card ${pendingParsedSubjects ? '' : 'hidden'}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
        <div style="font-weight:700;font-size:0.95rem;">Step 2: Confirm Course &amp; Year</div>
        <button type="button" id="btn-cancel-preview" class="btn btn-muted" style="padding:0.25rem 0.6rem;font-size:0.75rem;">✕ Cancel / Clear</button>
      </div>
      <div id="add-detected-box" class="sem-notice-banner ${hasDetected ? '' : 'hidden'}" style="margin-top:0;margin-bottom:0.65rem;flex-direction:column;align-items:flex-start;gap:0.4rem;">
        <div>
          <strong>PDF me ye mila:</strong>
          Course: <strong>${escapeHtml(pendingDetectedMeta?.courseName || 'Not found')}</strong> &bull;
          Year/Sem: <strong>${escapeHtml(pendingDetectedMeta?.yearLabel || 'Not found')}</strong>
          ${pendingMatchReport?.matchedYear ? ' <span class="pill-cat" style="margin-left:0.3rem;">Already exists in website</span>' : ''}
        </div>
        <label style="display:flex;align-items:center;gap:0.4rem;font-size:0.82rem;cursor:pointer;">
          <input type="checkbox" id="chk-use-detected" ${hasDetected ? 'checked' : ''} />
          <span>Detected Course &amp; Year me daalo (uncheck karke apni marzi se dusra/custom chuno)</span>
        </label>
      </div>
      <div id="add-manual-target-wrap" class="${hasDetected ? 'hidden' : ''}" style="margin-bottom:0.75rem;">
        <label class="add-syl-label">Select Existing Course &amp; Year (or Create Custom):</label>
        <select id="add-target-select" class="add-syl-input">
          ${targetOptions.join('')}
        </select>
        <div id="add-new-course-fields" class="add-syl-grid hidden" style="margin-top:0.55rem;">
          <div>
            <label class="add-syl-label">Custom Course Name</label>
            <input id="add-course-name" class="add-syl-input" value="${escapeHtml(pendingDetectedMeta?.courseName || '')}" placeholder="e.g. BBA" />
          </div>
          <div>
            <label class="add-syl-label">Custom Year &amp; Semester</label>
            <input id="add-year-label" class="add-syl-input" value="${escapeHtml(pendingDetectedMeta?.yearLabel || '')}" placeholder="e.g. 1st Year (Semester I)" />
          </div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;padding-top:0.5rem;border-top:1px solid #cbd5e1;">
        <div style="font-weight:700;font-size:0.95rem;">Step 3: Save Draft or Publish</div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button type="button" id="btn-save-draft-syllabus" class="btn btn-outline">Save Draft &amp; Preview on Site</button>
          <button type="button" id="btn-save-custom-syllabus" class="btn btn-primary">Publish to Everyone</button>
        </div>
      </div>
      <div id="add-visual-preview" style="margin-top:0.5rem;">
        ${renderVisualPreviewHtml(pendingParsedSubjects)}
      </div>
    </div>
  `;

  const toggleManBtn = document.getElementById('btn-toggle-manual-add');
  const manBody = document.getElementById('manual-add-body');
  const manArrow = document.getElementById('manual-add-arrow');
  if (toggleManBtn && manBody) {
    toggleManBtn.addEventListener('click', () => {
      const opening = manBody.classList.contains('hidden');
      manBody.classList.toggle('hidden');
      if (manArrow) manArrow.textContent = opening ? '▲' : '▼';
    });
  }
  const manTargetSel = document.getElementById('man-target-select');
  const manNewFields = document.getElementById('man-new-year-fields');
  if (manTargetSel && manNewFields) {
    manTargetSel.addEventListener('change', () => {
      manNewFields.classList.toggle('hidden', manTargetSel.value !== '__new__');
    });
  }
  const manPendingCheck = document.getElementById('man-pending-check');
  const manPendingWrap = document.getElementById('man-pending-msg-wrap');
  const manTopicsSection = document.getElementById('man-topics-section');
  if (manPendingCheck) {
    manPendingCheck.addEventListener('change', () => {
      const isPending = manPendingCheck.checked;
      if (manPendingWrap) manPendingWrap.classList.toggle('hidden', !isPending);
      if (manTopicsSection) manTopicsSection.classList.toggle('hidden', isPending);
    });
  }
  document.querySelectorAll('[data-edit-sub-pending]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const si = cb.getAttribute('data-edit-sub-pending');
      const wrap = document.querySelector(`[data-edit-sub-notice-wrap="${si}"]`);
      if (wrap) wrap.classList.toggle('hidden', !cb.checked);
      if (cb.checked) {
        const inp = document.querySelector(`[data-edit-sub-notice="${si}"]`);
        if (inp && !inp.value.trim()) {
          inp.value = 'Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released.';
        }
      }
    });
  });
  const togglePromoteBtn = document.getElementById('btn-toggle-promote-box');
  const promoteBody = document.getElementById('promote-box-body');
  const promoteArrow = document.getElementById('promote-box-arrow');
  if (togglePromoteBtn && promoteBody) {
    togglePromoteBtn.addEventListener('click', () => {
      const opening = promoteBody.classList.contains('hidden');
      promoteBody.classList.toggle('hidden');
      if (promoteArrow) promoteArrow.textContent = opening ? '▲' : '▼';
      if (opening) loadPromoteStudentsChecklist();
    });
  }
  const promoteFromSel = document.getElementById('promote-from-year');
  if (promoteFromSel) {
    promoteFromSel.addEventListener('change', () => loadPromoteStudentsChecklist());
  }
  const promoteAllChk = document.getElementById('promote-select-all');
  if (promoteAllChk) {
    promoteAllChk.addEventListener('change', () => {
      document.querySelectorAll('.promote-student-chk').forEach((chk) => {
        chk.checked = promoteAllChk.checked;
      });
      updatePromoteSelectedCount();
    });
  }


  const chkDet = document.getElementById('chk-use-detected');
  const manWrap = document.getElementById('add-manual-target-wrap');
  if (chkDet && manWrap) {
    chkDet.addEventListener('change', () => {
      manWrap.classList.toggle('hidden', chkDet.checked);
    });
  }
  const sel = document.getElementById('add-target-select');
  const newFields = document.getElementById('add-new-course-fields');
  if (sel && newFields) {
    sel.addEventListener('change', () => {
      const val = sel.value;
      newFields.classList.toggle('hidden', val !== '__new__');
      if (val && val !== '__new__' && val.includes('::') && pendingParsedSubjects) {
        const [cId, yId] = val.split('::');
        const cObj = COURSES[cId];
        const yObj = cObj && cObj.years[yId];
        if (cObj && yObj) {
          pendingMatchReport = analyzeMatchesForScan(pendingParsedSubjects, pendingDetectedMeta, cObj, yObj);
          renderAdminAddSyllabus();
          const newSel = document.getElementById('add-target-select');
          if (newSel) newSel.value = val;
        }
      }
    });
  }
}

let adminLoadSeq = 0;

function loadAdminDashboard() {
  adminLoadSeq++;
  const mySeq = adminLoadSeq;
  const container = document.getElementById('admin-year-containers');
  if (container) container.innerHTML = '';
  updateAdminModeTabs();
  if (adminDashboardMode === 'syllabus') {
    renderAdminAllSyllabus();
    return;
  }
  if (adminDashboardMode === 'add') {
    renderAdminAddSyllabus();
    return;
  }
  if (!isAdminUser(currentUser) || !fbDb) {
    container.innerHTML = '<p class="sync-error">Access denied.</p>';
    return;
  }
  container.innerHTML = '<p class="unit-sub">Loading student progress...</p>';
  const scope = getAdminScope(currentUser);
  const queryPromise =
    scope === '*'
      ? fbDb.collection('users').orderBy('updatedAt', 'desc').get()
      : fbDb.collection('users').where('email', 'in', scope).get();
  queryPromise
    .then((snap) => {
      if (mySeq !== adminLoadSeq || adminDashboardMode !== 'students') return;
      adminUsersCache = [];
      adminDetailState = null;
      const grouped = {};
      Object.entries(COURSES).forEach(([ck, cObj]) => {
        grouped[ck] = {};
        Object.keys(cObj.years).forEach((yk) => { grouped[ck][yk] = []; });
      });

      snap.forEach((doc) => {
        const d = doc.data();
        const norm = normalizeCourseYear(d.selectedCourse, d.selectedYear);
        const idx = adminUsersCache.length;
        adminUsersCache.push({ uid: doc.id, user: d, course: norm.course, yr: norm.year });
        if (grouped[norm.course] && grouped[norm.course][norm.year]) {
          grouped[norm.course][norm.year].push({ user: d, idx });
        }
      });

      const buildYearBox = (yrKey, title, subtitle, list) => {
        const avgPct = list.length
          ? Math.round(list.reduce((acc, item) => acc + getStudentStatsForYear(item.user, yrKey).pct, 0) / list.length)
          : 0;
        return `
          <div class="admin-year-box">
            <button type="button" data-admin-toggle="${yrKey}" class="admin-year-header">
              <div>
                <div style="font-weight:700;font-size:0.92rem;">${escapeHtml(title)}</div>
                <div style="font-size:0.75rem;color:#64748b;">${escapeHtml(subtitle)} • <strong>${list.length}</strong> students • Avg: <strong>${avgPct}%</strong></div>
              </div>
              <span style="font-size:0.76rem;font-weight:600;color:#4f46e5;">View Students ▾</span>
            </button>
            <div id="admin-box-${yrKey}" class="admin-year-body hidden">
              ${
                list.length
                  ? list.map((item) => renderAdminUserCard(item.user, yrKey, item.idx)).join('')
                  : '<p class="unit-sub">No students have signed in for this year yet.</p>'
              }
            </div>
          </div>
        `;
      };

      const buildCourseBox = (courseKey) => {
        const cCfg = COURSES[courseKey];
        const yearKeys = Object.keys(cCfg.years);
        const allCourseStudents = yearKeys.flatMap((yk) => grouped[courseKey][yk] || []);
        const courseAvg = allCourseStudents.length
          ? Math.round(
              allCourseStudents.reduce((acc, item) => {
                const yr = adminUsersCache[item.idx].yr;
                return acc + getStudentStatsForYear(item.user, yr).pct;
              }, 0) / allCourseStudents.length
            )
          : 0;
        const yearsHtml = yearKeys
          .map((yk) => {
            const yCfg = cCfg.years[yk];
            return buildYearBox(yk, `${cCfg.name} ${yCfg.shortLabel}`, yCfg.semLabel, grouped[courseKey][yk] || []);
          })
          .join('');
        return `
          <div class="admin-course-box">
            <button type="button" data-admin-course-toggle="${courseKey}" class="admin-course-header">
              <div>
                <div style="font-weight:700;font-size:1rem;">${escapeHtml(cCfg.name)} — ${escapeHtml(cCfg.fullName)}</div>
                <div style="font-size:0.78rem;color:#64748b;margin-top:0.15rem;"><strong>${allCourseStudents.length}</strong> students • Overall Avg: <strong>${courseAvg}%</strong></div>
              </div>
              <span style="font-size:0.8rem;font-weight:600;color:#4f46e5;">Open Years ▾</span>
            </button>
            <div id="admin-course-box-${courseKey}" class="admin-course-body hidden">
              ${yearsHtml}
            </div>
          </div>
        `;
      };

      if (scope !== '*') {
        container.innerHTML = adminUsersCache.length
          ? adminUsersCache.map((entry, idx) => renderAdminUserCard(entry.user, entry.yr, idx)).join('')
          : '<p class="unit-sub">No progress data found yet.</p>';
        return;
      }
      container.innerHTML = Object.keys(COURSES).map((ck) => { if (!grouped[ck]) grouped[ck] = {}; return buildCourseBox(ck); }).join('');
    })
    .catch((err) => {
      container.innerHTML = `<p class="sync-error">Could not load users: ${escapeHtml(err.message || 'Permission error')}</p>`;
    });
}

function getTopicId(unitId, groupIdx, topicIdx) {
  return `${unitId}__g${groupIdx}__t${topicIdx}`;
}

function getChapterId(unitId, groupIdx) {
  return `${unitId}__g${groupIdx}`;
}

function getChapterStats(unitId, groupIdx, group) {
  let total = 0;
  let done = 0;
  group.topics.forEach((_, ti) => {
    total++;
    if (checkedMap[getTopicId(unitId, groupIdx, ti)]) done++;
  });
  return { total, done, left: total - done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function getUnitStats(unit) {
  let total = 0;
  let done = 0;
  unit.groups.forEach((g, gi) => {
    g.topics.forEach((_, ti) => {
      total++;
      if (checkedMap[getTopicId(unit.id, gi, ti)]) done++;
    });
  });
  return { total, done, left: total - done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function getSubjectStats(subject) {
  let total = 0;
  let done = 0;
  subject.units.forEach((u) => {
    const s = getUnitStats(u);
    total += s.total;
    done += s.done;
  });
  return { total, done, left: total - done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function getOverallStats() {
  const subjects = getCurrentSubjects();
  let total = 0;
  let done = 0;
  subjects.forEach((sub) => {
    const s = getSubjectStats(sub);
    total += s.total;
    done += s.done;
  });
  return { total, done, left: total - done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function openModal(title, desc, onConfirm) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  pendingModalAction = onConfirm;
  document.getElementById('confirm-modal').classList.add('open');
}

function triggerGoogleSignIn() {
  if (!fbAuth || typeof firebase === 'undefined') {
    showToast('Sign-in requires internet connection');
    return;
  }
  const provider = new firebase.auth.GoogleAuthProvider();
  fbAuth
    .signInWithPopup(provider)
    .then(() => {
      document.getElementById('login-prompt-modal').classList.remove('open');
      showToast('Signed in with Google!');
    })
    .catch((err) => {
      if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment')) {
        fbAuth.signInWithRedirect(provider).catch(() => showToast('Could not start Google Sign-In'));
      } else {
        showToast(err.message || 'Google Sign-In failed');
      }
    });
}

function openLoginPromptModal() {
  const descEl = document.getElementById('login-prompt-desc');
  descEl.textContent =
    'Sign in with your Google account to save your progress and access it anywhere — on your laptop, mobile, or tablet. Without signing in, your ticks will reset when you close or reopen the site.';
  document.getElementById('login-prompt-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('confirm-modal').classList.remove('open');
  pendingModalAction = null;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderExamCountdown(stats) {
  const cfg = getCurrentYearConfig();
  const txtEl = document.getElementById('exam-countdown-text');
  const inpEl = document.getElementById('exam-date-input');
  const clearBtn = document.getElementById('btn-clear-exam-date');
  if (!txtEl || !inpEl) return;
  const savedDate = examDates[cfg.id] || '';
  inpEl.value = savedDate;
  if (clearBtn) clearBtn.classList.toggle('hidden', !savedDate);
  if (!savedDate) {
    txtEl.innerHTML = '📅 Set your exam date to see your daily topic target.';
    return;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(savedDate + 'T00:00:00');
  const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  if (stats.left === 0 && stats.total > 0) {
    txtEl.innerHTML = `🎉 <strong>100% Syllabus Done!</strong> Exams in ${Math.max(diffDays, 0)} day(s) — time for revision.`;
  } else if (diffDays > 0) {
    const perDay = Math.ceil(stats.left / diffDays);
    txtEl.innerHTML = `⏳ Exams in <strong>${diffDays} day${diffDays === 1 ? '' : 's'}</strong> • ${stats.left} topics left → Target: <strong>${perDay} topic${perDay === 1 ? '' : 's'}/day</strong>`;
  } else if (diffDays === 0) {
    txtEl.innerHTML = `🔥 <strong>Exam Day is Today!</strong> All the best!`;
  } else {
    txtEl.innerHTML = `📅 Exam date (${escapeHtml(savedDate)}) passed • Update date for your next exam.`;
  }
}

function renderOverall() {
  const stats = getOverallStats();
  document.getElementById('overall-percent').textContent = `${stats.pct}%`;
  document.getElementById('overall-done').textContent = stats.done;
  document.getElementById('overall-left').textContent = stats.left;
  document.getElementById('overall-total').textContent = stats.total;
  document.getElementById('overall-bar').style.width = `${stats.pct}%`;
  renderExamCountdown(stats);
  updateStreakUI();
}

function renderTabs() {
  const container = document.getElementById('subject-tabs');
  const subjects = getCurrentSubjects();
  let html = `
    <button type="button" data-tab="overview"
      class="tab-btn ${activeTab === 'overview' ? 'active-overview' : ''}">
      All Subjects
    </button>
  `;

  subjects.forEach((sub) => {
    const s = getSubjectStats(sub);
    const isActive = activeTab === sub.id;
    const badge = sub.missingNotice ? 'N/A' : `${s.pct}%`;
    html += `
      <button type="button" data-tab="${sub.id}"
        class="tab-btn ${isActive ? 'active-subject' : ''}">
        <span>${escapeHtml(sub.shortName)}</span>
        <span class="tab-badge">${badge}</span>
      </button>
    `;
  });

  container.innerHTML = html;
}

function formatSubjectMetaPills(sub) {
  const pills = [];
  if (sub.isLab) pills.push('<span class="pill-lab">🧪 Practical Lab</span>');
  if (sub.marks && sub.marks.total) {
    const mTxt = (sub.marks.ext && sub.marks.int)
      ? `${sub.marks.ext}+${sub.marks.int} = ${sub.marks.total} Marks`
      : `${sub.marks.total} Marks`;
    pills.push(`<span class="pill-marks">${escapeHtml(mTxt)}</span>`);
  }
  if (sub.credits) pills.push(`<span class="pill-credits">${escapeHtml(String(sub.credits))} Cr</span>`);
  if (sub.ltp) pills.push(`<span class="pill-code">L-T-P: ${escapeHtml(sub.ltp)}</span>`);
  return pills.length ? `<div class="sub-meta-pills">${pills.join('')}</div>` : '';
}

function renderOverview() {
  const subjects = getCurrentSubjects();
  const cfg = getCurrentYearConfig();
  let totalMarks = 0;
  let totalCredits = 0;
  let labCount = 0;
  subjects.forEach((sub) => {
    if (sub.marks && sub.marks.total) totalMarks += Number(sub.marks.total) || 0;
    if (sub.credits) totalCredits += Number(sub.credits) || 0;
    if (sub.isLab) labCount++;
  });
  const theoryCount = subjects.length - labCount;
  const summaryHtml = (totalMarks > 0 || totalCredits > 0)
    ? `<div class="sem-summary-strip">
         ${totalMarks > 0 ? `<span class="sem-summary-pill">📝 Total Marks: ${totalMarks}</span>` : ''}
         ${totalCredits > 0 ? `<span class="sem-summary-pill">🎓 Total Credits: ${totalCredits}</span>` : ''}
         <span class="sem-summary-pill">📘 Theory: ${theoryCount}${labCount > 0 ? ` • 🧪 Labs/Project: ${labCount}` : ''}</span>
       </div>`
    : '';

  let cards = '';
  subjects.forEach((sub) => {
    const s = getSubjectStats(sub);
    const unitCount = sub.units.filter((u) => !u.missingNotice).length;
    cards += `
      <div class="card sub-card">
        <div>
          <div class="sub-card-top">
            <span class="pill-code">${escapeHtml(sub.code)} • ${escapeHtml(sub.category)}</span>
            ${
              sub.missingNotice
                ? '<span class="pill-warn">Syllabus Pending</span>'
                : `<span class="sub-pct">${s.pct}%</span>`
            }
          </div>
          <h2 class="sub-title">${escapeHtml(sub.name)}</h2>
          ${formatSubjectMetaPills(sub)}
          ${
            sub.missingNotice
              ? `<p class="sub-meta" style="color:#b45309;margin-top:0.4rem;">${escapeHtml(sub.missingNotice)}</p>`
              : `
                <p class="sub-meta">${unitCount} ${unitCount === 1 ? 'unit' : 'units'} • ${s.done} of ${s.total} topics done (${s.left} left)</p>
                <div class="progress-track progress-track-sm">
                  <div class="progress-fill" style="width: ${s.pct}%"></div>
                </div>
              `
          }
        </div>
        <div class="sub-card-footer">
          <button type="button" data-open-subject="${sub.id}" class="link-btn">
            Open Checklist →
          </button>
        </div>
      </div>
    `;
  });

  const sem2Banner = cfg.sem2ComingSoon
    ? `
      <div class="sem-notice-banner">
        <span><strong>Semester II:</strong> 2nd Semester syllabus will go live once the semester begins in college.</span>
      </div>
    `
    : '';

  return `${summaryHtml}<div class="overview-grid">${cards}</div>${sem2Banner}`;
}

function renderSubjectView(sub) {
  const stats = getSubjectStats(sub);
  const allUnitsCollapsed = sub.units.length > 0 && sub.units.filter((u) => !u.missingNotice).every((u) => !!collapsedUnits[u.id]);

  let headerHtml = `
    <section class="card subject-header-card">
      <div class="subject-header-top">
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
            <span class="pill-code">${escapeHtml(sub.code)}</span>
            <span class="pill-cat">${escapeHtml(sub.category)}</span>
          </div>
          <h2 class="subject-h2">${escapeHtml(sub.name)}</h2>
          ${formatSubjectMetaPills(sub)}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
          <button type="button" data-open-sub-info="${sub.id}" class="btn btn-outline">
            📚 Books, COs &amp; Rules
          </button>
          ${
            sub.missingNotice
              ? ''
              : `
            <button type="button" data-reset-subject="${sub.id}" class="btn btn-danger-soft">
              Reset Subject
            </button>
          `
          }
        </div>
      </div>
  `;

  if (sub.missingNotice) {
    headerHtml += `
      <div class="warn-box">
        <strong>Note:</strong> ${escapeHtml(sub.missingNotice)}
      </div>
    </section>`;
    return headerHtml;
  }

  headerHtml += `
    <div style="margin-top:1rem;">
      <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.4rem;">
        <span style="font-weight:600;color:#4f46e5;">${stats.pct}% completed</span>
        <span style="color:#475569;"><strong>${stats.done}</strong> / ${stats.total} done • <strong>${stats.left}</strong> remaining</span>
      </div>
      <div class="progress-track progress-track-sm">
        <div class="progress-fill" style="width: ${stats.pct}%"></div>
      </div>
    </div>

    <div class="controls-bar">
      <div class="filter-group">
        ${['all', 'pending', 'weak', 'revise', 'completed']
          .map(
            (m) => `
          <button type="button" data-filter="${m}" class="filter-btn ${filterMode === m ? 'active' : ''}">
            ${m}
          </button>
        `
          )
          .join('')}
      </div>
      <div class="search-wrap">
        <input id="topic-search" type="search" value="${escapeHtml(searchQuery)}"
          placeholder="Search chapter or topic..." class="search-input" />
        <button type="button" id="btn-toggle-collapse" class="btn btn-outline">
          ${allUnitsCollapsed ? 'Expand All' : 'Collapse All'}
        </button>
      </div>
    </div>
  </section>
  `;

  const query = searchQuery.trim().toLowerCase();
  const forceOpenForFilter = query !== '' || filterMode !== 'all';
  let unitsHtml = '';

  sub.units.forEach((unit) => {
    if (unit.missingNotice) {
      unitsHtml += `
        <div class="card unit-card" style="border-color:#fde68a;padding:1rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
            <h3 class="unit-title">${escapeHtml(unit.title)}</h3>
            <span class="pill-warn">Syllabus Pending</span>
          </div>
          <p class="unit-sub" style="color:#b45309;">${escapeHtml(unit.missingNotice)}</p>
        </div>
      `;
      return;
    }

    const uStats = getUnitStats(unit);
    const isUnitOpen = forceOpenForFilter || !collapsedUnits[unit.id];
    const allUnitDone = uStats.total > 0 && uStats.done === uStats.total;

    let chaptersHtml = '';
    let visibleTopicCount = 0;

    unit.groups.forEach((group, gi) => {
      const chapId = getChapterId(unit.id, gi);
      const cStats = getChapterStats(unit.id, gi, group);
      const isChapOpen = forceOpenForFilter || !collapsedChapters[chapId];
      const allChapDone = cStats.total > 0 && cStats.done === cStats.total;

      let topicsHtml = '';
      group.topics.forEach((topic, ti) => {
        const tid = getTopicId(unit.id, gi, ti);
        const isChecked = !!checkedMap[tid];
        const tag = topicTags[tid] || '';

        if (filterMode === 'pending' && isChecked) return;
        if (filterMode === 'completed' && !isChecked) return;
        if (filterMode === 'weak' && tag !== 'weak') return;
        if (filterMode === 'revise' && tag !== 'revise') return;
        if (query && !topic.toLowerCase().includes(query) && !group.name.toLowerCase().includes(query)) return;

        visibleTopicCount++;
        const tagLabel = tag === 'weak' ? '🔴 Weak' : tag === 'revise' ? '🟡 Revise' : '+ Tag';
        const tagCls = tag === 'weak' ? 'tag-weak' : tag === 'revise' ? 'tag-revise' : '';
        topicsHtml += `
          <div class="topic-item-wrap">
            <label class="topic-row">
              <input type="checkbox" data-topic-id="${tid}" ${isChecked ? 'checked' : ''} />
              <span>${escapeHtml(topic)}</span>
            </label>
            <button type="button" data-cycle-tag="${tid}" class="btn-topic-tag ${tagCls}" title="Mark as Revise or Weak">${tagLabel}</button>
          </div>
        `;
      });

      if (topicsHtml) {
        chaptersHtml += `
          <div class="chapter-card">
            <div class="chapter-header ${isChapOpen ? '' : 'collapsed'}">
              <button type="button" data-toggle-chapter="${chapId}" class="chapter-toggle">
                <span class="chapter-arrow ${isChapOpen ? 'open' : ''}">▶</span>
                <div>
                  <div class="chapter-title">${escapeHtml(group.name)}</div>
                  <div class="chapter-sub">${cStats.done}/${cStats.total} done • ${cStats.left} left (${cStats.pct}%)</div>
                </div>
              </button>
              <div class="chapter-actions">
                <div class="chapter-mini-bar">
                  <div class="progress-fill" style="width: ${cStats.pct}%"></div>
                </div>
                <button type="button" data-mark-chapter="${chapId}" data-mark-val="${allChapDone ? '0' : '1'}"
                  class="btn-chapter-done ${allChapDone ? 'done' : ''}">
                  ${allChapDone ? '✓ Done' : 'Mark Done'}
                </button>
              </div>
            </div>
            <div class="chapter-body ${isChapOpen ? '' : 'hidden'}">
              ${topicsHtml}
            </div>
          </div>
        `;
      }
    });

    if (forceOpenForFilter && visibleTopicCount === 0) {
      return;
    }

    unitsHtml += `
      <div class="card unit-card">
        <div class="unit-header ${isUnitOpen ? '' : 'collapsed'}">
          <button type="button" data-toggle-unit="${unit.id}" class="unit-toggle">
            <span class="unit-arrow ${isUnitOpen ? 'open' : ''}">▶</span>
            <div>
              <h3 class="unit-title">${escapeHtml(unit.title)}</h3>
              <p class="unit-sub">${unit.groups.length} ${unit.groups.length === 1 ? 'chapter' : 'chapters'} • ${uStats.done}/${uStats.total} done • ${uStats.left} left (${uStats.pct}%)</p>
            </div>
          </button>
          <div class="unit-actions">
            <div class="unit-mini-bar">
              <div class="progress-fill progress-fill-green" style="width: ${uStats.pct}%"></div>
            </div>
            <button type="button" data-mark-unit="${unit.id}" data-mark-val="${allUnitDone ? '0' : '1'}"
              class="btn-unit-done ${allUnitDone ? 'done' : ''}">
              ${allUnitDone ? '✓ Completed' : 'Mark Unit Done'}
            </button>
          </div>
        </div>
        <div class="unit-body ${isUnitOpen ? '' : 'hidden'}">
          ${chaptersHtml || '<p class="unit-sub" style="padding:0.5rem;">No matching topics.</p>'}
        </div>
      </div>
    `;
  });

  if (!unitsHtml) {
    unitsHtml = `
      <div class="card" style="padding:2rem;text-align:center;">
        <p class="unit-sub">No topics match your current filter or search.</p>
      </div>
    `;
  }

  return headerHtml + unitsHtml;
}

function render() {
  renderOverall();
  renderTabs();
  const main = document.getElementById('main-content');
  const subjects = getCurrentSubjects();
  if (activeTab === 'overview') {
    main.innerHTML = renderOverview();
  } else {
    const sub = subjects.find((s) => s.id === activeTab);
    main.innerHTML = sub ? renderSubjectView(sub) : renderOverview();
  }

  const searchEl = document.getElementById('topic-search');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const newSearch = document.getElementById('topic-search');
      if (newSearch) {
        newSearch.focus();
        newSearch.setSelectionRange(pos, pos);
      }
    });
  }
}

// Header Course & Year Selector Events
document.getElementById('course-bar').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-select-course]');
  if (!btn) return;
  const cId = btn.getAttribute('data-select-course');
  if (!COURSES[cId]) return;
  setCourseAndYear(cId, COURSES[cId].defaultYear, true);
});

document.getElementById('year-bar').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-select-year]');
  if (!btn) return;
  setCourseAndYear(selectedCourse, btn.getAttribute('data-select-year'), true);
});

// Modal Course & Year Picker Events
document.getElementById('modal-course-bar').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-modal-course]');
  if (!btn) return;
  modalCourse = btn.getAttribute('data-modal-course');
  renderModalYearChoices();
});

document.getElementById('modal-year-choices').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-pick-year]');
  if (!btn) return;
  const cId = btn.getAttribute('data-pick-course');
  const yr = btn.getAttribute('data-pick-year');
  document.getElementById('year-picker-modal').classList.remove('open');
  setCourseAndYear(cId, yr, true);
  const cCfg = COURSES[cId];
  const yCfg = cCfg && cCfg.years[yr];
  if (yCfg) showToast(`${yCfg.semLabel} selected!`);
});

document.getElementById('year-picker-close').addEventListener('click', () => {
  document.getElementById('year-picker-modal').classList.remove('open');
});

// Tab & Content Events
document.getElementById('subject-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-tab]');
  if (!btn) return;
  activeTab = btn.getAttribute('data-tab');
  filterMode = 'all';
  searchQuery = '';
  render();
});

function openSubjectInfoModal(subId) {
  const sub = getCurrentSubjects().find((s) => s.id === subId);
  if (!sub) return;
  const modal = document.getElementById('subject-info-modal');
  const titleEl = document.getElementById('sub-info-title');
  const subTitleEl = document.getElementById('sub-info-subtitle');
  const bodyEl = document.getElementById('sub-info-body');
  if (!modal || !bodyEl) return;

  titleEl.textContent = sub.name;
  subTitleEl.textContent = `${sub.code || ''} • ${sub.category || ''}`;

  let html = '';
  if (sub.marks || sub.credits || sub.ltp) {
    const m = sub.marks || {};
    html += `
      <div class="info-section-box">
        <div class="info-section-title">📊 Marks &amp; Credit Breakup</div>
        <div class="sub-meta-pills" style="margin:0;">
          ${m.ext ? `<span class="pill-marks">External: ${m.ext}</span>` : ''}
          ${m.int ? `<span class="pill-marks">Internal: ${m.int}</span>` : ''}
          ${m.total ? `<span class="pill-marks">Total: ${m.total} Marks</span>` : ''}
          ${sub.credits ? `<span class="pill-credits">Credits: ${sub.credits}</span>` : ''}
          ${sub.ltp ? `<span class="pill-code">L-T-P: ${escapeHtml(sub.ltp)}</span>` : ''}
        </div>
      </div>
    `;
  }
  if (Array.isArray(sub.cos) && sub.cos.length) {
    html += `
      <div class="info-section-box">
        <div class="info-section-title">🎯 Course Outcomes (COs)</div>
        <ul class="info-list">${sub.cos.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
      </div>
    `;
  }
  if (Array.isArray(sub.books) && sub.books.length) {
    html += `
      <div class="info-section-box">
        <div class="info-section-title">📚 Recommended Reference Books</div>
        <ol class="info-list">${sub.books.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ol>
      </div>
    `;
  }
  html += `
    <div class="info-section-box" style="margin-bottom:0;">
      <div class="info-section-title">📌 RMLAU Exam Pattern &amp; Attendance Rules</div>
      <ul class="info-list">
        <li><strong>External Exam:</strong> 75 Marks (2 hours, Subjective) | <strong>Internal:</strong> 25 Marks (15 Sessional + 5 Assignment + 5 Presentation/Quiz/GD).</li>
        <li><strong>Attendance:</strong> Minimum 75% overall attendance and 60% in each theory/practical subject required for semester exams.</li>
        <li><strong>NEP Credits:</strong> 40 Credits (1st Year Certificate) • 80 Credits (2nd Year Diploma) • 120 Credits (3-Year BCA Degree).</li>
      </ul>
    </div>
  `;
  bodyEl.innerHTML = html;
  modal.classList.add('open');
}

document.getElementById('sub-info-close')?.addEventListener('click', () => {
  document.getElementById('subject-info-modal').classList.remove('open');
});
document.getElementById('subject-info-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'subject-info-modal') {
    document.getElementById('subject-info-modal').classList.remove('open');
  }
});

document.getElementById('exam-date-input')?.addEventListener('change', (e) => {
  const cfg = getCurrentYearConfig();
  const val = e.target.value;
  if (val) examDates[cfg.id] = val;
  else delete examDates[cfg.id];
  saveState();
  renderOverall();
  showToast(val ? 'Exam date saved!' : 'Exam date cleared');
});

document.getElementById('btn-clear-exam-date')?.addEventListener('click', () => {
  const cfg = getCurrentYearConfig();
  delete examDates[cfg.id];
  saveState();
  renderOverall();
  showToast('Exam date cleared');
});

document.getElementById('main-content').addEventListener('click', (e) => {
  const infoBtn = e.target.closest('[data-open-sub-info]');
  if (infoBtn) {
    openSubjectInfoModal(infoBtn.getAttribute('data-open-sub-info'));
    return;
  }

  const tagBtn = e.target.closest('[data-cycle-tag]');
  if (tagBtn) {
    const tid = tagBtn.getAttribute('data-cycle-tag');
    const cur = topicTags[tid] || '';
    if (!cur) topicTags[tid] = 'revise';
    else if (cur === 'revise') topicTags[tid] = 'weak';
    else delete topicTags[tid];
    saveState();
    render();
    return;
  }

  const openSub = e.target.closest('[data-open-subject]');
  if (openSub) {
    activeTab = openSub.getAttribute('data-open-subject');
    filterMode = 'all';
    searchQuery = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) {
    filterMode = filterBtn.getAttribute('data-filter');
    render();
    return;
  }

  const toggleUnit = e.target.closest('[data-toggle-unit]');
  if (toggleUnit) {
    const uid = toggleUnit.getAttribute('data-toggle-unit');
    if (collapsedUnits[uid]) delete collapsedUnits[uid];
    else collapsedUnits[uid] = true;
    saveCollapseState();
    render();
    return;
  }

  const toggleChapter = e.target.closest('[data-toggle-chapter]');
  if (toggleChapter) {
    const cid = toggleChapter.getAttribute('data-toggle-chapter');
    if (collapsedChapters[cid]) delete collapsedChapters[cid];
    else collapsedChapters[cid] = true;
    saveCollapseState();
    render();
    return;
  }

  const markChapter = e.target.closest('[data-mark-chapter]');
  if (markChapter) {
    const cid = markChapter.getAttribute('data-mark-chapter');
    const val = markChapter.getAttribute('data-mark-val') === '1';
    const [uid, gPart] = cid.split('__g');
    const gi = parseInt(gPart, 10);
    const sub = getCurrentSubjects().find((s) => s.id === activeTab);
    const unit = sub && sub.units.find((u) => u.id === uid);
    const group = unit && unit.groups[gi];
    if (group) {
      group.topics.forEach((_, ti) => {
        const tid = getTopicId(unit.id, gi, ti);
        if (val) checkedMap[tid] = true;
        else delete checkedMap[tid];
      });
      saveState();
      render();
      showToast(val ? `${group.name} marked complete` : `${group.name} unchecked`);
      if (!currentUser && val && !promptDismissedThisSession) {
        guestTickCount += 3;
        openLoginPromptModal();
      }
    }
    return;
  }

  const markUnit = e.target.closest('[data-mark-unit]');
  if (markUnit) {
    const uid = markUnit.getAttribute('data-mark-unit');
    const val = markUnit.getAttribute('data-mark-val') === '1';
    const sub = getCurrentSubjects().find((s) => s.id === activeTab);
    const unit = sub && sub.units.find((u) => u.id === uid);
    if (unit) {
      unit.groups.forEach((g, gi) => {
        g.topics.forEach((_, ti) => {
          const tid = getTopicId(unit.id, gi, ti);
          if (val) checkedMap[tid] = true;
          else delete checkedMap[tid];
        });
      });
      saveState();
      render();
      showToast(val ? `${unit.title} marked complete` : `${unit.title} unchecked`);
      if (!currentUser && val && !promptDismissedThisSession) {
        guestTickCount += 3;
        openLoginPromptModal();
      }
    }
    return;
  }

  const resetSub = e.target.closest('[data-reset-subject]');
  if (resetSub) {
    const sid = resetSub.getAttribute('data-reset-subject');
    const sub = getCurrentSubjects().find((s) => s.id === sid);
    if (!sub) return;
    openModal(
      `Reset ${sub.shortName}?`,
      `This will uncheck all completed topics in ${sub.name}.`,
      () => {
        sub.units.forEach((u) => {
          u.groups.forEach((g, gi) => {
            g.topics.forEach((_, ti) => {
              delete checkedMap[getTopicId(u.id, gi, ti)];
            });
          });
        });
        saveState();
        render();
        showToast(`${sub.shortName} progress reset`);
      }
    );
    return;
  }

  if (e.target.closest('#btn-toggle-collapse')) {
    const sub = getCurrentSubjects().find((s) => s.id === activeTab);
    if (sub) {
      const validUnits = sub.units.filter((u) => !u.missingNotice);
      const allCollapsed = validUnits.every((u) => !!collapsedUnits[u.id]);
      validUnits.forEach((u) => {
        if (allCollapsed) {
          delete collapsedUnits[u.id];
          u.groups.forEach((_, gi) => {
            delete collapsedChapters[getChapterId(u.id, gi)];
          });
        } else {
          collapsedUnits[u.id] = true;
          u.groups.forEach((_, gi) => {
            collapsedChapters[getChapterId(u.id, gi)] = true;
          });
        }
      });
      saveCollapseState();
      render();
    }
  }
});

document.getElementById('main-content').addEventListener('change', (e) => {
  const cb = e.target.closest('input[type="checkbox"][data-topic-id]');
  if (!cb) return;
  const tid = cb.getAttribute('data-topic-id');
  if (cb.checked) {
    checkedMap[tid] = true;
    recordStudyActivity();
    if (!currentUser) {
      guestTickCount++;
      if (guestTickCount >= 3 && !promptDismissedThisSession) {
        openLoginPromptModal();
      }
    }
  } else {
    delete checkedMap[tid];
  }
  saveState();
  render();
});

document.getElementById('btn-reset-all').addEventListener('click', () => {
  const cfg = getCurrentYearConfig();
  openModal(
    `Reset ${cfg.semLabel} Progress?`,
    `This will uncheck every topic in ${cfg.semLabel}.`,
    () => {
      cfg.subjects.forEach((sub) => {
        sub.units.forEach((u) => {
          u.groups.forEach((g, gi) => {
            g.topics.forEach((_, ti) => {
              delete checkedMap[getTopicId(u.id, gi, ti)];
            });
          });
        });
      });
      saveState();
      render();
      showToast(`${cfg.semLabel} progress reset`);
    }
  );
});

document.getElementById('modal-cancel').addEventListener('click', closeModal);
document.getElementById('modal-confirm').addEventListener('click', () => {
  if (typeof pendingModalAction === 'function') {
    pendingModalAction();
  }
  closeModal();
});
document.getElementById('confirm-modal').addEventListener('click', (e) => {
  if (e.target.id === 'confirm-modal') closeModal();
});

// Google Sign-In & Prompt Modal Events
document.getElementById('btn-google-login').addEventListener('click', triggerGoogleSignIn);
document.getElementById('btn-prompt-google-login').addEventListener('click', triggerGoogleSignIn);

function closeLoginPrompt() {
  promptDismissedThisSession = true;
  document.getElementById('login-prompt-modal').classList.remove('open');
}
document.getElementById('btn-prompt-later').addEventListener('click', closeLoginPrompt);
document.getElementById('login-prompt-close').addEventListener('click', closeLoginPrompt);
document.getElementById('login-prompt-modal').addEventListener('click', (e) => {
  if (e.target.id === 'login-prompt-modal') closeLoginPrompt();
});

document.getElementById('btn-user-pill').addEventListener('click', () => {
  document.getElementById('account-modal').classList.add('open');
});

document.getElementById('account-modal-close').addEventListener('click', () => {
  document.getElementById('account-modal').classList.remove('open');
});

document.getElementById('account-modal').addEventListener('click', (e) => {
  if (e.target.id === 'account-modal') {
    document.getElementById('account-modal').classList.remove('open');
  }
});

document.getElementById('btn-change-year').addEventListener('click', () => {
  document.getElementById('account-modal').classList.remove('open');
  openCourseYearPickerModal();
});

document.getElementById('btn-sync-now').addEventListener('click', () => {
  pushToCloud();
  showToast('Synced to cloud');
});

document.getElementById('btn-sync-signout').addEventListener('click', () => {
  if (fbAuth) {
    fbAuth.signOut().then(() => {
      document.getElementById('account-modal').classList.remove('open');
      showToast('Logged out');
    });
  }
});

// Admin Dashboard Events
document.getElementById('btn-admin-panel').addEventListener('click', () => {
  adminDashboardMode = 'students';
  document.getElementById('admin-modal').classList.add('open');
  loadAdminDashboard();
});

document.getElementById('admin-mode-tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-admin-mode]');
  if (!btn) return;
  adminDashboardMode = btn.getAttribute('data-admin-mode');
  loadAdminDashboard();
});

document.getElementById('btn-admin-refresh').addEventListener('click', () => {
  loadAdminDashboard();
});

document.getElementById('admin-modal-close').addEventListener('click', () => {
  document.getElementById('admin-modal').classList.remove('open');
});

document.getElementById('admin-modal').addEventListener('click', (e) => {
  if (e.target.id === 'admin-modal') {
    document.getElementById('admin-modal').classList.remove('open');
  }
});

document.getElementById('admin-year-containers').addEventListener('click', (e) => {
  const sylCourseToggle = e.target.closest('[data-admin-syl-course]');
  if (sylCourseToggle) {
    const cKey = sylCourseToggle.getAttribute('data-admin-syl-course');
    const body = document.getElementById(`admin-syl-course-${cKey}`);
    if (body) body.classList.toggle('hidden');
    return;
  }

  const sylYearToggle = e.target.closest('[data-admin-syl-year]');
  if (sylYearToggle) {
    const yKey = sylYearToggle.getAttribute('data-admin-syl-year');
    const body = document.getElementById(`admin-syl-box-${yKey}`);
    if (body) body.classList.toggle('hidden');
    return;
  }

  const courseToggle = e.target.closest('[data-admin-course-toggle]');
  if (courseToggle) {
    const cKey = courseToggle.getAttribute('data-admin-course-toggle');
    const body = document.getElementById(`admin-course-box-${cKey}`);
    if (body) body.classList.toggle('hidden');
    return;
  }

  const toggleBtn = e.target.closest('[data-admin-toggle]');
  if (toggleBtn) {
    const yrKey = toggleBtn.getAttribute('data-admin-toggle');
    const body = document.getElementById(`admin-box-${yrKey}`);
    if (body) body.classList.toggle('hidden');
    return;
  }

  const resetSubBtn = e.target.closest('[data-admin-reset-sub]');
  if (resetSubBtn && fbDb && canAdminAddSyllabus(currentUser)) {
    const [idxStr, subId] = resetSubBtn.getAttribute('data-admin-reset-sub').split('::');
    const idx = parseInt(idxStr, 10);
    const entry = adminUsersCache[idx];
    if (!entry || !entry.uid) return;
    const cfg = COURSES[entry.course]?.years?.[entry.yr];
    const sub = cfg?.subjects?.find((s) => s.id === subId);
    if (!sub) return;
    openModal(
      `Reset ${sub.shortName}?`,
      `This will uncheck all topics of ${sub.name} for ${entry.user.displayName || entry.user.email}.`,
      () => {
        const nextMap = { ...(entry.user.checkedMap || {}) };
        (sub.units || []).forEach((u) => {
          (u.groups || []).forEach((g, gi) => {
            (g.topics || []).forEach((_, ti) => {
              delete nextMap[getTopicId(u.id, gi, ti)];
            });
          });
        });
        const patch = computePayloadForStudentMap(entry.user, nextMap);
        fbDb.collection('users').doc(entry.uid).set(patch, { merge: true }).then(() => {
          entry.user = { ...entry.user, ...patch };
          renderAdminStudentDetail(idx, adminDetailState ? adminDetailState.filter : 'all');
          showToast(`${sub.shortName} reset for student!`);
        }).catch((err) => showToast(err.message || 'Reset failed (check Firestore Rules)'));
      }
    );
    return;
  }

  const clearStuBtn = e.target.closest('[data-admin-clear-student]');
  if (clearStuBtn && fbDb && canAdminAddSyllabus(currentUser)) {
    const idx = parseInt(clearStuBtn.getAttribute('data-admin-clear-student'), 10);
    const entry = adminUsersCache[idx];
    if (!entry || !entry.uid) return;
    openModal(
      'Clear All Student Progress?',
      `This will reset ALL completed topics to 0% for ${entry.user.displayName || entry.user.email}.`,
      () => {
        const patch = computePayloadForStudentMap(entry.user, {});
        fbDb.collection('users').doc(entry.uid).set(patch, { merge: true }).then(() => {
          entry.user = { ...entry.user, ...patch };
          renderAdminStudentDetail(idx, 'all');
          showToast('Student progress cleared!');
        }).catch((err) => showToast(err.message || 'Clear failed (check Firestore Rules)'));
      }
    );
    return;
  }

  const removeStuBtn = e.target.closest('[data-admin-remove-student]');
  if (removeStuBtn && fbDb && canAdminAddSyllabus(currentUser)) {
    const idx = parseInt(removeStuBtn.getAttribute('data-admin-remove-student'), 10);
    const entry = adminUsersCache[idx];
    if (!entry || !entry.uid) return;
    openModal(
      'Remove Student from Website?',
      `This removes ${entry.user.displayName || entry.user.email} from the leaderboard and student list (they are not blocked and can sign in again anytime).`,
      () => {
        fbDb.collection('users').doc(entry.uid).delete().then(() => {
          loadAdminDashboard();
          showToast('Student removed!');
        }).catch((err) => showToast(err.message || 'Remove failed (check Firestore Rules)'));
      }
    );
    return;
  }

  const viewStudent = e.target.closest('[data-admin-view-student]');
  if (viewStudent) {
    const idx = parseInt(viewStudent.getAttribute('data-admin-view-student'), 10);
    renderAdminStudentDetail(idx, 'all');
    return;
  }

  if (e.target.closest('#btn-admin-back')) {
    loadAdminDashboard();
    return;
  }

  const filterBtn = e.target.closest('[data-admin-detail-filter]');
  if (filterBtn && adminDetailState) {
    renderAdminStudentDetail(adminDetailState.idx, filterBtn.getAttribute('data-admin-detail-filter'));
    return;
  }

  const delCourse = e.target.closest('[data-delete-custom-course]');
  if (delCourse && fbDb && canAdminAddSyllabus(currentUser)) {
    const cid = delCourse.getAttribute('data-delete-custom-course');
    fbDb.collection('courses').doc(cid).delete().then(() => {
      delete COURSES[cid];
      updateYearUI();
      render();
      renderAdminAddSyllabus();
      showToast('Custom course deleted');
    }).catch((err) => showToast(err.message || 'Delete failed'));
    return;
  }

  if (e.target.closest('#btn-cancel-preview')) {
    pendingParsedSubjects = null;
    pendingDetectedMeta = null;
    pendingMatchReport = null;
    document.getElementById('add-preview-wrap')?.classList.add('hidden');
    const st = document.getElementById('add-parse-status');
    if (st) st.textContent = '';
    showToast('Preview cleared');
    return;
  }

  if (e.target.closest('#btn-clear-paste-text')) {
    const ta = document.getElementById('smart-paste-text');
    if (ta) ta.value = '';
    const st = document.getElementById('add-parse-status');
    if (st) st.textContent = '';
    return;
  }

  if (e.target.closest('#btn-read-pdf-free')) {
    const fileInput = document.getElementById('add-pdf-file');
    const statusEl = document.getElementById('add-parse-status');
    const progWrap = document.getElementById('add-scan-progress');
    const progText = document.getElementById('add-scan-progress-text');
    const progFill = document.getElementById('add-scan-progress-fill');
    const ta = document.getElementById('smart-paste-text');
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (!file) {
      statusEl.className = 'sync-error';
      statusEl.textContent = 'Pehle ek PDF file select karo.';
      return;
    }
    if (progWrap) progWrap.classList.remove('hidden');
    if (progFill) progFill.style.width = '40%';
    if (progText) progText.textContent = 'Reading text from PDF...';
    statusEl.className = 'unit-sub';
    statusEl.textContent = '';
    extractPdfTextClient(file)
      .then((txt) => {
        if (progWrap) progWrap.classList.add('hidden');
        if (!txt || !txt.trim()) {
          statusEl.className = 'sync-error';
          statusEl.textContent = 'PDF me selectable text nahi mila (scanned photo PDF hai).';
          return;
        }
        if (ta) ta.value = txt.trim();
        statusEl.className = 'unit-sub';
        statusEl.textContent = 'PDF text box me load ho gaya! Jo extra lines hon unhe delete karke "Parse & Preview Units" dabao.';
      })
      .catch((err) => {
        if (progWrap) progWrap.classList.add('hidden');
        statusEl.className = 'sync-error';
        statusEl.textContent = `Error: ${err.message || 'Could not read PDF'}`;
      });
    return;
  }

  if (e.target.closest('#btn-parse-pasted-text')) {
    const rawTxt = (document.getElementById('smart-paste-text')?.value || '').trim();
    const subName = (document.getElementById('add-subject-name')?.value || '').trim();
    const statusEl = document.getElementById('add-parse-status');
    if (!rawTxt) {
      statusEl.className = 'sync-error';
      statusEl.textContent = 'Pehle syllabus text paste karo.';
      return;
    }
    const subs = parsePlainTextSyllabus(rawTxt, subName);
    if (!subs.length) {
      statusEl.className = 'sync-error';
      statusEl.textContent = 'Units/Topics nahi mile. Ensure lines me "Unit I", "Unit II" jaisi headings hon.';
      return;
    }
    const meta = detectCourseAndYearFromText(rawTxt);
    pendingParsedSubjects = subs;
    pendingMatchReport = analyzeMatchesForScan(subs, meta);
    pendingDetectedMeta = {
      courseName: meta.courseName || (pendingMatchReport.matchedCourse ? pendingMatchReport.matchedCourse.name : ''),
      yearLabel: meta.yearLabel || (pendingMatchReport.matchedYear ? pendingMatchReport.matchedYear.label : '')
    };
    renderAdminAddSyllabus();
    const newSt = document.getElementById('add-parse-status');
    if (newSt) {
      newSt.className = 'unit-sub';
      newSt.textContent = `Parsed successfully! ${subs[0].units.length} unit(s) ready — niche Step 2 & 3 me confirm karke Save karo.`;
    }
    return;
  }

  const saveCustomCourse = (isDraft, openPreviewAfter) => {
    if (!fbDb || !canAdminAddSyllabus(currentUser)) return;
    const statusEl = document.getElementById('add-parse-status');
    if (!pendingParsedSubjects || !pendingParsedSubjects.length) {
      statusEl.textContent = 'Pehle Step 1 me PDF read karo.';
      return;
    }

    const useDetected = document.getElementById('chk-use-detected')?.checked && pendingDetectedMeta && pendingDetectedMeta.courseName && pendingDetectedMeta.yearLabel;
    let cId, cName, yId, yLabel, subjectsToSave;

    if (useDetected) {
      cName = pendingDetectedMeta.courseName;
      yLabel = pendingDetectedMeta.yearLabel;
      const matchedCourse = Object.values(COURSES).find(
        (c) => c.name.toLowerCase() === cName.toLowerCase() || (c.fullName && c.fullName.toLowerCase() === cName.toLowerCase())
      );
      if (matchedCourse) {
        cId = matchedCourse.id;
        cName = matchedCourse.name;
        const matchedYear = Object.values(matchedCourse.years || {}).find(
          (y) => y.label.toLowerCase() === yLabel.toLowerCase() || yLabel.toLowerCase().includes(y.shortLabel.toLowerCase())
        );
        if (matchedYear) {
          yId = matchedYear.id;
          yLabel = matchedYear.label;
          const mergeMode = document.querySelector('input[name="merge-mode"]:checked')?.value || 'add_new';
          if (mergeMode === 'merge_new' && pendingMatchReport?.subjectMatches?.length) {
            const cloned = JSON.parse(JSON.stringify(matchedYear.subjects || []));
            pendingParsedSubjects.forEach((newSub, idx) => {
              const m = pendingMatchReport.subjectMatches.find((x) => x.scannedIdx === idx);
              if (!m) {
                cloned.push(newSub);
              } else if (m.newTopics.length > 0) {
                const targetSub = cloned.find((es) => es.id === m.existingId);
                if (targetSub) {
                  const lastUnit = targetSub.units && targetSub.units[targetSub.units.length - 1];
                  if (lastUnit && lastUnit.groups && lastUnit.groups.length) {
                    lastUnit.groups.push({ name: 'Newly Added Topics', topics: m.newTopics });
                  } else {
                    targetSub.units = targetSub.units || [];
                    targetSub.units.push({ id: `${targetSub.id}_u_new_${Date.now().toString(36)}`, title: 'Newly Added Topics', groups: [{ name: 'Topics', topics: m.newTopics }] });
                  }
                }
              }
            });
            subjectsToSave = cloned;
          } else {
            subjectsToSave = [...(matchedYear.subjects || []), ...pendingParsedSubjects];
          }
        } else {
          yId = `${cId}_${yLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}`;
          subjectsToSave = pendingParsedSubjects;
        }
      } else {
        cId = cName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
        yId = `${cId}_${yLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}`;
        subjectsToSave = pendingParsedSubjects;
      }
    } else {
      const targetVal = document.getElementById('add-target-select') ? document.getElementById('add-target-select').value : '';
      if (!targetVal) {
        statusEl.textContent = 'Step 2 me Course & Year select karo (ya Custom create karo)!';
        showToast('Select Course & Year in Step 2');
        return;
      }
      if (targetVal !== '__new__' && targetVal.includes('::')) {
        const parts = targetVal.split('::');
        cId = parts[0];
        yId = parts[1];
        const cObj = COURSES[cId];
        const yObj = cObj && cObj.years[yId];
        cName = cObj.name;
        yLabel = yObj.label;
        subjectsToSave = [...(yObj.subjects || []), ...pendingParsedSubjects];
      } else {
        cName = (document.getElementById('add-course-name').value || '').trim();
        yLabel = (document.getElementById('add-year-label').value || '').trim();
        if (!cName || !yLabel) {
          statusEl.textContent = 'Custom Course Name aur Year & Semester dono bharo.';
          return;
        }
        cId = cName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
        yId = `${cId}_${yLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}`;
        subjectsToSave = pendingParsedSubjects;
      }
    }

    const shortYr = yLabel.split('(')[0].trim() || yLabel;
    const existingYear = COURSES[cId] && COURSES[cId].years[yId];
    const yearObj = {
      id: yId,
      label: yLabel,
      shortLabel: (existingYear && existingYear.shortLabel) || shortYr,
      semLabel: (existingYear && existingYear.semLabel) || `${cName} ${yLabel}`,
      subjects: subjectsToSave,
      isDraft: !!isDraft,
      sem2ComingSoon: !!(existingYear && existingYear.sem2ComingSoon)
    };
    const existing = COURSES[cId];
    const mergedYears = existing ? { ...existing.years, [yId]: yearObj } : { [yId]: yearObj };
    const docPayload = {
      id: cId,
      name: cName,
      fullName: (existing && existing.fullName) || cName,
      defaultYear: existing ? existing.defaultYear : yId,
      years: mergedYears,
      deletedYears: firebase.firestore.FieldValue.arrayRemove(yId),
      updatedAt: new Date().toISOString()
    };
    statusEl.textContent = isDraft ? 'Saving draft...' : 'Publishing to website...';
    fbDb.collection('courses').doc(cId).set(docPayload, { merge: true }).then(() => {
      pendingParsedSubjects = null;
      pendingDetectedMeta = null;
      if (openPreviewAfter) {
        previewDraftState = { courseId: cId, yearId: yId };
        activeTab = 'overview';
        document.getElementById('admin-modal').classList.remove('open');
        updateYearUI();
        render();
        showToast('Draft Preview active (only visible to you)');
      } else {
        showToast(isDraft ? `${cName} saved as draft!` : `${cName} published!`);
        renderAdminAddSyllabus();
      }
    }).catch((err) => {
      statusEl.textContent = `Save failed: ${err.message || 'Check Firestore Rules'}`;
    });
  };

  if (e.target.closest('#btn-save-draft-syllabus')) {
    saveCustomCourse(true, true);
    return;
  }

  if (e.target.closest('#btn-save-custom-syllabus')) {
    saveCustomCourse(false, false);
    return;
  }

  const prevBtn = e.target.closest('[data-preview-course]');
  if (prevBtn && canAdminAddSyllabus(currentUser)) {
    const cId = prevBtn.getAttribute('data-preview-course');
    const yId = prevBtn.getAttribute('data-preview-year');
    previewDraftState = { courseId: cId, yearId: yId };
    activeTab = 'overview';
    document.getElementById('admin-modal').classList.remove('open');
    updateYearUI();
    render();
    showToast('Previewing course on website');
    return;
  }

  const syncEditorDraftFromDom = () => {
    if (!Array.isArray(editingSubjectsDraft)) return;
    document.querySelectorAll('[data-edit-sub-name]').forEach((inp) => {
      const si = parseInt(inp.getAttribute('data-edit-sub-name'), 10);
      if (editingSubjectsDraft[si]) {
        editingSubjectsDraft[si].name = inp.value.trim();
        editingSubjectsDraft[si].shortName = inp.value.trim().slice(0, 22);
      }
    });
    document.querySelectorAll('[data-edit-sub-code]').forEach((inp) => {
      const si = parseInt(inp.getAttribute('data-edit-sub-code'), 10);
      if (editingSubjectsDraft[si]) editingSubjectsDraft[si].code = inp.value.trim();
    });
    document.querySelectorAll('[data-edit-sub-total]').forEach((inp) => {
      const si = parseInt(inp.getAttribute('data-edit-sub-total'), 10);
      if (!editingSubjectsDraft[si]) return;
      const extVal = parseInt(document.querySelector(`[data-edit-sub-ext="${si}"]`)?.value, 10) || 0;
      const intVal = parseInt(document.querySelector(`[data-edit-sub-int="${si}"]`)?.value, 10) || 0;
      const totVal = parseInt(inp.value, 10) || (extVal + intVal);
      if (totVal > 0) editingSubjectsDraft[si].marks = { ext: extVal, int: intVal, total: totVal };
      else delete editingSubjectsDraft[si].marks;
      const crVal = parseInt(document.querySelector(`[data-edit-sub-credits="${si}"]`)?.value, 10) || 0;
      if (crVal > 0) editingSubjectsDraft[si].credits = crVal;
      else delete editingSubjectsDraft[si].credits;
      const ltpVal = (document.querySelector(`[data-edit-sub-ltp="${si}"]`)?.value || '').trim();
      if (ltpVal) editingSubjectsDraft[si].ltp = ltpVal;
      else delete editingSubjectsDraft[si].ltp;
      const isLab = !!document.querySelector(`[data-edit-sub-lab="${si}"]`)?.checked;
      if (isLab) editingSubjectsDraft[si].isLab = true;
      else delete editingSubjectsDraft[si].isLab;
    });
    document.querySelectorAll('[data-edit-sub-books]').forEach((ta) => {
      const si = parseInt(ta.getAttribute('data-edit-sub-books'), 10);
      if (!editingSubjectsDraft[si]) return;
      const books = ta.value.split(/\r?\n/).map((b) => b.trim()).filter(Boolean);
      if (books.length) editingSubjectsDraft[si].books = books;
      else delete editingSubjectsDraft[si].books;
    });
    document.querySelectorAll('[data-edit-sub-cos]').forEach((ta) => {
      const si = parseInt(ta.getAttribute('data-edit-sub-cos'), 10);
      if (!editingSubjectsDraft[si]) return;
      const cos = ta.value.split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
      if (cos.length) editingSubjectsDraft[si].cos = cos;
      else delete editingSubjectsDraft[si].cos;
    });
    document.querySelectorAll('[data-edit-sub-pending]').forEach((cb) => {
      const si = parseInt(cb.getAttribute('data-edit-sub-pending'), 10);
      if (!editingSubjectsDraft[si]) return;
      if (cb.checked) {
        const noticeInp = document.querySelector(`[data-edit-sub-notice="${si}"]`);
        const msg = (noticeInp?.value || '').trim() || 'Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released.';
        editingSubjectsDraft[si].missingNotice = msg;
      } else {
        delete editingSubjectsDraft[si].missingNotice;
      }
    });
    document.querySelectorAll('[data-edit-unit-title]').forEach((inp) => {
      const [si, ui] = inp.getAttribute('data-edit-unit-title').split(':').map(Number);
      if (editingSubjectsDraft[si]?.units?.[ui]) editingSubjectsDraft[si].units[ui].title = inp.value.trim();
    });
    document.querySelectorAll('[data-edit-group-name]').forEach((inp) => {
      const [si, ui, gi] = inp.getAttribute('data-edit-group-name').split(':').map(Number);
      if (editingSubjectsDraft[si]?.units?.[ui]?.groups?.[gi]) editingSubjectsDraft[si].units[ui].groups[gi].name = inp.value.trim();
    });
    document.querySelectorAll('[data-edit-group-topics]').forEach((ta) => {
      const [si, ui, gi] = ta.getAttribute('data-edit-group-topics').split(':').map(Number);
      if (editingSubjectsDraft[si]?.units?.[ui]?.groups?.[gi]) {
        editingSubjectsDraft[si].units[ui].groups[gi].topics = ta.value.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);
      }
    });
  };

  if (e.target.closest('#btn-cancel-edit-syl')) {
    editingCourseMeta = null;
    editingSubjectsDraft = null;
    expandedEditSubIdx = null;
    renderAdminAddSyllabus();
    return;
  }

  if (e.target.closest('#btn-man-add-unit')) {
    const wrap = document.getElementById('man-units-container');
    if (!wrap) return;
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    const idx = wrap.querySelectorAll('.man-unit-block').length;
    const label = `UNIT-${roman[idx] || (idx + 1)}`;
    const div = document.createElement('div');
    div.className = 'man-unit-block';
    div.style.cssText = 'padding:0.65rem;border:1px solid #cbd5e1;border-radius:0.55rem;margin-bottom:0.55rem;';
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
        <strong style="font-size:0.78rem;color:#4f46e5;">${label}</strong>
        <button type="button" data-remove-man-unit="1" class="btn btn-danger-soft" style="padding:0.15rem 0.45rem;font-size:0.7rem;">Remove</button>
      </div>
      <div class="add-syl-grid" style="margin-top:0;">
        <div>
          <label class="add-syl-label">Unit Title *</label>
          <input class="add-syl-input man-unit-title" value="${label}" placeholder="e.g. ${label} — Title" />
        </div>
        <div>
          <label class="add-syl-label">Chapter / Group Name</label>
          <input class="add-syl-input man-chap-name" value="Core Topics" placeholder="e.g. Core Topics" />
        </div>
      </div>
      <div style="margin-top:0.45rem;">
        <label class="add-syl-label">Topics (har line me ek topic likho)</label>
        <textarea class="add-syl-textarea man-topics" style="min-height:85px;" placeholder="Topic 1&#10;Topic 2"></textarea>
      </div>
    `;
    wrap.appendChild(div);
    return;
  }

  const rmManUnit = e.target.closest('[data-remove-man-unit]');
  if (rmManUnit) {
    rmManUnit.closest('.man-unit-block')?.remove();
    return;
  }

  const saveManualBtn = e.target.closest('#btn-save-manual-subject, #btn-save-manual-draft');
  if (saveManualBtn && fbDb && canAdminAddSyllabus(currentUser)) {
    const saveAsDraft = saveManualBtn.id === 'btn-save-manual-draft';
    const targetVal = document.getElementById('man-target-select')?.value || '';
    const subName = (document.getElementById('man-sub-name')?.value || '').trim();
    const subShort = (document.getElementById('man-sub-short')?.value || '').trim() || subName.replace(/^\d+\.\s*/, '').slice(0, 22);
    const subCode = (document.getElementById('man-sub-code')?.value || '').trim();
    const subCat = (document.getElementById('man-sub-cat')?.value || '').trim() || 'Core';
    const isLab = !!document.getElementById('man-is-lab')?.checked;
    const extVal = parseInt(document.getElementById('man-ext-marks')?.value, 10) || 0;
    const intVal = parseInt(document.getElementById('man-int-marks')?.value, 10) || 0;
    const totVal = parseInt(document.getElementById('man-tot-marks')?.value, 10) || (extVal + intVal);
    const crVal = parseInt(document.getElementById('man-credits')?.value, 10) || 0;
    const ltpVal = (document.getElementById('man-ltp')?.value || '').trim();
    const booksArr = (document.getElementById('man-books')?.value || '').split(/\r?\n/).map((b) => b.trim()).filter(Boolean);
    const cosArr = (document.getElementById('man-cos')?.value || '').split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
    const isPending = !!document.getElementById('man-pending-check')?.checked;
    const pendingMsg = (document.getElementById('man-pending-msg')?.value || '').trim() || 'Official unit-wise syllabus for this subject has not been provided by the college yet. Topics will be updated once released.';
    if (!subName) {
      showToast('Enter Subject Full Name!');
      return;
    }
    const newId = `man_${Date.now().toString(36)}`;
    const unitsList = [];
    if (!isPending) {
      document.querySelectorAll('#man-units-container .man-unit-block').forEach((blk, idx) => {
        const uTitle = (blk.querySelector('.man-unit-title')?.value || '').trim() || `UNIT-${idx + 1}`;
        const cName = (blk.querySelector('.man-chap-name')?.value || '').trim() || 'Core Topics';
        const topics = (blk.querySelector('.man-topics')?.value || '')
          .split(/\r?\n/)
          .map((t) => t.trim())
          .filter(Boolean);
        if (topics.length > 0) {
          unitsList.push({
            id: `${newId}_u${idx + 1}`,
            title: uTitle,
            groups: [{ name: cName, topics }]
          });
        }
      });
      if (unitsList.length === 0) {
        showToast('Enter at least 1 topic in a Unit (or tick "Mark as Syllabus Pending")!');
        return;
      }
    }
    const newSubject = {
      id: newId,
      shortName: subShort,
      name: subName,
      code: subCode,
      category: subCat,
      units: unitsList
    };
    if (isPending) newSubject.missingNotice = pendingMsg;
    if (isLab) newSubject.isLab = true;
    if (totVal > 0) newSubject.marks = { ext: extVal, int: intVal, total: totVal };
    if (crVal > 0) newSubject.credits = crVal;
    if (ltpVal) newSubject.ltp = ltpVal;
    if (booksArr.length) newSubject.books = booksArr;
    if (cosArr.length) newSubject.cos = cosArr;

    let courseId, yearId, cName, cFullName, yLabel, yObj, cObj;
    if (targetVal === '__new__') {
      cName = (document.getElementById('man-new-course-name')?.value || '').trim();
      yLabel = (document.getElementById('man-new-year-label')?.value || '').trim();
      if (!cName || !yLabel) {
        showToast('Enter both Course Name and New Year / Semester Name!');
        return;
      }
      const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
      const existingCourseEntry = Object.values(COURSES).find(
        (co) => co.name.toLowerCase() === cName.toLowerCase() || co.id.toLowerCase() === slug(cName)
      );
      courseId = existingCourseEntry ? existingCourseEntry.id : (slug(cName) || `course_${Date.now().toString(36)}`);
      cObj = COURSES[courseId];
      cFullName = cObj ? (cObj.fullName || cObj.name) : cName;
      const lowerL = yLabel.toLowerCase();
      if (courseId === 'bca' && (lowerL.includes('1st') || lowerL.includes('first')) && (lowerL.includes('sem ii') || lowerL.includes('2nd') || lowerL.includes('second'))) {
        yearId = 'bca_y1_s2';
      } else if (courseId === 'bca' && (lowerL.includes('1st') || lowerL.includes('first')) && (lowerL.includes('sem i') || lowerL.includes('1st'))) {
        yearId = 'bca_y1';
      } else {
        yearId = `${courseId}_${slug(yLabel) || Date.now().toString(36)}`;
      }
      const existingYr = cObj && cObj.years && cObj.years[yearId];
      const shortYr = yLabel.split('(')[0].trim() || yLabel;
      yObj = {
        id: yearId,
        label: yLabel,
        shortLabel: (existingYr && existingYr.shortLabel) || shortYr,
        semLabel: `${cName} ${yLabel}`,
        subjects: existingYr ? [...(existingYr.subjects || []), newSubject] : [newSubject],
        isDraft: saveAsDraft,
        sem2ComingSoon: false
      };
    } else {
      if (!targetVal.includes('::')) {
        showToast('Select a Course & Semester first!');
        return;
      }
      [courseId, yearId] = targetVal.split('::');
      cObj = COURSES[courseId];
      const existingYr = cObj && cObj.years && cObj.years[yearId];
      if (!cObj || !existingYr) return;
      cName = cObj.name;
      cFullName = cObj.fullName || cObj.name;
      yLabel = existingYr.label;
      yObj = { ...existingYr, subjects: [...(existingYr.subjects || []), newSubject] };
      if (saveAsDraft) yObj.isDraft = true;
    }
    const updatedYears = cObj ? { ...cObj.years, [yearId]: yObj } : { [yearId]: yObj };
    const defaultYr = (cObj && cObj.defaultYear && updatedYears[cObj.defaultYear]) ? cObj.defaultYear : yearId;
    fbDb.collection('courses').doc(courseId).set({
      id: courseId,
      name: cName,
      fullName: cFullName,
      defaultYear: defaultYr,
      years: updatedYears,
      deletedYears: firebase.firestore.FieldValue.arrayRemove(yearId),
      updatedAt: new Date().toISOString()
    }, { merge: true }).then(() => {
      if (!COURSES[courseId]) {
        COURSES[courseId] = {
          id: courseId,
          name: cName,
          fullName: cFullName,
          defaultYear: defaultYr,
          years: updatedYears,
          isCustom: true,
          hasCustomDoc: true
        };
      } else {
        COURSES[courseId].years[yearId] = yObj;
        COURSES[courseId].hasCustomDoc = true;
      }
      if (saveAsDraft) {
        previewDraftState = { courseId, yearId };
        activeTab = 'overview';
        document.getElementById('admin-modal').classList.remove('open');
        updateYearUI();
        render();
        showToast(`"${subShort}" saved in Draft Preview!`);
      } else {
        updateYearUI();
        render();
        renderAdminAddSyllabus();
        showToast(`"${subShort}" added to ${cName} — ${yLabel}!`);
      }
    }).catch((err) => showToast(err.message || 'Save failed'));
    return;
  }

  if (e.target.closest('#btn-promote-students') && fbDb && canAdminAddSyllabus(currentUser)) {
    const fromYr = document.getElementById('promote-from-year')?.value || '';
    const toVal = document.getElementById('promote-to-year')?.value || '';
    if (!fromYr || !toVal.includes('|')) return;
    const [toCourse, toYear] = toVal.split('|');
    if (fromYr === toYear) {
      showToast('From and To semester cannot be the same');
      return;
    }
    const selectedUids = Array.from(document.querySelectorAll('.promote-student-chk:checked')).map((c) => c.value);
    if (selectedUids.length === 0) {
      showToast('Please select at least 1 student first!');
      return;
    }
    const targetLabel = COURSES[toCourse]?.years?.[toYear]?.label || toYear;
    openModal(
      `Move ${selectedUids.length} Selected Student${selectedUids.length > 1 ? 's' : ''}?`,
      `Only the ${selectedUids.length} checked student(s) will be moved to "${targetLabel}". Other students will stay untouched.`,
      () => {
        const uidSet = new Set(selectedUids);
        const updates = [];
        promoteStudentsCache.forEach((item) => {
          if (uidSet.has(item.uid)) {
            const u = item.user || {};
            const payload = computePayloadForStudentMap({ ...u, selectedCourse: toCourse, selectedYear: toYear }, u.checkedMap || {});
            payload.selectedCourse = toCourse;
            payload.selectedYear = toYear;
            updates.push(fbDb.collection('users').doc(item.uid).update(payload).catch(() => {}));
          }
        });
        Promise.all(updates).then(() => {
          showToast(`Moved ${updates.length} student(s) to ${targetLabel}!`);
          loadPromoteStudentsChecklist();
          if (document.getElementById('leaderboard-modal')?.classList.contains('open')) loadLeaderboard(false);
        }).catch((err) => showToast(err.message || 'Move failed'));
      }
    );
    return;
  }

  if (e.target.closest('#btn-sync-all-progress') && fbDb && canAdminAddSyllabus(currentUser)) {
    openModal(
      'Sync & Clean All Student Progress?',
      'Removes deleted semester/subject ticks from every student and recalculates all progress bars & leaderboards to match active subjects.',
      () => syncAllStudentsProgressWithCurrentSyllabus(true)
    );
    return;
  }

  if (e.target.closest('#btn-add-edit-subject') && editingCourseMeta && Array.isArray(editingSubjectsDraft)) {
    syncEditorDraftFromDom();
    const newId = `sub_${Date.now().toString(36)}`;
    editingSubjectsDraft.push({
      id: newId,
      shortName: 'New Subject',
      name: `${editingSubjectsDraft.length + 1}. New Subject`,
      code: '',
      category: 'Core',
      units: [
        {
          id: `${newId}_u1`,
          title: 'UNIT-I',
          groups: [{ name: 'Chapter 1', topics: ['Topic 1'] }]
        }
      ]
    });
    expandedEditSubIdx = editingSubjectsDraft.length - 1;
    renderAdminAddSyllabus();
    showToast('New subject added! Edit details and click Save Changes.');
    return;
  }

  if (e.target.closest('#btn-save-edited-year') && fbDb && editingCourseMeta) {
    syncEditorDraftFromDom();
    const { courseId, yearId } = editingCourseMeta;
    const cObj = COURSES[courseId];
    const yObj = cObj && cObj.years[yearId];
    if (cObj && yObj) {
      const updatedYear = { ...yObj, subjects: editingSubjectsDraft };
      const updatedYears = { ...cObj.years, [yearId]: updatedYear };
      fbDb.collection('courses').doc(courseId).set({
        id: courseId,
        name: cObj.name,
        fullName: cObj.fullName || cObj.name,
        defaultYear: cObj.defaultYear,
        years: updatedYears,
        updatedAt: new Date().toISOString()
      }, { merge: true }).then(() => {
        COURSES[courseId].years[yearId] = updatedYear;
        editingCourseMeta = null;
        editingSubjectsDraft = null;
        expandedEditSubIdx = null;
        updateYearUI();
        render();
        renderAdminAddSyllabus();
        showToast('Changes saved! Syncing student progress...');
        syncAllStudentsProgressWithCurrentSyllabus(true);
      }).catch((err) => showToast(err.message || 'Save failed'));
    }
    return;
  }

  const toggleEditSub = e.target.closest('[data-toggle-edit-sub]');
  if (toggleEditSub) {
    syncEditorDraftFromDom();
    const si = parseInt(toggleEditSub.getAttribute('data-toggle-edit-sub'), 10);
    expandedEditSubIdx = expandedEditSubIdx === si ? null : si;
    renderAdminAddSyllabus();
    return;
  }

  const delEditSub = e.target.closest('[data-del-edit-sub]');
  if (delEditSub) {
    syncEditorDraftFromDom();
    const si = parseInt(delEditSub.getAttribute('data-del-edit-sub'), 10);
    editingSubjectsDraft.splice(si, 1);
    expandedEditSubIdx = null;
    renderAdminAddSyllabus();
    showToast('Subject removed (click Save Changes to apply)');
    return;
  }

  const addEditUnit = e.target.closest('[data-add-edit-unit]');
  if (addEditUnit) {
    syncEditorDraftFromDom();
    const si = parseInt(addEditUnit.getAttribute('data-add-edit-unit'), 10);
    const sub = editingSubjectsDraft[si];
    if (sub) {
      sub.units = sub.units || [];
      sub.units.push({ id: `${sub.id}_u${Date.now().toString(36)}`, title: 'New Unit', groups: [{ name: 'Chapter 1', topics: ['Topic 1'] }] });
      renderAdminAddSyllabus();
    }
    return;
  }

  const delEditUnit = e.target.closest('[data-del-edit-unit]');
  if (delEditUnit) {
    syncEditorDraftFromDom();
    const [si, ui] = delEditUnit.getAttribute('data-del-edit-unit').split(':').map(Number);
    if (editingSubjectsDraft[si]?.units) {
      editingSubjectsDraft[si].units.splice(ui, 1);
      renderAdminAddSyllabus();
    }
    return;
  }

  const addEditGroup = e.target.closest('[data-add-edit-group]');
  if (addEditGroup) {
    syncEditorDraftFromDom();
    const [si, ui] = addEditGroup.getAttribute('data-add-edit-group').split(':').map(Number);
    if (editingSubjectsDraft[si]?.units?.[ui]) {
      editingSubjectsDraft[si].units[ui].groups.push({ name: 'New Chapter', topics: ['Topic 1'] });
      renderAdminAddSyllabus();
    }
    return;
  }

  const delEditGroup = e.target.closest('[data-del-edit-group]');
  if (delEditGroup) {
    syncEditorDraftFromDom();
    const [si, ui, gi] = delEditGroup.getAttribute('data-del-edit-group').split(':').map(Number);
    if (editingSubjectsDraft[si]?.units?.[ui]?.groups) {
      editingSubjectsDraft[si].units[ui].groups.splice(gi, 1);
      renderAdminAddSyllabus();
    }
    return;
  }

  const editBtn = e.target.closest('[data-edit-course]');
  if (editBtn && canAdminAddSyllabus(currentUser)) {
    const cId = editBtn.getAttribute('data-edit-course');
    const yId = editBtn.getAttribute('data-edit-year');
    const cObj = COURSES[cId];
    const yObj = cObj && cObj.years[yId];
    if (cObj && yObj) {
      editingCourseMeta = {
        courseId: cId,
        yearId: yId,
        courseName: cObj.fullName || cObj.name,
        yearLabel: yObj.label
      };
      editingSubjectsDraft = JSON.parse(JSON.stringify(yObj.subjects || []));
      expandedEditSubIdx = null;
      renderAdminAddSyllabus();
    }
    return;
  }

  const pubToggle = e.target.closest('[data-toggle-publish-course]');
  if (pubToggle && fbDb && canAdminAddSyllabus(currentUser)) {
    const cId = pubToggle.getAttribute('data-toggle-publish-course');
    const yId = pubToggle.getAttribute('data-toggle-publish-year');
    const cObj = COURSES[cId];
    const yObj = cObj && cObj.years[yId];
    if (cObj && yObj) {
      const nextDraft = !yObj.isDraft;
      const updatedYears = { ...cObj.years, [yId]: { ...yObj, isDraft: nextDraft } };
      fbDb.collection('courses').doc(cId).set({ years: updatedYears, updatedAt: new Date().toISOString() }, { merge: true })
        .then(() => {
          showToast(nextDraft ? 'Moved to Draft (hidden from students)' : 'Published live to everyone!');
          renderAdminAddSyllabus();
        })
        .catch((err) => showToast(err.message || 'Update failed'));
    }
    return;
  }

  const resetDocBtn = e.target.closest('[data-reset-custom-doc]');
  if (resetDocBtn && fbDb && canAdminAddSyllabus(currentUser)) {
    const cId = resetDocBtn.getAttribute('data-reset-custom-doc');
    openModal(
      'Remove Custom Firestore Data?',
      `This will delete all custom/uploaded entries stored in Firestore for "${cId}" (built-in BCA/DU B.Com subjects will stay intact).`,
      () => {
        fbDb.collection('courses').doc(cId).delete().then(() => {
          showToast('Custom data removed! Reloading...');
          setTimeout(() => location.reload(), 600);
        });
      }
    );
    return;
  }

  const delYearBtn = e.target.closest('[data-delete-custom-year]');
  if (delYearBtn && fbDb && canAdminAddSyllabus(currentUser)) {
    const cId = delYearBtn.getAttribute('data-delete-custom-year');
    const yId = delYearBtn.getAttribute('data-year-id');
    const cObj = COURSES[cId];
    if (!cObj) return;
    const isBuiltInCourse = Boolean(BUILT_IN_COURSES_BASE[cId]);
    const isBuiltInYear = Boolean(BUILT_IN_COURSES_BASE[cId]?.years?.[yId]);
    const remaining = { ...cObj.years };
    delete remaining[yId];
    const remainingKeys = Object.keys(remaining);
    if (isBuiltInCourse && remainingKeys.length === 0) {
      showToast('Cannot delete the only remaining semester of this course');
      return;
    }
    const semName = cObj.years[yId]?.label || yId;
    openModal(
      'Delete Semester?',
      `Are you sure you want to permanently delete "${semName}" from ${cObj.name}?`,
      () => {
        const afterDelete = (toastMsg) => {
          if (previewDraftState && previewDraftState.courseId === cId && (previewDraftState.yearId === yId || remainingKeys.length === 0)) {
            previewDraftState = null;
          }
          if (selectedCourse === cId && selectedYear === yId && remainingKeys.length > 0) {
            const mapped = SEMESTER_PROMOTION_MAP[yId];
            selectedYear = (mapped && remaining[mapped]) ? mapped : remainingKeys[0];
            saveLocalState();
          }
          updateYearUI();
          render();
          renderAdminAddSyllabus();
          showToast(toastMsg);
          syncAllStudentsProgressWithCurrentSyllabus(true);
        };
        if (!isBuiltInCourse && remainingKeys.length === 0) {
          fbDb.collection('courses').doc(cId).delete().then(() => {
            delete COURSES[cId];
            if (selectedCourse === cId) {
              selectedCourse = 'bca';
              selectedYear = COURSES.bca?.defaultYear || Object.keys(COURSES.bca?.years || {})[0];
            }
            afterDelete('Course deleted!');
          }).catch((err) => showToast(err.message || 'Delete failed'));
        } else {
          const ref = fbDb.collection('courses').doc(cId);
          const deleteOp = isBuiltInYear
            ? ref.set({
                id: cId,
                name: cObj.name,
                fullName: cObj.fullName || cObj.name,
                deletedYears: firebase.firestore.FieldValue.arrayUnion(yId),
                updatedAt: new Date().toISOString()
              }, { merge: true }).then(() => (
                cObj.hasCustomDoc
                  ? ref.update({ [`years.${yId}`]: firebase.firestore.FieldValue.delete() }).catch(() => {})
                  : Promise.resolve()
              ))
            : ref.update({
                [`years.${yId}`]: firebase.firestore.FieldValue.delete(),
                updatedAt: new Date().toISOString()
              });
          deleteOp.then(() => {
            COURSES[cId].years = remaining;
            if (!remaining[COURSES[cId].defaultYear] && remainingKeys.length > 0) {
              COURSES[cId].defaultYear = remainingKeys[0];
            }
            afterDelete('Semester deleted permanently!');
          }).catch((err) => showToast(err.message || 'Delete failed'));
        }
      }
    );
  }
});

// Preview Banner Events
document.getElementById('btn-preview-exit').addEventListener('click', () => {
  previewDraftState = null;
  activeTab = 'overview';
  updateYearUI();
  render();
  showToast('Exited preview mode');
});

document.getElementById('btn-preview-publish').addEventListener('click', () => {
  if (!previewDraftState || !fbDb || !canAdminAddSyllabus(currentUser)) return;
  const { courseId, yearId } = previewDraftState;
  const cObj = COURSES[courseId];
  const yObj = cObj && cObj.years[yearId];
  if (!cObj || !yObj) return;
  const updatedYears = { ...cObj.years, [yearId]: { ...yObj, isDraft: false } };
  fbDb.collection('courses').doc(courseId).set({ years: updatedYears, updatedAt: new Date().toISOString() }, { merge: true })
    .then(() => {
      previewDraftState = null;
      activeTab = 'overview';
      updateYearUI();
      render();
      showToast('Published live to everyone!');
    })
    .catch((err) => showToast(err.message || 'Publish failed'));
});

// Show gentle sign-in prompt 10 seconds after opening if not signed in
setTimeout(() => {
  if (!currentUser && !promptDismissedThisSession) {
    openLoginPromptModal();
  }
}, 10000);

// Class Leaderboard & Rank Congrats Events
document.getElementById('btn-leaderboard').addEventListener('click', () => {
  selectedLeaderboardYear = null;
  document.getElementById('leaderboard-modal').classList.add('open');
  loadLeaderboard(true);
});

document.getElementById('lb-class-select').addEventListener('change', (e) => {
  selectedLeaderboardYear = e.target.value;
  loadLeaderboard(false);
});

document.getElementById('btn-lb-toggle-class').addEventListener('click', () => {
  if (!fbDb || !canAdminAddSyllabus(currentUser)) return;
  let yrKey = getCurrentYearConfig().id;
  if (selectedLeaderboardYear && selectedLeaderboardYear.includes('::')) {
    yrKey = selectedLeaderboardYear.split('::')[1];
  }
  const nextDisabled = { ...leaderboardDisabledYears };
  if (nextDisabled[yrKey]) delete nextDisabled[yrKey];
  else nextDisabled[yrKey] = true;
  fbDb.collection('admin_config').doc('leaderboard').set({ disabledYears: nextDisabled, updatedAt: new Date().toISOString() })
    .then(() => {
      leaderboardDisabledYears = nextDisabled;
      updateLeaderboardButtonVisibility();
      loadLeaderboard(false);
      showToast(nextDisabled[yrKey] ? 'Leaderboard turned OFF for this class' : 'Leaderboard turned ON for this class');
    })
    .catch((err) => showToast(err.message || 'Could not update setting'));
});

document.getElementById('btn-lb-refresh').addEventListener('click', () => {
  loadLeaderboard(true);
});

document.getElementById('lb-modal-close').addEventListener('click', () => {
  document.getElementById('leaderboard-modal').classList.remove('open');
});

document.getElementById('leaderboard-modal').addEventListener('click', (e) => {
  if (e.target.id === 'leaderboard-modal') {
    document.getElementById('leaderboard-modal').classList.remove('open');
  }
});

document.getElementById('congrats-close').addEventListener('click', () => {
  document.getElementById('rank-congrats-modal').classList.remove('open');
});

document.getElementById('rank-congrats-modal').addEventListener('click', (e) => {
  if (e.target.id === 'rank-congrats-modal') {
    document.getElementById('rank-congrats-modal').classList.remove('open');
  }
});

const THEME_STORAGE_KEY = 'syllabus_theme_v1';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
}

function initTheme() {
  let theme = 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem('bca_theme_v1');
    if (saved === 'dark' || saved === 'light') {
      theme = saved;
    }
  } catch (e) {}
  applyTheme(theme);
}

document.getElementById('btn-theme-toggle').addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (e) {}
});

initTheme();
loadState();
updateYearUI();
updateGreetingUI();
initFirebase();
render();
