// коректна операція модулю навіть для від’ємних чисел
function mod(n, m) {
  return ((n % m) + m) % m;
}

function getInputs(requireB = false) {
  const a = parseInt(document.getElementById("a").value);
  const b = parseInt(document.getElementById("b").value);
  const m = parseInt(document.getElementById("modulus").value);
  if (isNaN(a) || isNaN(m)) {
    alert("Будь ласка, введіть a та m!");
    throw new Error("Invalid input");
  }
  if (requireB && isNaN(b)) {
    alert("Будь ласка, введіть b!");
    throw new Error("Invalid input");
  }
  return { a, b, m };
}

function showResult(value) {
  document.getElementById("result").value = value;
}

function add() {
  const { a, b, m } = getInputs(true);
  showResult(mod(a + b, m));
}

function subtract() {
  const { a, b, m } = getInputs(true);
  showResult(mod(a - b, m));
}

function inverseAdd() {
  const { a, m } = getInputs();
  showResult(mod(-a, m));
}

function multiply() {
  const { a, b, m } = getInputs(true);
  showResult(mod(a * b, m));
}

// Пошук мультиплікативного оберненого через розширений алгоритм Евкліда
function modInverse(a, m) {
  let m0 = m,
    x0 = 0,
    x1 = 1;
  if (m === 1) return 0;

  let tempA = a;
  while (tempA > 1) {
    let q = Math.floor(tempA / m);
    let t = m;

    m = tempA % m;
    tempA = t;
    t = x0;

    x0 = x1 - q * x0;
    x1 = t;
  }

  if (x1 < 0) x1 += m0;
  if (mod(a * x1, m0) !== 1) return null; // якщо не існує
  return x1;
}

function divide() {
  const { a, b, m } = getInputs(true);
  const inv = modInverse(b, m);
  if (inv === null) {
    showResult("Обернений до b не існує");
  } else {
    showResult(mod(a * inv, m));
  }
}

function inverseMultiply() {
  const { a, m } = getInputs();
  const inv = modInverse(a, m);
  if (inv === null) {
    showResult("Обернений елемент не існує");
  } else {
    showResult(inv);
  }
}

// піднесення в степінь через цикл (без Math.pow)
function power() {
  const { a, b, m } = getInputs(true);

  let result = 1;
  for (let i = 0; i < b; i++) {
    result = mod(result * a, m);
  }
  showResult(result);
}

function clearFields() {
  document.getElementById("a").value = "";
  document.getElementById("b").value = "";
  document.getElementById("modulus").value = "";
  document.getElementById("result").value = "";
}
