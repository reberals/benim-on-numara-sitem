(function () {
  document.querySelectorAll(".mini-quiz").forEach(function (box) {
    var answer = parseInt(box.dataset.answer, 10);
    var fb = box.querySelector(".mini-quiz-fb");
    box.querySelectorAll(".mini-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.dataset.i, 10);
        box.querySelectorAll(".mini-opt").forEach(function (b) {
          b.classList.remove("is-right", "is-wrong");
          b.disabled = false;
        });
        if (i === answer) {
          btn.classList.add("is-right");
          fb.textContent = "Correct!";
          fb.style.color = "#2f7d4f";
        } else {
          btn.classList.add("is-wrong");
          box.querySelector('.mini-opt[data-i="' + answer + '"]').classList.add("is-right");
          fb.textContent = "Not quite — the right answer is highlighted.";
          fb.style.color = "#b1443a";
        }
      });
    });
  });
})();
