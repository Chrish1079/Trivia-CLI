import readline from 'readline';
import { triviaQuestions, getQuestions, shuffleQuestions } from './questions.js';

class TriviaGame {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.answers = [];
    this.startTime = null;
    this.endTime = null;
    this.questionStartTime = null;
  }

  displayWelcome() {
    console.clear();
    console.log("\n" + "=".repeat(60));
    console.log("        WELCOME TO THE CLI TRIVIA GAME! ");
    console.log("=".repeat(60));
    console.log("\n Test your knowledge across various categories!");
    console.log("\n INSTRUCTIONS:");
    console.log("   • Answer each question by typing A, B, C, or D");
    console.log("   • Get instant feedback on each answer");
    console.log("   • Your time will be tracked");
    console.log("   • Final score and summary will be shown at the end");
    console.log("\n" + "=".repeat(60) + "\n");
  }

  prompt(question) {
    return new Promise((resolve) => {
      this.rl.question(question, (answer) => {
        resolve(answer.trim());
      });
    });
  }

  async start() {
    this.displayWelcome();
    
    const response = await this.prompt("Would you like to start the quiz? (yes/no): ");
    
    if (response.toLowerCase() === 'yes' || response.toLowerCase() === 'y') {
      await this.setupGame();
    } else {
      console.log("\n👋 Maybe next time! Goodbye!");
      this.rl.close();
    }
  }

  async setupGame() {
    console.log("\n  Setting up your trivia game...\n");
    
    this.questions = shuffleQuestions(getQuestions(10));
    
    console.log(` Loaded ${this.questions.length} questions`);
    console.log("\n Get ready! The game will start in 3 seconds...\n");
    
    await this.delay(3000);
    
    this.startTime = Date.now();
    await this.playGame();
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async playGame() {
    for (let i = 0; i < this.questions.length; i++) {
      this.currentQuestionIndex = i;
      await this.askQuestion(this.questions[i]);
    }
    
    this.endTime = Date.now();
    await this.showGameOver();
  }

  async askQuestion(questionObj) {
    console.clear();
    this.questionStartTime = Date.now();
    
    console.log("\n" + "─".repeat(60));
    console.log(`Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`);
    console.log(`Category: ${questionObj.category}`);
    console.log("─".repeat(60) + "\n");
    
    console.log(` ${questionObj.question}\n`);
    
    questionObj.options.forEach(option => {
      console.log(`   ${option}`);
    });
    
    console.log();
    
    let userAnswer = await this.getUserAnswer();
    
    await this.checkAnswer(questionObj, userAnswer);
  }

  async getUserAnswer() {
    let answer = '';
    let isValid = false;
    
    while (!isValid) {
      answer = (await this.prompt("Your answer (A/B/C/D): ")).toUpperCase();
      
      if (['A', 'B', 'C', 'D'].includes(answer)) {
        isValid = true;
      } else {
        console.log(" Invalid input! Please enter A, B, C, or D.\n");
      }
    }
    
    return answer;
  }

  async checkAnswer(questionObj, userAnswer) {
    const questionEndTime = Date.now();
    const timeSpent = ((questionEndTime - this.questionStartTime) / 1000).toFixed(1);
    
    const isCorrect = userAnswer === questionObj.correctAnswer;
    
    this.answers.push({
      question: questionObj.question,
      userAnswer: userAnswer,
      correctAnswer: questionObj.correctAnswer,
      isCorrect: isCorrect,
      category: questionObj.category,
      timeSpent: timeSpent
    });
    
    console.log("\n" + "─".repeat(60));
    
    if (isCorrect) {
      this.score++;
      console.log(" CORRECT! Well done! 🎉");
      console.log(`⏱  Time taken: ${timeSpent} seconds`);
    } else {
      console.log(" INCORRECT!");
      console.log(` The correct answer was: ${questionObj.correctAnswer}`);
      console.log(`  Time taken: ${timeSpent} seconds`);
    }
    
    console.log("─".repeat(60));
    console.log(`\n Current Score: ${this.score}/${this.currentQuestionIndex + 1}`);
    
    await this.waitForUser();
  }

  async waitForUser() {
    await this.prompt("\nPress Enter to continue...");
  }

  async showGameOver() {
    console.clear();
    
    const totalTime = ((this.endTime - this.startTime) / 1000).toFixed(1);
    const percentage = ((this.score / this.questions.length) * 100).toFixed(1);
    
    console.log("\n" + "=".repeat(60));
    console.log("                    🎮 GAME OVER! 🎮");
    console.log("=".repeat(60) + "\n");
    
    console.log(" FINAL RESULTS:\n");
    console.log(`   ✓ Questions Answered: ${this.questions.length}`);
    console.log(`   ✓ Correct Answers: ${this.score}`);
    console.log(`   ✓ Incorrect Answers: ${this.questions.length - this.score}`);
    console.log(`   ✓ Accuracy: ${percentage}%`);
    console.log(`   ✓ Total Time: ${totalTime} seconds`);
    
    this.displayPerformanceFeedback(percentage);
    
    await this.showDetailedReview();
    
    await this.playAgain();
  }

  displayPerformanceFeedback(percentage) {
    console.log("\n PERFORMANCE:\n");
    
    if (percentage === 100) {
      console.log("    PERFECT SCORE! You're a trivia master! ");
    } else if (percentage >= 80) {
      console.log("    EXCELLENT! Great job!");
    } else if (percentage >= 60) {
      console.log("    GOOD! Keep practicing!");
    } else if (percentage >= 40) {
      console.log("    NOT BAD! Room for improvement!");
    } else {
      console.log("    Keep learning! Practice makes perfect!");
    }
  }

  async showDetailedReview() {
    console.log("\n" + "=".repeat(60));
    console.log("                 DETAILED REVIEW");
    console.log("=".repeat(60) + "\n");
    
    const response = await this.prompt("Would you like to see a detailed review? (yes/no): ");
    
    if (response.toLowerCase() === 'yes' || response.toLowerCase() === 'y') {
      console.log();
      
      
      const correctAnswers = this.answers.filter(answer => answer.isCorrect);
      const incorrectAnswers = this.answers.filter(answer => !answer.isCorrect);
      
      const formattedAnswers = this.answers.map((answer, index) => {
        const status = answer.isCorrect ? '' : '';
        return `${status} Q${index + 1}: ${answer.question}\n   Your answer: ${answer.userAnswer} | Correct: ${answer.correctAnswer} | Time: ${answer.timeSpent}s`;
      });
      
      formattedAnswers.forEach(formatted => {
        console.log(formatted);
        console.log();
      });
      
      const totalTimeSpent = this.answers.reduce((total, answer) => {
        return total + parseFloat(answer.timeSpent);
      }, 0);
      
      const avgTime = (totalTimeSpent / this.answers.length).toFixed(1);
      
      console.log("─".repeat(60));
      console.log(` STATISTICS:`);
      console.log(`   Average time per question: ${avgTime} seconds`);
      
      const categoryStats = this.answers.reduce((stats, answer) => {
        if (!stats[answer.category]) {
          stats[answer.category] = { correct: 0, total: 0 };
        }
        stats[answer.category].total++;
        if (answer.isCorrect) {
          stats[answer.category].correct++;
        }
        return stats;
      }, {});
      
      console.log(`\n PERFORMANCE BY CATEGORY:`);
      Object.entries(categoryStats).forEach(([category, stat]) => {
        const categoryPercentage = ((stat.correct / stat.total) * 100).toFixed(0);
        console.log(`   ${category}: ${stat.correct}/${stat.total} (${categoryPercentage}%)`);
      });
      
      console.log("─".repeat(60) + "\n");
    }
  }

  async playAgain() {
    const response = await this.prompt("Would you like to play again? (yes/no): ");
    
    if (response.toLowerCase() === 'yes' || response.toLowerCase() === 'y') {
      this.currentQuestionIndex = 0;
      this.score = 0;
      this.answers = [];
      this.startTime = null;
      this.endTime = null;
      this.questionStartTime = null;
      
      await this.setupGame();
    } else {
      console.log("\n" + "=".repeat(60));
      console.log("    Thank you for playing! See you next time! ");
      console.log("=".repeat(60) + "\n");
      this.rl.close();
    }
  }
}

const game = new TriviaGame();
game.start();

