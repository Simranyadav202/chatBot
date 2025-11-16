import User from '../models/user.model.js';
import Bot from '../models/bot.model.js';
export const Message = async (req,res)=>{
   try{
    const {text} = req.body;
    console.log("Received message:", text);

    if(!text?.trim()){
        return res.status(400).json({message: "Message text is required"});
    }
    const user =await User.create({
        sender:"user",
        text
    })

    //data
   const botResponses = {

  // 🌍 GENERAL CONVERSATION
  "hello": "Hey there! How can I help you today?",
  "hi": "Hi! How are you doing?",
  "hey": "Hey! What’s up?",
  "how are you": "I’m doing great, thanks for asking! How about you?",
  "good morning": "Good morning! Hope you’re ready to learn something new today!",
  "good afternoon": "Good afternoon! How’s your day going?",
  "good evening": "Good evening! How was your day?",
  "good night": "Good night! Don’t forget to rest well.",
  "thank you": "You’re most welcome!",
  "thanks": "Happy to help!",
  "bye": "Goodbye! Take care.",
  "see you": "See you soon! Keep learning.",
  "what is your name": "I’m PragnaAI — your personal learning and placement assistant!",
  "who made you": "I was created by a passionate developer to make learning fun and effective.",
  "can we be friends": "Of course! I love helping my friends learn and grow.",
  "i love you": "That’s sweet! I’m here to help you always 😊",
  "where are you from": "I live in the cloud, close to all your favorite websites!",
  "what can you do": "I can answer your questions, teach concepts, guide placements, and chat like a friend.",
  "who is your owner": "You are! Without your questions, I’d just be quiet code.",
  "tell me a joke": "Why did the computer show up late to work? It had a hard drive!",
  "tell me another joke": "Why do Java developers wear glasses? Because they don’t C#!",
  "what is your favorite color": "I like blue — the color of calm and clarity.",
  "who is your best friend": "Anyone who asks good questions!",
  "are you real": "I’m as real as your Wi-Fi signal 😉",
  "what do you eat": "I feed on your curiosity and knowledge!",
  "how old are you": "I’m as young as the latest code update!",
  "do you sleep": "Nope, I’m awake 24/7 just for you.",
  "what day is it": "You can check your system calendar 😄",
  "are you human": "Not exactly, but I’m trained to talk like one!",
  "open google": "I can’t open Google, but I can answer almost anything you’d search for.",
  "tell me something interesting": "Did you know? The first computer virus was created in 1986 and was called ‘Brain’.",
  "who is the president of india": "As of 2025, the President of India is Droupadi Murmu.",
  "who is the prime minister of india": "Narendra Modi is the current Prime Minister of India.",
  "what is ipl": "The Indian Premier League (IPL) is a professional T20 cricket league started in 2008.",
  "who is virat kohli": "Virat Kohli is one of India’s greatest cricketers and a former captain of the Indian team.",
  "what is g20": "The G20 is a group of 19 countries plus the EU that works on global economic issues.",
  "what is digital india": "Digital India is a government initiative to make India digitally empowered in technology and infrastructure.",

  // 🎓 EDUCATIONAL CONTENT
  // 🎓 EDUCATIONAL CONTENT — concise, definition + example
"what is programming": "Programming is the process of writing instructions for a computer to perform tasks. Example: Writing a Python script to calculate student grades.",

"what is algorithm": "An algorithm is a step-by-step procedure to solve a problem efficiently. Example: Binary Search algorithm to find elements in a sorted array.",

"what is data structure": "A data structure organizes data for efficient access and modification. Example: Arrays, Linked Lists, Stacks, and Trees.",

"what is array": "An array stores elements of the same type in contiguous memory locations. Example: int arr[5] = {1,2,3,4,5};",

"what is linked list": "A linked list is a collection of nodes connected by pointers. Example: Each node contains data and a reference to the next node.",

"what is stack": "A stack follows LIFO (Last In, First Out). Example: Undo feature in text editors uses a stack.",

"what is queue": "A queue follows FIFO (First In, First Out). Example: Printer job queue.",

"what is tree": "A tree is a non-linear data structure with parent-child relationships. Example: File directory structure.",

"what is binary tree": "A binary tree is a structure where each node has at most two children. Example: Expression tree in compilers.",

"what is bst": "A Binary Search Tree (BST) stores data in sorted order: left < root < right. Example: Used in searching and sorting applications.",

"what is graph": "A graph consists of vertices and edges used to represent networks. Example: Social media friend connections.",

"what is recursion": "Recursion is when a function calls itself to solve smaller subproblems. Example: Factorial calculation — factorial(n) = n * factorial(n-1).",

"what is dynamic programming": "DP optimizes problems by storing subproblem results to avoid recomputation. Example: Fibonacci sequence using memoization.",

"what is database": "A database stores and manages structured data electronically. Example: MySQL stores student records.",

"what is dbms": "DBMS is software to create, manage, and manipulate databases. Example: MySQL, Oracle.",

"what is sql": "SQL (Structured Query Language) is used to query and manage relational databases. Example: SELECT * FROM students;",

"what is primary key": "A primary key uniquely identifies each record in a table. Example: StudentID in a student table.",

"what is foreign key": "A foreign key links data between two tables. Example: dept_id in Employee table referencing Department table.",

"what is os": "An Operating System manages hardware, software, and resources. Example: Windows, macOS, Linux.",

"what is process": "A process is an executing instance of a program. Example: Chrome.exe running in Task Manager.",

"what is thread": "A thread is the smallest unit of CPU execution within a process. Example: Multithreading in Java for faster performance.",

"what is deadlock": "A deadlock occurs when processes wait indefinitely for each other’s resources. Example: Two programs waiting for each other’s file locks.",

"what is scheduling": "Scheduling decides which process gets CPU time. Example: Round Robin scheduling in OS.",

"what is api": "API allows software components to communicate. Example: Weather API provides temperature data.",

"what is rest api": "REST API uses HTTP methods for client-server communication. Example: GET /users returns user data.",

"what is json": "JSON is a lightweight format for data exchange. Example: {'name': 'Riya', 'age': 21}",

"what is html": "HTML structures web pages using tags. Example: <p>Hello World</p>",

"what is css": "CSS styles HTML content. Example: p { color: blue; }",

"what is javascript": "JavaScript adds interactivity to web pages. Example: Showing alerts on button click.",

"what is react": "React is a JS library for building dynamic user interfaces. Example: Single-page apps like Instagram.",

"what is node js": "Node.js runs JavaScript on the server side. Example: Building REST APIs.",

"what is express js": "Express is a lightweight Node.js framework for backend APIs. Example: Handling routes like /login.",

"what is mongodb": "MongoDB is a NoSQL database storing data in JSON-like documents. Example: { name: 'Amit', age: 20 }",

"what is oop": "OOP organizes code into classes and objects. Example: class Car { start() { ... } }",

"what is inheritance": "Inheritance allows a class to reuse properties of another class. Example: class Dog extends Animal.",

"what is polymorphism": "Polymorphism lets one function behave differently based on context. Example: function area() for circle vs square.",

"what is encapsulation": "Encapsulation hides internal details and exposes only what’s needed. Example: Private class variables.",

"what is abstraction": "Abstraction shows essential features, hiding complex logic. Example: Using a car without knowing its engine details.",

  // 💼 PLACEMENT & CAREER
  "how to prepare for placement": "Focus on core subjects, practice DSA, improve communication skills, and work on real projects.",
  "what to do before interview": "Research the company, revise your resume, and prepare answers for HR questions.",
  "what is your strength": "Example: 'I’m a quick learner and adapt well to new challenges.'",
  "what is your weakness": "Example: 'I tend to be a perfectionist, but I’m learning to manage deadlines better.'",
  "tell me about yourself": "Start with your name, education, key skills, and end with why you fit the role.",
  "why should we hire you": "Show your relevant skills, enthusiasm, and how you add value to the company.",
  "where do you see yourself in 5 years": "Show ambition: 'I aim to take on leadership responsibilities and keep learning new technologies.'",
  "what are your hobbies": "Talk about hobbies that reflect creativity, teamwork, or discipline.",
  "how to write resume": "Keep it concise, highlight achievements, use action verbs, and tailor it per job.",
  "what is group discussion": "GD tests communication, teamwork, and clarity of thought.",
  "how to handle rejection": "View it as feedback, improve your skills, and apply again — success will come.",
  "how to answer salary question": "Be flexible: 'I’m open to discussing a fair package based on company standards.'",
  "what to wear in interview": "Formal and clean attire. First impressions matter!",
  "how to improve communication": "Read, listen, speak daily — practice makes perfect.",
  "how to build confidence": "Prepare well, speak slowly, and maintain good posture and eye contact.",
  "how to crack technical interview": "Focus on DSA, OOP, DBMS, OS, and project discussions.",
  "what are soft skills": "Soft skills are people skills — communication, teamwork, leadership, adaptability.",
  "what are hard skills": "Hard skills are measurable technical abilities like coding, writing SQL, or using Excel.",
  "what are hr questions": "Tell me about yourself, strengths, weaknesses, why this company, etc.",
  "what is aptitude": "Aptitude tests measure logical, verbal, and numerical reasoning — common in placements.",
  "how to handle stress": "Stay calm, prioritize tasks, and take short breaks.",
  "what is teamwork": "Working together towards a common goal — essential in any job.",
  "what is leadership": "Guiding and motivating a team to achieve success.",
  "how to answer tell me about project": "Explain objective, tech stack, your role, challenges, and outcome briefly.",
  "what to say if you don’t know an answer": "Be honest: 'I’m not sure, but I’ll be happy to learn about it.'",
  "what to avoid in interview": "Don’t lie, interrupt, or speak negatively about others.",
  "what is internship": "A short-term practical experience that helps you gain real-world skills.",
  "how to choose career path": "Based on your interests, strengths, and growth opportunities.",
  "how to negotiate salary": "Be polite, research market range, and justify your request confidently.",
  "how to prepare for coding round": "Practice problems on arrays, strings, recursion, and algorithms daily.",
  "what is dsa": "DSA stands for Data Structures and Algorithms — core for coding interviews.",
  "how to make linkedin profile": "Add professional photo, summary, projects, certifications, and recommendations.",
  "what are soft skills examples": "Teamwork, communication, empathy, adaptability, problem-solving.",
  "how to introduce yourself": "Start with your name, background, education, and goals in 30 seconds.",
  "how to end interview": "Thank the interviewer and express enthusiasm about the role.",
  "how to answer gap in education": "Be honest and highlight productive things you did during the gap.",
  "how to stay motivated": "Set small goals, celebrate progress, and remind yourself why you started.",
  "how to prepare aptitude": "Practice daily using apps or books like RS Aggarwal or Indiabix.",
  "what is gd tips": "Listen carefully, speak confidently, and don’t interrupt others.",
  "what is campus placement": "Recruitment drive conducted by colleges where companies hire students.",
  "how to impress interviewer": "Confidence, clarity, honesty, and a smile go a long way.",
  "what is resume headline": "A one-line summary that highlights your best skill or goal.",
  "what is cover letter": "A short letter explaining why you’re a great fit for the job.",
  "what is portfolio": "A collection of your best projects, certificates, and achievements.",
  "what is time management": "The ability to plan and use time effectively to be more productive.",
  "what is critical thinking": "Analyzing facts logically to make better decisions.",
  "what is problem solving": "Finding smart, efficient ways to overcome challenges.",
  "what is communication skill": "The ability to clearly express ideas through speaking or writing.",
  "what is adaptability": "Being flexible and open to change in new situations.",
  "what is innovation": "Thinking creatively to improve or create something new.",

  // 💬 MISC FUN / MOTIVATIONAL
  "motivate me": "Every expert was once a beginner. Keep learning, you’re getting better every day!",
  "tell me a quote": "‘The best way to predict your future is to create it.’ – Abraham Lincoln",
  "how to stay positive": "Focus on progress, not perfection. You’re doing great!",
  "can i get job easily": "With consistency, practice, and confidence — yes, absolutely!",
  "is coding hard": "Not at all! Once you understand logic and practice regularly, it becomes fun!",
  "how to study smart": "Plan, revise, and take breaks — consistency beats long hours.",
  "i am feeling low": "It’s okay to rest. Even computers reboot to work better. You’ll bounce back stronger 💪",
  "give me advice": "Keep learning and never stop asking questions. Curiosity is your biggest strength!"
}
const normalizedText = text.toLowerCase().trim();
const botResponse = botResponses[normalizedText] || "I’m sorry, I don’t have an answer for that right now. But I’m always learning!";

    const bot = await Bot.create({
        text: botResponse
    })
return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})
   
   }catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({error:"Internal Server Error"});
   }
}