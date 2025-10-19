
export const triviaQuestions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["A) London", "B) Berlin", "C) Paris", "D) Madrid"],
    correctAnswer: "C",
    category: "Geography"
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["A) Venus", "B) Mars", "C) Jupiter", "D) Saturn"],
    correctAnswer: "B",
    category: "Science"
  },
  {
    id: 3,
    question: "Who painted the Mona Lisa?",
    options: ["A) Vincent van Gogh", "B) Pablo Picasso", "C) Leonardo da Vinci", "D) Michelangelo"],
    correctAnswer: "C",
    category: "Art"
  },
  {
    id: 4,
    question: "What is the largest ocean on Earth?",
    options: ["A) Atlantic Ocean", "B) Indian Ocean", "C) Arctic Ocean", "D) Pacific Ocean"],
    correctAnswer: "D",
    category: "Geography"
  },
  {
    id: 5,
    question: "In which year did World War II end?",
    options: ["A) 1943", "B) 1944", "C) 1945", "D) 1946"],
    correctAnswer: "C",
    category: "History"
  },
  {
    id: 6,
    question: "What is the smallest prime number?",
    options: ["A) 0", "B) 1", "C) 2", "D) 3"],
    correctAnswer: "C",
    category: "Mathematics"
  },
  {
    id: 7,
    question: "Which programming language is known as the 'language of the web'?",
    options: ["A) Python", "B) JavaScript", "C) Java", "D) C++"],
    correctAnswer: "B",
    category: "Technology"
  },
  {
    id: 8,
    question: "What is the chemical symbol for gold?",
    options: ["A) Go", "B) Gd", "C) Au", "D) Ag"],
    correctAnswer: "C",
    category: "Science"
  },
  {
    id: 9,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["A) Charles Dickens", "B) William Shakespeare", "C) Jane Austen", "D) Mark Twain"],
    correctAnswer: "B",
    category: "Literature"
  },
  {
    id: 10,
    question: "What is the speed of light in vacuum?",
    options: ["A) 300,000 km/s", "B) 150,000 km/s", "C) 450,000 km/s", "D) 600,000 km/s"],
    correctAnswer: "A",
    category: "Science"
  }
];

export function getQuestions(count = 10) {
  return triviaQuestions.slice(0, count);
}

export function shuffleQuestions(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

