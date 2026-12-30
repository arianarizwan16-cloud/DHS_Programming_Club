// Track picker (tracks.html): clicking a button shows its panel and hides the others.
// Without JavaScript, every panel is simply shown.
const buttonRow = document.querySelector(".track-buttons");

// The other pages have no track picker, so skip this there.
if (buttonRow) {
  const buttons = buttonRow.querySelectorAll("button");
  const panels = document.querySelectorAll(".panel");

  const showTrack = (id) => {
    panels.forEach((panel) => {
      panel.hidden = panel.id !== id;
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", button.getAttribute("aria-controls") === id);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => showTrack(button.getAttribute("aria-controls")));
  });

  buttonRow.hidden = false;
  showTrack("python");
}

// Caesar cipher slider (cybersecurity.html)
const shiftSlider = document.querySelector("#shift");

if (shiftSlider) {
  const secret = "MRLQ XV";

  const decode = (text, shift) =>
    text.replace(/[A-Z]/g, (letter) =>
      String.fromCharCode(((letter.charCodeAt(0) - 65 - shift + 26) % 26) + 65)
    );

  const update = () => {
    document.querySelector("#shift-amount").textContent = shiftSlider.value;
    document.querySelector("#decoded").textContent = decode(secret, Number(shiftSlider.value));
  };

  shiftSlider.addEventListener("input", update);
  update();
}

// Blinking light demo (raspberry-pi.html)
const waitSlider = document.querySelector("#wait");

if (waitSlider) {
  const led = document.querySelector("#led");
  const runButton = document.querySelector("#run");
  let timer = null;

  const blink = () => {
    led.classList.toggle("on");
    timer = setTimeout(blink, Number(waitSlider.value) * 1000);
  };

  waitSlider.addEventListener("input", () => {
    const seconds = Number(waitSlider.value).toFixed(1);
    document.querySelector("#wait-amount").textContent = seconds;
    document.querySelector("#wait-code").textContent = seconds;
  });

  runButton.addEventListener("click", () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      led.classList.remove("on");
      runButton.textContent = "Run";
    } else {
      blink();
      runButton.textContent = "Stop";
    }
  });
}
