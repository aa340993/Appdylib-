
let pin = "";
const testPin = "1234";

const dots = document.querySelectorAll(".dot");
const message = document.getElementById("message");

function update() {
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i < pin.length);
  });
}

function press(num) {
  if (pin.length >= 4) return;

  pin += num;
  message.textContent = "";
  update();

  if (pin.length === 4) {
    if (pin === testPin) {
      message.textContent = "測試驗證成功";
    } else {
      message.textContent = "密碼錯誤";
      pin = "";
      update();
    }
  }
}

document.querySelectorAll("[data-num]").forEach(btn => {
  btn.addEventListener("click", () => {
    press(btn.dataset.num);
  });
});

document.getElementById("delete").addEventListener("click", () => {
  pin = pin.slice(0, -1);
  message.textContent = "";
  update();
});
