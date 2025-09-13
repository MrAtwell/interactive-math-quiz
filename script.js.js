function checkAnswer(inputId, correctAnswer) {
    const input = document.getElementById(inputId);
    const feedback = document.getElementById("feedback-" + inputId);
    const userAnswer = input.value.trim();

    if (userAnswer === "") {
        feedback.textContent = "Please enter an answer.";
        feedback.className = "feedback incorrect-feedback";
        input.classList.add("incorrect");
        input.classList.remove("correct");
        return;
    }

    if (parseFloat(userAnswer) === correctAnswer) {
        feedback.textContent = "Great job! That’s correct.";
        feedback.className = "feedback correct-feedback";
        input.classList.add("correct");
        input.classList.remove("incorrect");
    } else {
        feedback.textContent = "Not quite. Try again!";
        feedback.className = "feedback incorrect-feedback";
        input.classList.add("incorrect");
        input.classList.remove("correct");
    }
}

function showSolution(solutionId) {
    const solution = document.getElementById(solutionId);
    solution.style.display = solution.style.display === "block" ? "none" : "block";
}

function resetQuestion(inputId, feedbackId, solutionId) {
    const input = document.getElementById(inputId);
    const feedback = document.getElementById(feedbackId);
    const solution = document.getElementById(solutionId);

    input.value = "";
    input.classList.remove("correct", "incorrect");
    feedback.textContent = "";
    feedback.className = "feedback";
    solution.style.display = "none";
}

function checkAll(section) {
    const inputs = document.querySelectorAll(`#section${section} input`);
    inputs.forEach(input => {
        const qId = input.id;
        const correct = answerKey[qId];
        if (correct !== undefined) {
            checkAnswer(qId, correct);
        }
    });
}

function resetAll(section) {
    const inputs = document.querySelectorAll(`#section${section} input`);
    inputs.forEach(input => {
        const qId = input.id;
        resetQuestion(qId, "feedback-" + qId, "solution-" + qId);
    });
}

// Map each question ID to its correct answer
const answerKey = {
    q1: 24,
    q2: 24,
    q3: 51,
    q4: 96,   // corrected value
    q5: 9,
    q6: 1,
    q7: 25,
    q8: 8,
    q9: 71,   // corrected value
    q10: 25,
    q11: 25,
    q12: 9,
    q13: 1
};

// Add IDs for section wrappers for checkAll/resetAll
document.querySelectorAll(".section").forEach((sec, i) => {
    sec.id = "section" + (i + 1);
});