
const APP_TITLE = "令和８年7月24日実施　沖縄総合事務局 個人タクシー法令試験問題";
const TOTAL_QUESTIONS = 40;
const PASS_RATE = 90;
const STORAGE_KEY = "okinawa_hourei_quiz_20260724_answers_v1";

const trueFalseQuestions = [
  {
    "number": 1,
    "text": "個人タクシー事業者は、夜間、繁華街において、付近に他のタクシーがいる場合に限って、近距離の運送の申し込みを断ることができます。",
    "answer": "×"
  },
  {
    "number": 2,
    "text": "一般旅客自動車運送事業者は道路運送法の規定により運賃又は料金の割り戻しは禁止されています。",
    "answer": "〇"
  },
  {
    "number": 3,
    "text": "「回送板」の使用方法については、運送約款に定めこれを明示しなければなりません。",
    "answer": "×"
  },
  {
    "number": 4,
    "text": "事業者が認可を受けている運賃及び料金を変更しようとする場合の認可申請書には変更の理由を記載しなければなりません。",
    "answer": "〇"
  },
  {
    "number": 5,
    "text": "個人タクシー事業者が許可に付された条件に違反したときは、6月以内において期間を定めて自動車その他の輸送施設の当該事業のための使用の停止を命ぜられることがあります。",
    "answer": "〇"
  },
  {
    "number": 6,
    "text": "個人タクシー事業の譲渡及び譲受の認可に伴って事業計画の変更をしようとするときは、別途事業計画の変更の認可手続きが必要です。",
    "answer": "×"
  },
  {
    "number": 7,
    "text": "一般乗用旅客自動車運送事業の標準運送約款には、運賃及び料金は、いかなる場合でも、運賃料金メーター器の表示額によることが規定されています。",
    "answer": "×"
  },
  {
    "number": 8,
    "text": "個人タクシー事業は、道路運送法の「一般乗用旅客自動車運送事業」に該当します。",
    "answer": "〇"
  },
  {
    "number": 9,
    "text": "タクシー事業者が旅客を運送中に事故に遭遇し旅客が負傷した場合、事故の過失の度合いによって旅客を保護する責任は免れます。",
    "answer": "×"
  },
  {
    "number": 10,
    "text": "個人タクシー事業の許可に付された期限が「更新申請」の手続きをしないで満了した場合は、許可の効力が失われタクシー事業を引き続き行うことができません。",
    "answer": "〇"
  },
  {
    "number": 11,
    "text": "時間制運賃は、営業所（無線基地局を含みます。）において時間制運賃によるあらかじめの特約がある場合に適用するので、観光地の周遊の運送には適用できません。",
    "answer": "×"
  },
  {
    "number": 12,
    "text": "営業区域外から乗車した旅客の着地が営業区域外である場合、事業者の営業区域を通過していれば道路運送法違反ではありません。",
    "answer": "×"
  },
  {
    "number": 13,
    "text": "個人タクシー事業者が許可に付された条件に違反したときは、許可を取り消されることがあります。",
    "answer": "〇"
  },
  {
    "number": 14,
    "text": "個人タクシー事業者が、許可等に付された条件で許可を取り消すべき事由又は許可期限の更新を行わないこととする事由に該当している場合、個人タクシー事業の許可期限の更新は認められません。",
    "answer": "〇"
  },
  {
    "number": 15,
    "text": "自動車の所有者の変更の場合、新所有者は、その事由があった日から30日以内に変更登録の申請をしなければなりません。",
    "answer": "×"
  },
  {
    "number": 16,
    "text": "個人タクシー車両には、運賃及び料金に関する事項を公衆及び事業用自動車を利用する旅客に見やすいように表示しなければなりません。",
    "answer": "〇"
  },
  {
    "number": 17,
    "text": "道路運送法に規定されている一般乗用旅客自動車運送事業の事業計画には、事業用自動車の長さ、幅、高さについても記載することになっています。",
    "answer": "×"
  },
  {
    "number": 18,
    "text": "営業区域内において運送の申し込みがあった際、旅客から指示された目的地までの経路がわからない場合には、旅客にその旨を説明し、当該運送の引受けを拒絶してもよいことが道路運送法に規定されています。",
    "answer": "×"
  },
  {
    "number": 19,
    "text": "旅客自動車運送事業者は、事業用自動車内に自動車登録番号等を表示する必要はありません。",
    "answer": "×"
  },
  {
    "number": 20,
    "text": "一般乗用旅客自動車運送事業の標準運送約款には、運賃及び料金の収受に関し、旅客が乗車する際にその支払いを求める場合もあることが規定されています。",
    "answer": "×"
  },
  {
    "number": 21,
    "text": "タクシーの前面ガラスに、運転者が交通状況を確認するために必要な視野を確保できれば、前面ガラスに貼り付けるものに制限はありません。",
    "answer": "×"
  },
  {
    "number": 22,
    "text": "道路運送車両の保安基準の細目を定める告示では、タクシーに備える停止表示器材は、夜間200メートルの距離から走行用前照灯で照射した場合にその反射光を照射位置から確認できるものであることとされています。",
    "answer": "〇"
  },
  {
    "number": 23,
    "text": "道路運送法に規定されている一般乗用旅客自動車運送事業の事業計画には、自動車車庫の位置及び収容能力について記載することにはなっていません。",
    "answer": "×"
  },
  {
    "number": 24,
    "text": "付添人を伴わない重病者は、運送の引受けを拒絶することができます。",
    "answer": "〇"
  },
  {
    "number": 25,
    "text": "個人タクシー事業の許可を新たに受けようとする者は、営業所所在地を管轄する地方運輸局長に対して、道路運送法に規定する一般乗用旅客自動車運送事業の許可申請を行う必要はありません。",
    "answer": "×"
  },
  {
    "number": 26,
    "text": "道路運送法の規定では、許可又は認可に付された条件又は期限は変更することができるとされています。",
    "answer": "〇"
  },
  {
    "number": 27,
    "text": "自動車事故報告規則の規定に基づく報告書には、示談書を添付することは義務づけられていません。",
    "answer": "〇"
  },
  {
    "number": 28,
    "text": "乗車する時には気が付かない場合であっても、運送の途中に旅客が危険物（旅客自動車運送事業運輸規則で規定されているもの）を携帯していることが判明したときは、その時点で当該旅客に対し運送の継続を拒絶することができます。",
    "answer": "〇"
  },
  {
    "number": 29,
    "text": "個人タクシー事業者は、事業用自動車の自動車検査証の写しを営業所に掲示する義務があります。",
    "answer": "×"
  },
  {
    "number": 30,
    "text": "個人タクシー事業者が、許可等を受けた日又は前回の期限更新の決定がなされた日から当該申請書提出時の期限更新の決定がなされる日までの間に、旅客自動車運送事業等報告規則に基づく事業報告書、輸送実績報告書を提出していなくても、個人タクシー事業の更新後の許可期限には影響しません。",
    "answer": "×"
  },
  {
    "number": 31,
    "text": "タクシー事業者は、身体障害者補助犬を連れた旅客に対して、運送の引受けを拒絶することができます。",
    "answer": "×"
  },
  {
    "number": 32,
    "text": "個人タクシー事業者は、業務中に疾病によりタクシーの運転を継続することができなくなる自動車事故を引き起こした場合、死傷者が生じていなければ自動車事故報告書を提出する必要はありません。",
    "answer": "×"
  },
  {
    "number": 33,
    "text": "旅客自動車運送事業等報告規則の規定において、事業報告書及び輸送実績報告書には、それぞれ提出期限が定められています。",
    "answer": "〇"
  },
  {
    "number": 34,
    "text": "タクシー事業者は、他人に事業を貸し渡して経営させることは出来ませんが、その名義を他人に当該事業のため利用させることはできます。",
    "answer": "×"
  },
  {
    "number": 35,
    "text": "一般旅客自動車運送事業者が事業計画を変更するときは、道路運送法に規定する手続きが必要です。",
    "answer": "〇"
  }
];
const wordBank = [
  {
    "code": "ア",
    "word": "基準"
  },
  {
    "code": "イ",
    "word": "装置"
  },
  {
    "code": "ウ",
    "word": "計画"
  },
  {
    "code": "エ",
    "word": "管理"
  },
  {
    "code": "オ",
    "word": "機能"
  },
  {
    "code": "カ",
    "word": "天候"
  },
  {
    "code": "キ",
    "word": "記録簿"
  },
  {
    "code": "ク",
    "word": "運転時間"
  },
  {
    "code": "ケ",
    "word": "整備"
  },
  {
    "code": "コ",
    "word": "日報"
  },
  {
    "code": "サ",
    "word": "定期"
  },
  {
    "code": "シ",
    "word": "経路"
  },
  {
    "code": "ス",
    "word": "日常"
  },
  {
    "code": "セ",
    "word": "分解"
  },
  {
    "code": "ソ",
    "word": "見積書"
  }
];
const fillQuestions = [
  {
    "number": 36,
    "answer": "イ"
  },
  {
    "number": 37,
    "answer": "サ"
  },
  {
    "number": 38,
    "answer": "ア"
  },
  {
    "number": 39,
    "answer": "ケ"
  },
  {
    "number": 40,
    "answer": "キ"
  }
];
const articleHtml = "\n  <p class=\"law-name\">【旅客自動車運送事業運輸規則】</p>\n  <p class=\"law-name\">（点検整備等）</p>\n  <p>第四十五条　旅客自動車運送事業者は、事業用自動車につき、点検整備、整備管理者の選任及び検査に関する道路運送車両法の規定に従うほか、次に掲げる事項を遵守しなければならない。</p>\n  <p>一　事業用自動車の構造及び <span id=\"blank-36\"></span> 並びに運行する道路の状況、走行距離等の使用の条件を考慮して、<span id=\"blank-37\"></span> に行う点検の <span id=\"blank-38\"></span> を作成し、これに基づいて点検し、必要な <span id=\"blank-39\"></span> をすること。</p>\n  <p>二　前号の点検及び <span id=\"blank-39b\"></span> をしたときは、道路運送車両法第四十九条の規定に準じて、点検及び <span id=\"blank-39c\"></span> に関する <span id=\"blank-40\"></span> に記載し、これを保存すること。</p>\n";

