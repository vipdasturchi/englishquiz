const questions = [
  {
    question: "___ is my phone.",
    options: ["This", "That", "These", "Those"],
    answer: 0
  },
  {
    question: "Modern technology is important ___.",
    options: ["both a and b", "Education", "Medicine", "Only a"],
    answer: 0
  },
  {
    question: "You ___ stop at red lights.",
    options: ["must", "can", "may", "would"],
    answer: 0
  },
  {
    question: "She ___ cooking dinner now.",
    options: ["is", "Are", "Am", "Was"],
    answer: 0
  },
  {
    question: "Green technology helps protect the ___.",
    options: ["Environment", "economy only", "Machines", "Cars"],
    answer: 0
  },
  {
    question: "I ___ my keys yesterday.",
    options: ["lost", "Lose", "Loses", "Losing"],
    answer: 0
  },
  {
    question: "A job interview is a formal ___.",
    options: ["Meeting", "Game", "Argument", "Sport"],
    answer: 0
  },
  {
    question: "How many weeks in a month?",
    options: ["4", "7", "12", "30"],
    answer: 0
  },
  {
    question: "They ___ playing outside.",
    options: ["are", "Is", "Was", "Be"],
    answer: 0
  },
  {
    question: "She has ___ cat.",
    options: ["a", "an", "the", "no"],
    answer: 0
  },
  {
    question: "One advantage of new technology is fast ___.",
    options: ["Communication", "Pollution", "Illness", "Environment"],
    answer: 0
  },
  {
    question: "This is ___ car.",
    options: ["a", "an", "the", "no"],
    answer: 2
  },
  {
    question: "My brother ___ TV in the evenings.",
    options: ["Watches", "Watch", "Watched", "Watching"],
    answer: 0
  },
  {
    question: "___ are my parents.",
    options: ["They", "Them", "Their", "Theirs"],
    answer: 0
  },
  {
    question: "Wind turbines produce ___.",
    options: ["renewable energy", "pollution", "Waste", "Dust"],
    answer: 0
  },
  {
    question: "They ___ football every weekend.",
    options: ["Play", "plays", "played", "Playing"],
    answer: 0
  },
  {
    question: "___ pens in my bag?",
    options: ["Are there", "There is", "Is there", "There are"],
    answer: 0
  },
  {
    question: "He ___ play tennis well.",
    options: ["can", "must", "should", "may"],
    answer: 0
  },
  {
    question: "I ___ reading a book now.",
    options: ["am", "Is", "Are", "Were"],
    answer: 0
  },
  {
    question: "We ___ to music after school everyday.",
    options: ["Listen", "Listens", "Listened", "Listening"],
    answer: 0
  },
  {
    question: "This bag is ___ heavy for me to carry.",
    options: ["too", "Enough", "Very", "So"],
    answer: 0
  },
  {
    question: "___ I use your pen?",
    options: ["Can", "Must", "May", "Would"],
    answer: 0
  },
  {
    question: "Before an interview, it is good to ___.",
    options: ["prepare answers", "ignore questions", "be late", "wash dishes"],
    answer: 0
  },
  {
    question: "What number is \"thirty\"?",
    options: ["30", "13", "300", "03"],
    answer: 0
  },
  {
    question: "She ___ late this morning.",
    options: ["was", "Is", "Were", "Be"],
    answer: 0
  },
  {
    question: "One disadvantage of technology is ___.",
    options: ["Addiction", "Education", "Comfort", "Medicine"],
    answer: 0
  },
  {
    question: "How many fingers on one hand?",
    options: ["5", "4", "6", "10"],
    answer: 0
  },
  {
    question: "Networks allow users to share ___.",
    options: ["both a and b", "Files", "Printers", "Close"],
    answer: 0
  },
  {
    question: "___ live next door.",
    options: ["They", "Them", "Their", "Theirs"],
    answer: 0
  },
  {
    question: "I have ___ apple.",
    options: ["an", "a", "the", "no"],
    answer: 0
  },
  {
    question: "___ chair is old.",
    options: ["That", "This", "These", "Those"],
    answer: 0
  },
  {
    question: "I usually ___ breakfast at 7 a.m.",
    options: ["have", "Has", "Had", "Having"],
    answer: 0
  },
  {
    question: "During an interview, you should speak ___.",
    options: ["Clearly", "Quietly", "Soon", "Fast"],
    answer: 0
  },
  {
    question: "She ___ a cake. (transitive)",
    options: ["bakes", "sleeps", "runs", "swims"],
    answer: 0
  },
  {
    question: "___ a computer on the desk.",
    options: ["There is", "There are", "Is there", "Are there"],
    answer: 0
  },
  {
    question: "He loves ___ job.",
    options: ["his", "He", "Him", "Hers"],
    answer: 0
  },
  {
    question: "It ___ rain today.",
    options: ["may", "must", "can", "would"],
    answer: 0
  },
  {
    question: "The Internet is the largest ___.",
    options: ["Network", "Database", "Program", "Picture"],
    answer: 0
  },
  {
    question: "We ___ watch a movie tonight.",
    options: ["are going to", "are go to", "am going to", "Going"],
    answer: 0
  },
  {
    question: "This is a very ____ movie.",
    options: ["Interesting", "Interest", "Interested", "Interestly"],
    answer: 0
  },
  {
    question: "___ four chairs in the room?",
    options: ["Are there", "There is", "Is there", "There are"],
    answer: 0
  },
  {
    question: "Children ___ play outside.",
    options: ["should", "can", "must", "may"],
    answer: 0
  },
  {
    question: "We ___ finish our homework.",
    options: ["must", "can", "may", "would"],
    answer: 0
  },
  {
    question: "___ you open the window?",
    options: ["Can", "Must", "Should", "Would"],
    answer: 0
  },
  {
    question: "She ___ help her mother.",
    options: ["should", "can", "must", "may"],
    answer: 0
  },
  {
    question: "Technology can save ___.",
    options: ["both a and b", "Time", "Effort", "Only effort"],
    answer: 0
  },
  {
    question: "An information system collects and ___ data.",
    options: ["Processes", "Deletes", "Hides", "Clean"],
    answer: 0
  },
  {
    question: "Software and hardware are parts of an ___.",
    options: ["information system", "Interview", "e-commerce", "System"],
    answer: 0
  },
  {
    question: "Technology helps people to work more ___.",
    options: ["Efficiently", "Slowly", "Poorly", "Usually"],
    answer: 0
  },
  {
    question: "A computer is used to ___ information.",
    options: ["Process", "Cook", "Clean", "Water"],
    answer: 0
  },
  {
    question: "A computer network connects ___.",
    options: ["Computers", "Roads", "Books", "Radios"],
    answer: 0
  },
  {
    question: "Google is a ___.",
    options: ["search engine", "browser", "Database", "Display"],
    answer: 0
  },
  {
    question: "Green technology helps reduce ___.",
    options: ["Pollution", "internet use", "Databases", "Disasters"],
    answer: 0
  },
  {
    question: "Online shopping is popular because it is ___.",
    options: ["Convenient", "Expensive", "Difficult", "Easy"],
    answer: 0
  },
  {
    question: "Employers ask about your ___.",
    options: ["both a and b", "Skills", "Experience", "Clothes"],
    answer: 0
  },
  {
    question: "It is important to wear ___.",
    options: ["appropriate clothes", "casual clothes", "dirty clothes", "beautiful clothes"],
    answer: 0
  },
  {
    question: "Being on time shows ___.",
    options: ["Responsibility", "Laziness", "Fear", "Kindness"],
    answer: 0
  },
  {
    question: "What is a computer network?",
    options: [
      "A group of connected computers",
      "A single computer",
      "A computer program",
      "A website"
    ],
    answer: 0
  },
  {
    question: "Which device connects computers in a network?",
    options: ["Router", "Printer", "Scanner", "Monitor"],
    answer: 0
  },
  {
    question: "She is ___ young to drive a car.",
    options: ["too", "Enough", "Very", "Quite"],
    answer: 0
  },
  {
    question: "I don't have ___ money to buy this phone.",
    options: ["enough", "Too", "So", "To"],
    answer: 0
  },
  {
    question: "I ___ play football when I was a child.",
    options: ["used to", "use to", "am used to", "using to"],
    answer: 0
  },
  {
    question: "She ___ live in the countryside.",
    options: ["used to", "use to", "is used to", "using to"],
    answer: 0
  },
  {
    question: "We ___ watch cartoons every morning.",
    options: ["used to", "use to", "are used to", "using to"],
    answer: 2
  },
  {
    question: "He ___ be very shy at school.",
    options: ["used to", "use to", "is used to", "using to"],
    answer: 0
  },
  {
    question: "I ___ visit my grandmother tomorrow.",
    options: ["will", "To be going", "go to", "am go"],
    answer: 0
  },
  {
    question: "She ___ buy a new dress tomorrow.",
    options: ["Am going to", "are going to", "is going to", "going to"],
    answer: 2
  },
  {
    question: "They ___ play football this afternoon.",
    options: ["are going to", "am going to", "are go to", "will going to"],
    answer: 0
  },
  {
    question: "He ___ study English next year.",
    options: ["is going to", "am going to", "are going to", "go to"],
    answer: 0
  },
  {
    question: "Look at the clouds! It ___ rain.",
    options: ["is going to", "are going to", "am going to", "will going"],
    answer: 0
  },
  {
    question: "I ___ eat fast food today.",
    options: ["am going to", "am not going to", "will not", "not going to"],
    answer: 1
  },
  {
    question: "They ___ clean the house later.",
    options: ["are going to", "are going", "am going to", "will going to"],
    answer: 0
  },
  {
    question: "She ___ to work by bus everyday.",
    options: ["Goes", "Go", "Going", "Went"],
    answer: 0
  },
  {
    question: "We often ___ English at school.",
    options: ["Study", "Studies", "Studied", "Studying"],
    answer: 0
  },
  {
    question: "He ___ up early on weekdays.",
    options: ["Gets", "Get", "Got", "Getting"],
    answer: 0
  },
  {
    question: "She often ___ coffee every morning.",
    options: ["Drinks", "Drink", "Drank", "Drinking"],
    answer: 0
  },
  {
    question: "They usually ___ in a small house.",
    options: ["Live", "Lives", "Lived", "Living"],
    answer: 0
  },
  {
    question: "My father often ___ in an office.",
    options: ["Works", "Work", "Worked", "Working"],
    answer: 0
  },
  {
    question: "We ___ a movie last night.",
    options: ["Watched", "Watch", "Watches", "Watching"],
    answer: 0
  },
  {
    question: "They ___ to Bukhara last year.",
    options: ["Went", "Go", "Goes", "Going"],
    answer: 0
  },
  {
    question: "He ___ his homework after dinner yesterday.",
    options: ["Did", "Do", "Does", "Doing"],
    answer: 0
  },
  {
    question: "I ___ my friend last Sunday.",
    options: ["Saw", "See", "Seen", "Seeing"],
    answer: 0
  },
  {
    question: "We ___ lunch at home yesterday.",
    options: ["Ate", "Eat", "Eats", "Eating"],
    answer: 0
  },
  {
    question: "She ___ a letter last week.",
    options: ["wrote", "Write", "Writes", "Writing"],
    answer: 0
  },
  {
    question: "They ___ happy to see us yesterday.",
    options: ["were", "Are", "Is", "Be"],
    answer: 0
  },
  {
    question: "I ___ help you tomorrow.",
    options: ["will help", "Help", "Helped", "Helping"],
    answer: 0
  },
  {
    question: "She ___ call you later.",
    options: ["will call", "Calls", "Called", "Calling"],
    answer: 0
  },
  {
    question: "We ___ travel next summer.",
    options: ["will", "Are", "Were", "Did"],
    answer: 0
  },
  {
    question: "They ___ be at home tonight.",
    options: ["will", "Are", "Were", "Have"],
    answer: 0
  },
  {
    question: "It ___ rain this evening.",
    options: ["will", "Is", "Was", "Has"],
    answer: 0
  },
  {
    question: "He ___ finish his work soon.",
    options: ["will", "Finishes", "Finished", "Finishing"],
    answer: 0
  },
  {
    question: "I ___ studying English at the moment.",
    options: ["am", "Is", "Are", "Were"],
    answer: 0
  },
  {
    question: "He ___ watching TV now.",
    options: ["is", "Are", "Am", "Be"],
    answer: 0
  },
  {
    question: "We ___ waiting for the bus.",
    options: ["are", "Is", "Am", "Was"],
    answer: 0
  },
  {
    question: "She ___ listening to music.",
    options: ["is", "Are", "Am", "Were"],
    answer: 0
  },
  {
    question: "They ___ doing their homework.",
    options: ["are", "Is", "Am", "Was"],
    answer: 0
  },
  {
    question: "He ___ working today.",
    options: ["is", "Are", "Am", "Be"],
    answer: 0
  },
  {
    question: "We ___ learning new words.",
    options: ["are", "Is", "Am", "Was"],
    answer: 0
  },
  {
    question: "___ am a student.",
    options: ["I", "Me", "My", "Mine"],
    answer: 0
  },
  {
    question: "___ is my best friend.",
    options: ["He", "Him", "His", "Her"],
    answer: 0
  },
  {
    question: "___ are from Uzbekistan.",
    options: ["We", "Us", "Our", "Ours"],
    answer: 0
  },
  {
    question: "___ likes football very much.",
    options: ["He", "Him", "His", "Me"],
    answer: 0
  },
  {
    question: "___ is my sister.",
    options: ["She", "Her", "Hers", "Him"],
    answer: 0
  },
  {
    question: "___ am tired today.",
    options: ["I", "Me", "Mine", "My"],
    answer: 0
  },
  {
    question: "This is ___ book. (I)",
    options: ["my", "Me", "Mine", "I"],
    answer: 0
  },
  {
    question: "She forgot ___ bag at home.",
    options: ["her", "She", "Hers", "Him"],
    answer: 0
  },
  {
    question: "We are doing ___ homework.",
    options: ["our", "Us", "Ours", "We"],
    answer: 0
  },
  {
    question: "They like ___ new house.",
    options: ["their", "Them", "Theirs", "They"],
    answer: 0
  },
  {
    question: "This is ___ classroom. (you)",
    options: ["your", "Yours", "You", "Yourself"],
    answer: 0
  },
  {
    question: "Can you help ___?",
    options: ["me", "I", "My", "Mine"],
    answer: 0
  },
  {
    question: "She invited ___ to her party.",
    options: ["us", "We", "Our", "Ours"],
    answer: 0
  },
  {
    question: "I saw ___ yesterday. (he)",
    options: ["Him", "His", "He", "Himself"],
    answer: 0
  },
  {
    question: "The teacher called ___. (she)",
    options: ["her", "She", "Hers", "Herself"],
    answer: 0
  },
  {
    question: "They are waiting for ___. (we)",
    options: ["us", "Our", "We", "Ours"],
    answer: 0
  },
  {
    question: "I like this movie. I want to watch ___ again.",
    options: ["It", "Its", "its'", "Itself"],
    answer: 0
  },
  {
    question: "Please give ___ the book. (they)",
    options: ["them", "Their", "They", "Theirs"],
    answer: 0
  },
  {
    question: "She has a ____ dress.",
    options: ["beautiful", "Beauty", "Beautifully", "Beautify"],
    answer: 0
  },
  {
    question: "The weather is ____ today.",
    options: ["cold", "Coldly", "Coldness", "Colding"],
    answer: 0
  },
  {
    question: "My house is ____ than yours.",
    options: ["bigger", "Big", "Biggest", "Bigness"],
    answer: 0
  },
  {
    question: "It ___ snow tomorrow.",
    options: ["may", "must", "can", "should"],
    answer: 0
  },
  {
    question: "You ___ drink water every day.",
    options: ["should", "can", "must", "may"],
    answer: 0
  },
  {
    question: "___ I sit here?",
    options: ["May", "Must", "Can", "Should"],
    answer: 0
  },
  {
    question: "Dogs ___ loudly. (intransitive)",
    options: ["bark", "eat", "read", "write"],
    answer: 0
  },
  {
    question: "I ___ my teeth. (transitive)",
    options: ["brush", "sleep", "dance", "sing"],
    answer: 0
  },
  {
    question: "Flowers ___ in spring. (intransitive)",
    options: ["bloom", "cut", "paint", "buy"],
    answer: 0
  },
  {
    question: "He ___ the window. (transitive)",
    options: ["closes", "jumps", "sleeps", "flies"],
    answer: 0
  },
  {
    question: "Rain ___ from clouds. (intransitive)",
    options: ["falls", "catches", "holds", "carries"],
    answer: 0
  },
  {
    question: "___ a bird in the tree.",
    options: ["There is", "There are", "Is there", "Are there"],
    answer: 0
  },
  {
    question: "___ water in the bottle.",
    options: ["There is", "There are", "Is there", "Are there"],
    answer: 0
  },
  {
    question: "___ children in the park?",
    options: ["Are there", "There is", "Is there", "There are"],
    answer: 0
  },
  {
    question: "He is ___ doctor.",
    options: ["a", "an", "the", "no"],
    answer: 0
  },
  {
    question: "I see ___ dog.",
    options: ["a", "an", "the", "no"],
    answer: 0
  },
  {
    question: "___ moon is bright tonight.",
    options: ["The", "A", "An", "no"],
    answer: 0
  },
  {
    question: "___ stars are beautiful.",
    options: ["The", "A", "An", "no"],
    answer: 3
  },
  {
    question: "___ are my shoes.",
    options: ["These", "This", "That", "Those"],
    answer: 0
  },
  {
    question: "Look at ___ birds!",
    options: ["Those", "This", "That", "These"],
    answer: 3
  },
  {
    question: "___ bags are heavy.",
    options: ["These", "This", "That", "Those"],
    answer: 3
  },
  {
    question: "___ am happy today.",
    options: ["I", "Me", "My", "Mine"],
    answer: 0
  },
  {
    question: "___ is a teacher.",
    options: ["She", "Her", "Hers", "Him"],
    answer: 0
  },
  {
    question: "Give ___ the book.",
    options: ["me", "I", "my", "mine"],
    answer: 0
  },
  {
    question: "How do you write \"8\"?",
    options: ["Eight", "Eighteen", "Eighty", "Eat"],
    answer: 0
  },
  {
    question: "What is \"40\" in words?",
    options: ["Forty", "Fourty", "Four teen", "For tea"],
    answer: 0
  },
  {
    question: "Students ___ wear uniforms.",
    options: ["must", "can", "may", "would"],
    answer: 0
  },
  {
    question: "___ you help me please?",
    options: ["Can", "Must", "May", "Would"],
    answer: 0
  },
  {
    question: "I ___ speak English.",
    options: ["can", "must", "may", "would"],
    answer: 0
  },
  {
    question: "She ___ swim very well.",
    options: ["can", "must", "may", "would"],
    answer: 0
  },
  {
    question: "You ___ see a doctor.",
    options: ["should", "can", "must", "would"],
    answer: 0
  },
  {
    question: "___ is my pen.",
    options: ["This", "That", "These", "Those"],
    answer: 0
  }
];
