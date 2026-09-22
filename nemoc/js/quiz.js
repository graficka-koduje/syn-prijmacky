/* Sdílený engine pro samovyhodnocující cvičení.
   Očekává globální proměnnou DAYS = [ {title, items:[...]}, ... ]
   a SUBJECT_KEY = "matematika" | "cestina" | "anglictina" | "spanelstina" | "literatura"

   Typ položky (item):
   { type:"text", q:"...", answers:["odpověď1","odpověď2"], hint:"...", explain:"..." }
   { type:"choice", q:"...", options:["a","b","c","d"], correct:1, explain:"..." }
   { type:"multi", q:"...", options:[...], correct:[0,2], explain:"..." } // víc správných
*/

(function () {
  const params = new URLSearchParams(location.search);
  const dayIndex = Math.max(0, (parseInt(params.get("den"), 10) || 1) - 1);
  const day = DAYS[dayIndex] || DAYS[0];
  const storeKey = `svoboda_${SUBJECT_KEY}_den${dayIndex + 1}`;

  const root = document.getElementById("app");
  const titleEl = document.getElementById("day-title");
  if (titleEl) titleEl.textContent = `${day.title} (den ${dayIndex + 1} z ${DAYS.length})`;

  function normalize(str) {
    return (str || "")
      .toString()
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, ""); // odstraní diakritiku pro tolerantní porovnání, ale zobrazujeme s diakritikou
  }
  function normalizeKeepDiacritics(str) {
    return (str || "").toString().trim().toLowerCase().replace(/\s+/g, " ");
  }

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storeKey) || "{}");
  } catch (e) {
    saved = {};
  }

  function save() {
    try {
      localStorage.setItem(storeKey, JSON.stringify(saved));
    } catch (e) {}
  }

  function renderNav() {
    const nav = document.createElement("div");
    nav.className = "daynav";
    DAYS.forEach((d, i) => {
      const a = document.createElement("a");
      a.href = `?den=${i + 1}`;
      a.textContent = `Den ${i + 1}`;
      if (i === dayIndex) a.className = "active";
      nav.appendChild(a);
    });
    return nav;
  }

  function buildItem(item, idx) {
    const wrap = document.createElement("div");
    wrap.className = "item";
    wrap.id = `item-${idx}`;

    const qEl = document.createElement("div");
    qEl.className = "q";
    qEl.innerHTML = `<span class="qnum">${idx + 1}.</span> ${item.q}`;
    wrap.appendChild(qEl);

    const feedback = document.createElement("div");
    feedback.className = "feedback";

    const priorAnswered = saved[idx] && saved[idx].correct !== undefined;

    if (item.type === "text") {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "text-input";
      input.placeholder = "napiš odpověď…";
      if (saved[idx] && saved[idx].value) input.value = saved[idx].value;

      const btn = document.createElement("button");
      btn.textContent = "Zkontrolovat";
      btn.className = "check-btn";

      const check = () => {
        const val = input.value;
        const okDia = item.answers.some((a) => normalizeKeepDiacritics(a) === normalizeKeepDiacritics(val));
        const okNoDia = item.answers.some((a) => normalize(a) === normalize(val));
        const ok = okDia || okNoDia;
        saved[idx] = { value: val, correct: ok };
        save();
        renderFeedback(ok);
        updateScore();
      };
      btn.addEventListener("click", check);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") check();
      });

      wrap.appendChild(input);
      wrap.appendChild(btn);
    } else if (item.type === "choice") {
      const list = document.createElement("div");
      list.className = "options";
      item.options.forEach((opt, oi) => {
        const b = document.createElement("button");
        b.textContent = opt;
        b.className = "opt-btn";
        if (saved[idx] && saved[idx].chosen === oi) {
          b.classList.add(saved[idx].correct ? "chosen-ok" : "chosen-bad");
        }
        b.addEventListener("click", () => {
          const ok = oi === item.correct;
          saved[idx] = { chosen: oi, correct: ok };
          save();
          Array.from(list.children).forEach((c) => c.classList.remove("chosen-ok", "chosen-bad"));
          b.classList.add(ok ? "chosen-ok" : "chosen-bad");
          renderFeedback(ok);
          updateScore();
        });
        list.appendChild(b);
      });
      wrap.appendChild(list);
    } else if (item.type === "multi") {
      const list = document.createElement("div");
      list.className = "options";
      const chosenSet = new Set((saved[idx] && saved[idx].chosen) || []);
      item.options.forEach((opt, oi) => {
        const b = document.createElement("button");
        b.textContent = opt;
        b.className = "opt-btn multi";
        if (chosenSet.has(oi)) b.classList.add("selected");
        b.addEventListener("click", () => {
          if (chosenSet.has(oi)) chosenSet.delete(oi);
          else chosenSet.add(oi);
          b.classList.toggle("selected");
        });
        list.appendChild(b);
      });
      const btn = document.createElement("button");
      btn.textContent = "Zkontrolovat";
      btn.className = "check-btn";
      btn.addEventListener("click", () => {
        const chosenArr = Array.from(chosenSet).sort();
        const correctArr = [...item.correct].sort();
        const ok = JSON.stringify(chosenArr) === JSON.stringify(correctArr);
        saved[idx] = { chosen: chosenArr, correct: ok };
        save();
        renderFeedback(ok);
        updateScore();
      });
      wrap.appendChild(list);
      wrap.appendChild(btn);
    }

    if (item.hint) {
      const hintBtn = document.createElement("button");
      hintBtn.textContent = "Nápověda";
      hintBtn.className = "hint-btn";
      const hintText = document.createElement("div");
      hintText.className = "hint-text";
      hintText.style.display = "none";
      hintText.textContent = item.hint;
      hintBtn.addEventListener("click", () => {
        hintText.style.display = hintText.style.display === "none" ? "block" : "none";
      });
      wrap.appendChild(hintBtn);
      wrap.appendChild(hintText);
    }

    wrap.appendChild(feedback);

    function renderFeedback(ok) {
      feedback.innerHTML = "";
      const line = document.createElement("div");
      line.className = ok ? "fb-ok" : "fb-bad";
      line.textContent = ok ? "✔ Správně!" : "✘ Není to úplně ono.";
      feedback.appendChild(line);
      if (!ok && item.type === "text") {
        const correctLine = document.createElement("div");
        correctLine.className = "fb-correct";
        correctLine.textContent = `Správná odpověď: ${item.answers[0]}`;
        feedback.appendChild(correctLine);
      }
      if (!ok && item.type === "choice") {
        const correctLine = document.createElement("div");
        correctLine.className = "fb-correct";
        correctLine.textContent = `Správná odpověď: ${item.options[item.correct]}`;
        feedback.appendChild(correctLine);
      }
      if (!ok && item.type === "multi") {
        const correctLine = document.createElement("div");
        correctLine.className = "fb-correct";
        correctLine.textContent = `Správně: ${item.correct.map((i) => item.options[i]).join(", ")}`;
        feedback.appendChild(correctLine);
      }
      if (item.explain) {
        const ex = document.createElement("div");
        ex.className = "fb-explain";
        ex.textContent = item.explain;
        feedback.appendChild(ex);
      }
    }

    if (priorAnswered) renderFeedback(saved[idx].correct);

    return wrap;
  }

  function updateScore() {
    const total = day.items.length;
    let answered = 0,
      correct = 0;
    day.items.forEach((_, i) => {
      if (saved[i] && saved[i].correct !== undefined) {
        answered++;
        if (saved[i].correct) correct++;
      }
    });
    const scoreEl = document.getElementById("score");
    if (scoreEl) {
      scoreEl.textContent = `Vyplněno ${answered}/${total} · Správně ${correct}/${answered || 0}`;
    }
  }

  function render() {
    root.innerHTML = "";
    root.appendChild(renderNav());

    const scoreBar = document.createElement("div");
    scoreBar.id = "score";
    scoreBar.className = "scorebar";
    root.appendChild(scoreBar);

    day.items.forEach((item, idx) => {
      root.appendChild(buildItem(item, idx));
    });

    const resetBtn = document.createElement("button");
    resetBtn.textContent = "Vymazat odpovědi tohoto dne";
    resetBtn.className = "reset-btn";
    resetBtn.addEventListener("click", () => {
      if (confirm("Opravdu vymazat odpovědi pro tento den?")) {
        localStorage.removeItem(storeKey);
        location.reload();
      }
    });
    root.appendChild(resetBtn);

    updateScore();
  }

  render();
})();
