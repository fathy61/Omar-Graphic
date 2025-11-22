const container = document.getElementById("questionsContainer");

function renderTextQuestion(questionArray, index = 0, branchKey) {
  container.innerHTML = "";
  const currentQuestion = questionArray[index];

  const questionBox = document.createElement("div");
  questionBox.className = "question-box";

  const questionText = document.createElement("p");
  questionText.className = "question-text";
  questionText.innerText = currentQuestion.question;

  const input = document.createElement("input");
  input.type = "text";
  input.className = "input-textarea";
  input.placeholder = "Type your answer here…";

  if (allAnswers[currentQuestion.question]) {
  input.value = allAnswers[currentQuestion.question];
  }

  const buttonsDiv = document.createElement("div");
  buttonsDiv.className = "question-buttons";

  const prevBtn = document.createElement("button");
  prevBtn.className = "prev-btn";
  prevBtn.innerText = "Previous";

  const nextBtn = document.createElement("button");
  nextBtn.className = "next-btn";
  nextBtn.innerText = index === questionArray.length - 1 ? "Submit" : "Next";

  buttonsDiv.appendChild(prevBtn);
  buttonsDiv.appendChild(nextBtn);

  questionBox.appendChild(questionText);
  questionBox.appendChild(input);
  questionBox.appendChild(buttonsDiv);
  container.appendChild(questionBox);

nextBtn.addEventListener("click", () => {
  const answer = input.value.trim();
  if (!answer) {
    showToast("Please enter your answer.");
    return;
  }

  // Disable الزرار ومنع أي ضغطات تانية
  nextBtn.disabled = true;
  // استبدال النص بأيقونة تحميل (Font Awesome)
  nextBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

  allAnswers[currentQuestion.question] = answer;

  localStorage.setItem('allAnswers', JSON.stringify(allAnswers));
  localStorage.setItem('currentQuestionIndex', index + 1);

  if (index + 1 < questionArray.length) {
    renderTextQuestion(questionArray, index + 1, branchKey);
  } else {
    // إرسال النتائج
    sendAnswers().finally(() => {
      nextBtn.disabled = false; // إعادة تمكين الزر لو عايز بعد الارسال (اختياري)
    });
    localStorage.removeItem('allAnswers');
    localStorage.removeItem('currentQuestionIndex');
  }
});


  prevBtn.addEventListener("click", () => {
    if (index > 0) renderTextQuestion(questionArray, index - 1, branchKey);
    else renderQuestion(firstQuestion);
  });
}

function renderQuestion(questionObj) {
  container.innerHTML = "";

  const questionBox = document.createElement("div");
  questionBox.className = "question-radio-box";

  const questionText = document.createElement("p");
  questionText.className = "question-text";
  questionText.innerText = questionObj.question;

  const optionsDiv = document.createElement("div");
  optionsDiv.className = "options";

  questionObj.options.forEach(option => {
    const label = document.createElement("label");
    label.className = "option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "firstChoice";
    input.value = option.key;

    if (allAnswers[questionObj.question] && allAnswers[questionObj.question].startsWith(option.key)) {
    input.checked = true;
  }

    const letter = document.createElement("span");
    letter.className = "letter";
    letter.innerText = option.key;

    const text = document.createElement("span");
    text.className = "text";
    text.innerText = option.text;

    label.append(input, letter, text);
    optionsDiv.appendChild(label);
  });

  const buttonsDiv = document.createElement("div");
  buttonsDiv.className = "question-buttons";

  const nextBtn = document.createElement("button");
  nextBtn.className = "next-btn";
  nextBtn.innerText = "Next";

  buttonsDiv.appendChild(nextBtn);
  questionBox.append(questionText, optionsDiv, buttonsDiv);
  container.appendChild(questionBox);

  nextBtn.addEventListener("click", () => {
    const selectedOption = container.querySelector('input[name="firstChoice"]:checked');
    if (!selectedOption) {
      showToast("Please enter your answer.");
      return;
    }

    const choiceKey = selectedOption.value;
    const chosen = questionObj.options.find(o => o.key === choiceKey);
    allAnswers[questionObj.question] = `${choiceKey} - ${chosen.text}`;

    // حفظ في localStorage
    localStorage.setItem('allAnswers', JSON.stringify(allAnswers));
    
    renderTextQuestion(branchQuestions[choiceKey], 0, choiceKey);
  });

}

function sendAnswers() {
  let message = "";
  for (const [question, answer] of Object.entries(allAnswers)) {
    message += `${question}\nAnswer: ${answer}\n\n`;
  }

  const templateParams = {
    to_email: "omarrsameeh99@gmail.com",
    message: message
  };

  // نرجع الـ Promise عشان نقدر نستخدم finally
  return emailjs.send("service_2zu2n1p", "template_se1dmou", templateParams)
    .then(() => {
      showToast("Your answers have been sent successfully!", 5000);
      allAnswers = {};
      container.style.display = "none";
      hero.style.display = "flex";
    })
    .catch(() => {
      showToast("Failed to send. Please try again later.", 5000);
    });
}
