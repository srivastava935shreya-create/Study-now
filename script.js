const generateBtn = document.querySelector(".generate-btn");

generateBtn.addEventListener("click", () => {

    const subject = document.getElementById("subject").value;
    const topic = document.getElementById("topic").value;
    const examDate = document.getElementById("exam-date").value;
    const confidence = document.getElementById("confidence").value;
    const hours = document.getElementById("hours").value;
    const mood = document.getElementById("mood").value;
    const startTime = document.getElementById("start-time").value;
    const syllabus = document.getElementById("syllabus").value;
    const targetScore = document.getElementById("target-score").value;
    const difficulty = document.getElementById("difficulty").value;

    if (
        !subject ||
        !topic ||
        !examDate ||
        !confidence ||
        !hours ||
        !mood ||
        !startTime ||
        !syllabus ||
        !targetScore ||
        !difficulty
    ) {
        alert("Please fill all fields.");
        return;
    }

    const today = new Date();
    const exam = new Date(examDate);

    const daysLeft = Math.ceil(
        (exam - today) / (1000 * 60 * 60 * 24)
    );

    const remainingSyllabus = 100 - syllabus;

    let procrastinationScore = 5;

    if (confidence < 4) procrastinationScore += 2;
    if (hours < 2) procrastinationScore += 2;
    if (daysLeft < 10) procrastinationScore += 2;

    if (procrastinationScore > 10)
        procrastinationScore = 10;

    let studyTechnique = "Spaced Repetition";

    if (difficulty === "Hard")
        studyTechnique = "Active Recall";

    if (mood === "Tired")
        studyTechnique = "Pomodoro Technique";

    if (mood === "Stressed")
        studyTechnique = "Time Blocking";

    document.getElementById("study-plan").innerHTML = `
        <b>Subject:</b> ${subject}<br><br>

        <b>Topic:</b> ${topic}<br><br>

        <b>Difficulty:</b> ${difficulty}<br><br>

        <b>Syllabus Remaining:</b> ${remainingSyllabus}%<br><br>

        <b>Target Score:</b> ${targetScore}%<br><br>

        Study for <b>${hours} hour(s)</b>
        starting at <b>${startTime}</b>.

        Focus on completing remaining syllabus
        before revision.
    `;

    document.getElementById(
        "procrastination-score"
    ).innerHTML =
        procrastinationScore + "/10";

    document.getElementById(
        "smart-reminders"
    ).innerHTML = `
        Complete ${topic} today.
        Revise before sleeping.
        Track your progress daily.
    `;

    document.getElementById(
        "study-technique"
    ).innerHTML =
        studyTechnique;

    document.getElementById(
        "motivation-message"
    ).innerHTML =
        "Small consistent efforts every day will outperform last-minute cramming.";

    document.getElementById(
        "consequences"
    ).innerHTML =
        daysLeft < 10
        ? "High Risk: Delaying preparation may affect your target score."
        : "You still have time. Stay consistent and follow the plan.";

    document.getElementById(
        "streak"
    ).innerHTML =
        Math.floor(Math.random() * 15 + 1) +
        " Day Streak 🔥";
});