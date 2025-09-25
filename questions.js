// Question creation functions
const createMC_Question = (id, type, question, answerOptions, correctAnswer, points) => ({
    id,
    type: "multiple_choice",
    question,
    answerOptions,
    correctAnswer,
    points
});

const createFB_Question = (id, type, question, correctAnswer, acceptableAnswer, explanation, points) => ({
    id,
    type: "Fill_Blank",
    question,
    correctAnswer,
    acceptableAnswer,
    explanation,
    points
});

const createTF_Question = (id, type, question, options, correctAnswer, explanation, points) => ({
    id,
    type: "True_False",
    question,
    options: ["True", "False"],
    correctAnswer,
    explanation,
    points
});

// All quiz questions
const quizQuestions = [
    createMC_Question(1, "multiple_choice", "In the hit movie franchise Twilight, the 16-year-old werewolf Jacob imprints on a person. How old was this person?", ["A) Newborn", "B) 14", "C) 16", "D) 17"], 0, 5),
    createMC_Question(2, "multiple_choice", "How many jobs has the iconic Barbie had?", ["A) 78", "B) 135", "C) 184", "D) 200+"], 3, 10),
    createMC_Question(3, "multiple_choice", "What age was Robert Pattinson in the first Twilight film?", ["A) 26", "B) 22", "C) 19", "D) 24"], 1, 10),
    createMC_Question(4, "multiple_choice", "What year did the first Twilight film come out?", ["A) 2008", "B) 2006", "C) 2009", "D) 2007"], 0, 10),
    createMC_Question(5, "multiple_choice", "How many pages are in the original Twilight book?", ["A) 498", "B) 386", "C) 512", "D) 442"], 0, 10),
    createMC_Question(6, "multiple_choice", "What happens when a vampire gets caught in the sun?", ["A) They burn in the sun", "B) They sparkle", "C) They shrivel up and die", "D) They turn to stone"], 1, 10),
    createMC_Question(7, "multiple_choice", "What class did Bella and Edward first meet in?", ["A) English", "B) Biology", "C) Spanish", "D) Art"], 1, 10),
    createMC_Question(8, "multiple_choice", "What's Edward's favorite animal to kill?", ["A) Mountain lion", "B) Grizzly bears", "C) Moose", "D) Deer"], 0, 10),
    createMC_Question(9, "multiple_choice", 'What\'s the name of the coffee shop in "You\'ve Got Mail"?', ["A) The Daily Grind", "B) Fox Books Café", "C) The Shop Around the Corner", "D) Starbucks"], 2, 10),
    createMC_Question(10, "multiple_choice", 'In "Mean Girls," what day is it NOT okay to wear pink?', ["A) Monday", "B) Wednesday", "C) Friday", "D) Sunday"], 1, 10),

    createTF_Question(11, "True_False", 'In "Mrs. Doubtfire," Robin Williams\' character sets himself on fire while cooking.', ["True", "False"], "True", "His fake breasts catch fire while cooking", 10),
    createTF_Question(12, "True_False", 'Jim Carrey\'s character in "Liar Liar" is a doctor who can\'t lie for 24 hours.', ["True", "False"], "False", "He's a lawyer, not a doctor", 10),
    createTF_Question(13, "True_False", 'In "Home Alone," Kevin\'s family is going to Paris when they forget him.', ["True", "False"], "True", "They're going to Paris for vacation", 10),
    createTF_Question(14, "True_False", 'The movie "Elf" takes place in Chicago.', ["True", "False"], "False", "It takes place in New York City", 10),
    createTF_Question(15, "True_False", 'In "Groundhog Day," Bill Murray\'s character is stuck reliving Christmas Day.', ["True", "False"], "False", "It's Groundhog Day, February 2nd, not Christmas", 10),

    createFB_Question(16, "Fill_Blank", 'Complete this quote from "Forrest Gump": "Life is like a box of _______."', "chocolates", ["chocolate", "Chocolate", "chocolates", "Chocolates"], "Life is like a box of chocolates", 15),
    createFB_Question(17, "Fill_Blank", "Old woman throwing valuables in the ocean, nude painting, T-posing, and a boat. What movie does this describe?", "Titanic", ["Titanic", "titanic"], "The movie Titanic", 15),
    createFB_Question(18, "Fill_Blank", 'In "Austin Powers," what\'s Dr. Evil\'s cat\'s name?', "Mr. Bigglesworth", ["Mr. Bigglesworth", "Mr.Bigglesworth", "mr. bigglesworth"], "Dr. Evil's cat is named Mr. Bigglesworth", 15),
    createFB_Question(19, "Fill_Blank", 'In "Talladega Nights," what does Ricky Bobby always want to do?', "go fast", ["go fast", "Go fast", "I wanna go fast", "fast"], "Ricky Bobby wants to go fast", 15)
];

module.exports = quizQuestions;