let answers = {};
let graded = false;

const app = document.getElementById("app");
const resultArea = document.getElementById("resultArea");

function loadAnswers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    answers = raw ? JSON.parse(raw) : {};
  } catch (error) {
    answers = {};
  }
}
function saveAnswers() { localStorage.setItem(STORAGE_KEY, JSON.stringify(answers)); }
function getWord(code) { const item = wordBank.find((entry) => entry.code === code); return item ? `${item.code}　${item.word}` : code; }
function setAnswer(number, value) { answers[number] = value; saveAnswers(); graded = false; render(); }

function render() {
  app.innerHTML = "";
  resultArea.innerHTML = "";
  const title = document.getElementById("pageTitle"); if (title) title.textContent = APP_TITLE;
  const q1Section = document.createElement("section");
  q1Section.className = "section-card";
  q1Section.innerHTML = `<h2>Ⅰ　〇×問題</h2><p class="section-lead">次の1から35までの文章で正しいものには〇印を、誤っているものには×印を選んでください。</p>`;
  trueFalseQuestions.forEach((question) => {
    const selected = answers[question.number] || "";
    const questionEl = document.createElement("article");
    questionEl.className = "question-card";
    questionEl.innerHTML = `<div class="question-head"><span class="number">${question.number}</span></div><p class="question-text">${escapeHtml(question.text)}</p><div class="choice-row" role="group" aria-label="第${question.number}問の回答">${renderTFButton(question, "〇", selected)}${renderTFButton(question, "×", selected)}</div><div class="answer-note" id="note-${question.number}"></div>`;
    q1Section.appendChild(questionEl);
  });
  const q2Section = document.createElement("section");
  q2Section.className = "section-card";
  q2Section.innerHTML = `<h2>Ⅱ　語群選択問題</h2><p class="section-lead">次の条文等の36から40までの（　）内に入る正しい字句を下欄から選び、その記号を選んでください。</p><div class="article-box">${articleHtml}</div><div class="word-bank">${wordBank.map((item) => `<div><strong>${item.code}</strong>　${item.word}</div>`).join("")}</div><div class="answer-note" id="fillNotes"></div>`;
  app.appendChild(q1Section); app.appendChild(q2Section);
  fillQuestions.forEach((question) => {
    const target = document.getElementById(`blank-${question.number}`);
    if (target) target.appendChild(createSelect(question));
  });
  const q39 = fillQuestions.find(q => q.number === 39);
  ['blank-39b','blank-39c'].forEach(id => { const t = document.getElementById(id); if (t && q39) t.appendChild(createSelect(q39)); });
  const controlSection = document.createElement("section");
  controlSection.className = "bottom-actions";
  controlSection.innerHTML = `<button type="button" class="primary-button" id="gradeButton">採点する</button><button type="button" class="secondary-button" id="resetButton">やり直す</button>`;
  app.appendChild(controlSection);
  bindEvents(); if (graded) showResults();
}
function renderTFButton(question, value, selected) { const isSelected = selected === value; let className = "choice-button"; if (isSelected) className += " selected"; if (graded) { if (value === question.answer) className += " correct-choice"; if (isSelected && selected !== question.answer) className += " wrong-choice"; } return `<button type="button" class="${className}" data-number="${question.number}" data-value="${value}" aria-pressed="${isSelected}">${value}</button>`; }
function createSelect(question) { const select = document.createElement("select"); select.className = "blank-select"; select.dataset.number = String(question.number); select.ariaLabel = `第${question.number}問`; const placeholder = document.createElement("option"); placeholder.value = ""; placeholder.textContent = "選択してください"; select.appendChild(placeholder); wordBank.forEach((item) => { const option = document.createElement("option"); option.value = item.code; option.textContent = `${item.code}　${item.word}`; select.appendChild(option); }); select.value = answers[question.number] || ""; if (graded) { if (answers[question.number] === question.answer) select.classList.add("select-correct"); else if (answers[question.number]) select.classList.add("select-wrong"); } return select; }
function bindEvents() { document.querySelectorAll(".choice-button").forEach((button) => { button.addEventListener("click", () => setAnswer(button.dataset.number, button.dataset.value)); }); document.querySelectorAll(".blank-select").forEach((select) => { select.addEventListener("change", () => setAnswer(select.dataset.number, select.value)); }); const gradeButton = document.getElementById("gradeButton"); if (gradeButton) gradeButton.addEventListener("click", () => { graded = true; render(); window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); }); const resetButton = document.getElementById("resetButton"); if (resetButton) resetButton.addEventListener("click", resetQuiz); }
function showResults() { let correctCount = 0; const allQuestions = [...trueFalseQuestions, ...fillQuestions]; allQuestions.forEach((question) => { if (answers[question.number] === question.answer) correctCount += 1; }); const rate = Math.round((correctCount / TOTAL_QUESTIONS) * 1000) / 10; let message = "さらなる努力を！"; let resultClass = "result-fail"; if (correctCount === TOTAL_QUESTIONS) { message = "完璧です！　満点おめでとうございます！"; resultClass = "result-perfect"; } else if (rate >= PASS_RATE) { message = "合格圏内です！　満点めざしてがんばりましょう！"; resultClass = "result-pass"; } resultArea.innerHTML = `<section class="result-card ${resultClass}"><h2>採点結果</h2><p class="score">${correctCount} / ${TOTAL_QUESTIONS}問正解　正答率 ${rate}%</p><p class="result-message">${message}</p></section>`; trueFalseQuestions.forEach((question) => { const note = document.getElementById(`note-${question.number}`); if (!note) return; const userAnswer = answers[question.number] || "未回答"; const ok = userAnswer === question.answer; note.innerHTML = `<span class="${ok ? "note-ok" : "note-ng"}">${ok ? "正解" : "不正解"}</span>　あなたの回答：${userAnswer}　正答：${question.answer}`; }); const fillNotes = document.getElementById("fillNotes"); if (fillNotes) { fillNotes.innerHTML = fillQuestions.map((question) => { const userAnswer = answers[question.number] || "未回答"; const ok = userAnswer === question.answer; return `<div><span class="${ok ? "note-ok" : "note-ng"}">${question.number}　${ok ? "正解" : "不正解"}</span>　あなたの回答：${userAnswer === "未回答" ? userAnswer : getWord(userAnswer)}　正答：${getWord(question.answer)}</div>`; }).join(""); } }
function resetQuiz() { answers = {}; graded = false; try { localStorage.removeItem(STORAGE_KEY); } catch (error) {} resultArea.innerHTML = ""; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function escapeHtml(str) { return str.replace(/[&<>"]/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[char])); }
loadAnswers(); render(); if ("serviceWorker" in navigator) { window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {})); }
