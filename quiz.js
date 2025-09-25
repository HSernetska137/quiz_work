const prompt = require("readline-sync");
const emoji = require("node-emoji");
const quizQuestions = require("./questions");

let currentQuestions = [];
let userAnswers = [];
let score = 0;
let totalPossiblePoints = 0;
let playerName = "";
let quizHistory = [];

// Helper function to get random items from array
function getRandomItems(array, count) {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Shuffle array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Generate random quiz (3 MC, 2 TF, 1 FB)
function generateRandomQuiz() {
    const multipleChoice = quizQuestions.filter(q => q.type === "multiple_choice");
    const trueFalse = quizQuestions.filter(q => q.type === "True_False");
    const fillBlank = quizQuestions.filter(q => q.type === "Fill_Blank");
    
    const selectedMC = getRandomItems(multipleChoice, 3);
    const selectedTF = getRandomItems(trueFalse, 2);
    const selectedFB = getRandomItems(fillBlank, 1);
    
    const quiz = [...selectedMC, ...selectedTF, ...selectedFB];
    return shuffleArray(quiz);
}

// Show main menu
function showMainMenu() {
    let choice;
    do {
        console.log("\n" + "=".repeat(30));
        console.log("QUIZ MENU");
        console.log("=".repeat(30));
        console.log("1. Start Random Quiz (6 questions)");
        console.log("2. Start Full Quiz (all questions)");
        console.log("3. Practice by Question Type");
        console.log("4. View Quiz History");
        console.log("5. View Statistics");
        console.log("6. Exit");
        
        choice = Number(prompt.question("\nSelect an option (1-6): "));
        
        switch(choice) {
            case 1:
                startRandomQuiz();
                break;
            case 2:
                startFullQuiz();
                break;
            case 3:
                practiceByType();
                break;
            case 4:
                viewHistory();
                break;
            case 5:
                viewStatistics();
                break;
            case 6:
                exitQuiz();
                break;
            default:
                console.log("Invalid choice. Please select 1-6.");
        }
    } while(choice !== 6);
}

// Start random quiz
function startRandomQuiz() {
    currentQuestions = generateRandomQuiz();
    runQuiz("Random Quiz");
}

// Start full quiz
function startFullQuiz() {
    currentQuestions = shuffleArray([...quizQuestions]);
    runQuiz("Full Quiz");
}

// Practice by question type
function practiceByType() {
    console.log("\nSelect question type to practice:");
    console.log("1. Multiple Choice");
    console.log("2. True/False");
    console.log("3. Fill in the Blank");
    
    const choice = Number(prompt.question("Enter choice (1-3): "));
    let questionType;
    let typeName;
    
    switch(choice) {
        case 1:
            questionType = "multiple_choice";
            typeName = "Multiple Choice";
            break;
        case 2:
            questionType = "True_False";
            typeName = "True/False";
            break;
        case 3:
            questionType = "Fill_Blank";
            typeName = "Fill in the Blank";
            break;
        default:
            console.log("Invalid choice.");
            return;
    }
    
    currentQuestions = quizQuestions.filter(q => q.type === questionType);
    runQuiz(typeName + " Practice");
}

// Reset quiz state for new quiz
function resetQuizState() {
    userAnswers = [];
    score = 0;
    totalPossiblePoints = 0;
}

// Main quiz runner
function runQuiz(quizType) {
    resetQuizState();
    
    console.log("\n" + "=".repeat(40));
    console.log("STARTING " + quizType.toUpperCase());
    console.log("Total Questions: " + currentQuestions.length);
    console.log("=".repeat(40) + "\n");
    
    // Calculate total possible points
    for (let question of currentQuestions) {
        totalPossiblePoints += question.points;
    }
    
    // Ask each question
    for (let i = 0; i < currentQuestions.length; i++) {
        askQuestion(currentQuestions[i], i + 1);
    }
    
    // Show results
    showResults(quizType);
    
    // Save to history
    saveToHistory(quizType);
    
    // Ask if they want to review answers
    offerReview();
}

// Ask individual question
function askQuestion(question, questionNumber) {
    console.log("\nQuestion " + questionNumber + "/" + currentQuestions.length + " (" + question.points + " points)");
    console.log("-".repeat(50));
    console.log(question.question);
    
    let userAnswer;
    let isCorrect = false;
    
    switch(question.type) {
        case "multiple_choice":
            userAnswer = askMultipleChoice(question);
            isCorrect = userAnswer === question.correctAnswer;
            break;
        case "True_False":
            userAnswer = askTrueFalse(question);
            isCorrect = userAnswer === question.correctAnswer;
            break;
        case "Fill_Blank":
            userAnswer = askFillBlank(question);
            isCorrect = checkFillBlank(userAnswer, question);
            break;
    }
    
    // Store answer
    userAnswers.push({
        question: question,
        userAnswer: userAnswer,
        isCorrect: isCorrect,
        pointsEarned: isCorrect ? question.points : 0
    });
    
    // Update score
    if (isCorrect) {
        score += question.points;
        console.log("✅ Correct!");
    } else {
        console.log("❌ Incorrect!");
    }
    
    console.log("Current Score: " + score + "/" + totalPossiblePoints);
}

// Ask multiple choice question
function askMultipleChoice(question) {
    console.log("");
    for (let i = 0; i < question.answerOptions.length; i++) {
        console.log((i + 1) + ". " + question.answerOptions[i]);
    }
    
    let answer;
    let validInput = false;
    while (!validInput) {
        answer = Number(prompt.question("\nEnter your choice (1-4): ")) - 1;
        if (answer >= 0 && answer < question.answerOptions.length) {
            validInput = true;
        } else {
            console.log("Invalid choice. Please enter 1-4.");
        }
    }
    return answer;
}

// Ask true/false question
function askTrueFalse(question) {
    console.log("\n1. True");
    console.log("2. False");
    
    let answer;
    let validInput = false;
    while (!validInput) {
        answer = Number(prompt.question("\nEnter your choice (1-2): "));
        if (answer === 1 || answer === 2) {
            validInput = true;
        } else {
            console.log("Invalid choice. Please enter 1 or 2.");
        }
    }
    return answer === 1 ? "True" : "False";
}

// Ask fill in the blank question
function askFillBlank(question) {
    return prompt.question("\nYour answer: ").trim();
}

// Check fill in the blank answer
function checkFillBlank(userAnswer, question) {
    const lowerUserAnswer = userAnswer.toLowerCase();
    return question.acceptableAnswer.some(acceptable => 
        acceptable.toLowerCase() === lowerUserAnswer
    );
}

// Show quiz results
function showResults(quizType) {
    const percentage = Math.round((score / totalPossiblePoints) * 100);
    
    console.log("\n" + "=".repeat(50));
    console.log("🎉 QUIZ COMPLETED! 🎉");
    console.log("=".repeat(50));
    console.log("Quiz Type: " + quizType);
    console.log("Player: " + playerName);
    console.log("Score: " + score + "/" + totalPossiblePoints + " (" + percentage + "%)");
    console.log("Questions Answered: " + currentQuestions.length);
    console.log("Correct Answers: " + userAnswers.filter(a => a.isCorrect).length);
    
    // Performance feedback
    if (percentage >= 90) {
        console.log("🌟 Excellent! You're a movie expert!");
    } else if (percentage >= 70) {
        console.log("👍 Great job! You know your movies!");
    } else if (percentage >= 50) {
        console.log("👌 Not bad! Keep watching more movies!");
    } else {
        console.log("📚 Time to binge-watch some classics!");
    }
    
    console.log("=".repeat(50));
}

// Offer answer review
function offerReview() {
    const review = prompt.question("\nWould you like to review your answers? (y/n): ").toLowerCase();
    if (review === 'y' || review === 'yes') {
        reviewAnswers();
    }
}

// Review answers
function reviewAnswers() {
    console.log("\n" + "=".repeat(50));
    console.log("ANSWER REVIEW");
    console.log("=".repeat(50));
    
    for (let i = 0; i < userAnswers.length; i++) {
        const answer = userAnswers[i];
        const question = answer.question;
        
        console.log("\nQuestion " + (i + 1) + ": " + question.question);
        console.log("Your Answer: " + formatUserAnswer(answer.userAnswer, question));
        console.log("Correct Answer: " + formatCorrectAnswer(question));
        console.log("Status: " + (answer.isCorrect ? "✅ Correct" : "❌ Incorrect"));
        console.log("Points: " + answer.pointsEarned + "/" + question.points);
        
        // Show explanation for True/False and Fill Blank
        if (question.explanation) {
            console.log("Explanation: " + question.explanation);
        }
        
        console.log("-".repeat(30));
    }
}

// Format user answer for display
function formatUserAnswer(userAnswer, question) {
    if (question.type === "multiple_choice") {
        return question.answerOptions[userAnswer];
    }
    return userAnswer;
}

// Format correct answer for display
function formatCorrectAnswer(question) {
    if (question.type === "multiple_choice") {
        return question.answerOptions[question.correctAnswer];
    } else if (question.type === "Fill_Blank") {
        return question.correctAnswer;
    }
    return question.correctAnswer;
}

// Save quiz to history
function saveToHistory(quizType) {
    const quizResult = {
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        quizType: quizType,
        score: score,
        totalPoints: totalPossiblePoints,
        percentage: Math.round((score / totalPossiblePoints) * 100),
        questionsCount: currentQuestions.length,
        correctAnswers: userAnswers.filter(a => a.isCorrect).length
    };
    
    quizHistory.push(quizResult);
}

// View quiz history
function viewHistory() {
    if (quizHistory.length === 0) {
        console.log("\nNo quiz history available. Take a quiz first!");
        return;
    }
    
    console.log("\n" + "=".repeat(50));
    console.log("QUIZ HISTORY");
    console.log("=".repeat(50));
    
    for (let i = 0; i < quizHistory.length; i++) {
        const quiz = quizHistory[i];
        console.log((i + 1) + ". " + quiz.date + " " + quiz.time);
        console.log("   Type: " + quiz.quizType);
        console.log("   Score: " + quiz.score + "/" + quiz.totalPoints + " (" + quiz.percentage + "%)");
        console.log("   Questions: " + quiz.correctAnswers + "/" + quiz.questionsCount + " correct");
        console.log("");
    }
}

// View statistics
function viewStatistics() {
    if (quizHistory.length === 0) {
        console.log("\nNo statistics available. Take a quiz first!");
        return;
    }
    
    console.log("\n" + "=".repeat(50));
    console.log("QUIZ STATISTICS");
    console.log("=".repeat(50));
    
    const totalQuizzes = quizHistory.length;
    const averageScore = quizHistory.reduce((sum, quiz) => sum + quiz.percentage, 0) / totalQuizzes;
    const bestScore = Math.max(...quizHistory.map(quiz => quiz.percentage));
    const totalQuestions = quizHistory.reduce((sum, quiz) => sum + quiz.questionsCount, 0);
    const totalCorrect = quizHistory.reduce((sum, quiz) => sum + quiz.correctAnswers, 0);
    
    console.log("Player: " + playerName);
    console.log("Total Quizzes Taken: " + totalQuizzes);
    console.log("Average Score: " + Math.round(averageScore) + "%");
    console.log("Best Score: " + bestScore + "%");
    console.log("Total Questions Answered: " + totalQuestions);
    console.log("Total Correct Answers: " + totalCorrect);
    console.log("Overall Accuracy: " + Math.round((totalCorrect / totalQuestions) * 100) + "%");
    
    // Quiz type breakdown
    const quizTypes = {};
    quizHistory.forEach(quiz => {
        if (!quizTypes[quiz.quizType]) {
            quizTypes[quiz.quizType] = { count: 0, totalScore: 0 };
        }
        quizTypes[quiz.quizType].count++;
        quizTypes[quiz.quizType].totalScore += quiz.percentage;
    });
    
    console.log("\nBreakdown by Quiz Type:");
    for (let type in quizTypes) {
        const avgScore = Math.round(quizTypes[type].totalScore / quizTypes[type].count);
        console.log("  " + type + ": " + quizTypes[type].count + " attempts, " + avgScore + "% average");
    }
}

// Exit quiz
function exitQuiz() {
    console.log("\nThank you for playing, " + playerName + "!");
    console.log("🎬 Come back soon for more movie trivia! 🎬");
    console.log("Goodbye! 👋");
}

// Get player name
function getPlayerName() {
    playerName = prompt.question("Enter your name: ");
    console.log("\nHello " + playerName + "! Let's start the quiz.\n");
}

// Export functions so main.js can use them
module.exports = {
    showMainMenu,
    getPlayerName
};