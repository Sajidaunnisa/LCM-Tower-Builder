const buildBtn = document.getElementById("buildBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");
const tower1 = document.getElementById("tower1");
const tower2 = document.getElementById("tower2");
const hintBtn = document.getElementById("hintBtn");

hintBtn?.addEventListener("click", () => {
  alert(
    "LCM (Least Common Multiple) = smallest number that is a multiple of both numbers. Example: multiples of 2 → 2,4,6... ; multiples of 4 → 4,8... ; smallest common is 4."
  );
});

buildBtn.addEventListener("click", () => {
  const a = Math.abs(parseInt(document.getElementById("num1").value));
  const b = Math.abs(parseInt(document.getElementById("num2").value));

  if (!a || !b || a <= 0 || b <= 0) {
    result.textContent = "⚠️ Please enter two valid positive integers.";
    return;
  }

  tower1.innerHTML = "";
  tower2.innerHTML = "";
  result.textContent = "🏗️ Building towers...";
  buildBtn.disabled = true;
  resetBtn.style.display = "none";

  let i1 = 1,
    i2 = 1;
  let m1 = a * i1,
    m2 = b * i2;
  let steps = 0;
  const MAX_STEPS = 300;

  const interval = setInterval(() => {
    if (steps++ > MAX_STEPS) {
      clearInterval(interval);
      result.textContent =
        "❗ Could not find LCM within reasonable steps. Try smaller numbers.";
      resetBtn.style.display = "inline-block";
      buildBtn.disabled = false;
      return;
    }

    if (m1 === m2) {
      addBlock(tower1, "block1", m1);
      addBlock(tower2, "block2", m2);
      clearInterval(interval);
      result.innerHTML = `🎉 Towers meet at <b>${m1}</b> — The LCM of ${a} and ${b} is <b>${m1}</b>!`;
      resetBtn.style.display = "inline-block";
      buildBtn.disabled = false;
      return;
    }

    if (m1 < m2) {
      addBlock(tower1, "block1", m1);
      i1++;
      m1 = a * i1;
    } else {
      addBlock(tower2, "block2", m2);
      i2++;
      m2 = b * i2;
    }
  }, 550);
});

resetBtn.addEventListener("click", () => {
  tower1.innerHTML = "";
  tower2.innerHTML = "";
  result.textContent = "";
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  buildBtn.disabled = false;
  resetBtn.style.display = "none";
});

function addBlock(tower, className, value) {
  const block = document.createElement("div");
  block.className = className;
  block.textContent = value;
  tower.appendChild(block);
  tower.scrollTop = tower.scrollHeight;
}
