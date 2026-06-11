document.addEventListener("DOMContentLoaded", function () {
  const questions = document.querySelectorAll(".faq__question");

  questions.forEach(function (question) {
    question.addEventListener("click", function () {
      const item = question.parentElement;
      item.classList.toggle("faq__item--active");
    });
  });
});