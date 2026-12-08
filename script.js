
// ==================================================
// OPTOLAB — MAIN SCRIPT
// ==================================================


// --------------------------------------------------
// SCENES
// --------------------------------------------------

const introScene = document.getElementById("introScene");
const storyScene = document.getElementById("storyScene");
const experimentScene = document.getElementById("experimentScene");
const hypothesisScene = document.getElementById("hypothesisScene");
const testQuestionScene = document.getElementById("testQuestionScene");
const cellZoomScene = document.getElementById("cellZoomScene");
const connectionScene = document.getElementById("connectionScene");

const nagelInjectionScene = document.getElementById("nagelInjectionScene");
const nagelQuestionScene = document.getElementById("nagelQuestionScene");
const nagelElectrophysScene = document.getElementById("nagelElectrophysScene");

const karlMissionScene = document.getElementById("karlMissionScene");
const karlNeuronScene = document.getElementById("karlNeuronScene");
const missionLabel = document.getElementById("missionLabel");


// --------------------------------------------------
// MAIN BUTTONS
// --------------------------------------------------

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const redButton = document.getElementById("redButton");
const blueButton = document.getElementById("blueButton");

const resultPaper = document.getElementById("resultPaper");
const resultText = document.getElementById("resultText");
const hypothesisNextButton = document.getElementById("hypothesisNextButton");

const hypothesisFeedback = document.getElementById("hypothesisFeedback");
const hypothesisFeedbackText = document.getElementById("hypothesisFeedbackText");
const zoomNextButton = document.getElementById("zoomNextButton");

const lightBeam = document.getElementById("lightBeam");
const algaeField = document.getElementById("algaeField");

const testFeedback = document.getElementById("testFeedback");
const testFeedbackText = document.getElementById("testFeedbackText");
const cellZoomNextButton = document.getElementById("cellZoomNextButton");

const cellZoomContinueButton = document.getElementById("cellZoomContinueButton");

const publicationNextButton = document.getElementById("publicationNextButton");


// --------------------------------------------------
// CONNECTION SCENE ELEMENTS
// --------------------------------------------------

const connectionThoughtPaper = document.getElementById("connectionThoughtPaper");
const connectionThoughtKicker = document.getElementById("connectionThoughtKicker");
const connectionThoughtText = document.getElementById("connectionThoughtText");

const connectionDialoguePaper = document.getElementById("connectionDialoguePaper");
const connectionDialogueKicker = document.getElementById("connectionDialogueKicker");
const connectionDialogueText = document.getElementById("connectionDialogueText");

const connectionPhone = document.getElementById("connectionPhone");
const connectionNextButton = document.getElementById("connectionNextButton");


// --------------------------------------------------
// GLOBAL STATES
// --------------------------------------------------

let blueWasChosen = false;
let redTimer = null;
let testQuestionSolved = false;

let connectionTimers = [];
let connectionStarted = false;
let connectionAcceptanceShown = false;


// --------------------------------------------------
// SCENE NAVIGATION
// --------------------------------------------------

function showScene(scene) {

  [
    introScene,
    storyScene,
    experimentScene,
    hypothesisScene,
    testQuestionScene,
    cellZoomScene,
    connectionScene,
    nagelInjectionScene,
    nagelQuestionScene,
    nagelElectrophysScene,
    karlMissionScene,
    karlNeuronScene

  ].filter(Boolean).forEach(s => {
    s.classList.remove("active");
  });

  if (scene) {
    scene.classList.add("active");
  }
}


// --------------------------------------------------
// CREATE ALGAE
// --------------------------------------------------

function makeAlgae() {

  const pos = [
    [12,18],[28,13],[44,20],[61,14],
    [77,21],[88,37],[18,39],[34,34],
    [51,42],[69,35],[82,55],[9,61],
    [25,58],[43,65],[59,58],[74,73],
    [88,78],[34,82],[51,84],[14,83],
    [66,25],[22,24],[47,10],[79,46]
  ];

  pos.forEach((v, i) => {

    const a = document.createElement("span");

    a.className = "alga";

    a.style.left = v[0] + "%";
    a.style.top = v[1] + "%";

    a.style.setProperty(
      "--move-x",
      Math.max(55, 88 - v[0]) + "px"
    );

    a.style.setProperty(
      "--move-y",
      ((i % 5) - 2) * 8 + "px"
    );

    a.style.transitionDelay = (i % 7) * 70 + "ms";

    algaeField.appendChild(a);

  });
}

if (algaeField) {
  makeAlgae();
}


// --------------------------------------------------
// INTRO AND STORY
// --------------------------------------------------

startButton.addEventListener("click", () => {
  showScene(storyScene);
});

nextButton.addEventListener("click", () => {
  showScene(experimentScene);
});


// --------------------------------------------------
// LIGHT EXPERIMENT
// --------------------------------------------------

function showResult(message, withNext = false) {

  resultText.textContent = message;

  resultPaper.classList.remove("hidden", "success");

  resultPaper.classList.toggle("success", withNext);

  hypothesisNextButton.classList.toggle("hidden", !withNext);
}


// RED LIGHT

redButton.addEventListener("click", () => {

  if (blueWasChosen) return;

  clearTimeout(redTimer);

  experimentScene.classList.remove("blue-illumination");
  experimentScene.classList.add("red-illumination");

  lightBeam.className = "light-beam red";

  showResult("Nothing!");

  redButton.disabled = true;

  redTimer = setTimeout(() => {

    resultPaper.classList.add("hidden");

    experimentScene.classList.remove("red-illumination");

    lightBeam.className = "light-beam";

    redButton.disabled = false;

  }, 2800);

});


// BLUE LIGHT

blueButton.addEventListener("click", () => {

  if (blueWasChosen) return;

  blueWasChosen = true;

  clearTimeout(redTimer);

  experimentScene.classList.remove("red-illumination");
  experimentScene.classList.add("blue-illumination");

  lightBeam.className = "light-beam blue";

  blueButton.disabled = true;
  redButton.disabled = true;

  document.querySelectorAll(".alga").forEach(a => {
    a.classList.add("moving");
  });

  setTimeout(() => {

    showResult(
      "Fascinating! The algae are moving toward the blue light. But what could be causing this movement? Let's think like scientists. What is your hypothesis?",
      true
    );

  }, 1800);

});


// NEXT: FIRST HYPOTHESIS QUESTION

hypothesisNextButton.addEventListener("click", () => {

  resultPaper.classList.add("hidden");

  showScene(hypothesisScene);

});


// --------------------------------------------------
// QUESTION 1: WHAT MAKES THE ALGAE MOVE?
// --------------------------------------------------

const options = [
  ...document.querySelectorAll("#hypothesisScene .hypothesis-option")
];


function feedback(message, correct) {

  hypothesisFeedbackText.textContent = message;

  hypothesisFeedback.classList.remove(
    "hidden",
    "wrong",
    "correct"
  );

  hypothesisFeedback.classList.add(
    correct ? "correct" : "wrong"
  );

  zoomNextButton.classList.toggle("hidden", !correct);
}


options.forEach(btn => {

  btn.addEventListener("click", () => {

    const answer = btn.dataset.answer;

    if (answer === "A") {

      feedback(
        "Chlorophyll absorbs light for photosynthesis, but it does not tell the cell which direction the light is coming from. Try another hypothesis!",
        false
      );

    } else if (answer === "C") {

      feedback(
        "Would water currents explain why the algae move specifically toward the light source? Try another hypothesis!",
        false
      );

    } else if (answer === "B") {

      feedback(
        "Excellent hypothesis! A specialized light-sensitive protein could detect the light. But where might it be located? Let's take a closer look...",
        true
      );

      options.forEach(o => {

        o.disabled = true;

        if (o.dataset.answer === "B") {
          o.classList.add("selected-correct");
        }

      });

    }

  });

});


// NEXT: QUESTION 2

zoomNextButton.addEventListener("click", () => {

  hypothesisFeedback.classList.add("hidden");

  showScene(testQuestionScene);

});


// --------------------------------------------------
// QUESTION 2: HOW CAN WE TEST THE PROTEIN?
// --------------------------------------------------

const testOptions = [
  ...document.querySelectorAll("#testOptions .hypothesis-option")
];


function testFeedbackShow(message, correct) {

  testFeedbackText.textContent = message;

  testFeedback.classList.remove(
    "hidden",
    "wrong",
    "correct"
  );

  testFeedback.classList.add(
    correct ? "correct" : "wrong"
  );

  cellZoomNextButton.classList.toggle("hidden", !correct);
}


testOptions.forEach(btn => {

  btn.addEventListener("click", () => {

    if (testQuestionSolved) return;

    const answer = btn.dataset.testAnswer;

    if (answer === "A") {

      testFeedbackShow(
        "We already tested the light itself. This would not tell us whether a specific protein detects it.",
        false
      );

    } else if (answer === "B") {

      testFeedbackShow(
        "This would show how light intensity affects growth, but it would not reveal whether a particular protein causes phototaxis.",
        false
      );

    } else if (answer === "C") {

      testQuestionSolved = true;

      testFeedbackShow("Exactly!", true);

      testOptions.forEach(option => {
        option.disabled = true;
      });

      btn.classList.add("selected-correct");

    }

  });

});


// --------------------------------------------------
// NEXT: CELL ZOOM SCENE
// --------------------------------------------------

cellZoomNextButton.addEventListener("click", () => {

  testFeedback.classList.add("hidden");

  showScene(cellZoomScene);

});


// ==================================================
// CONNECTION SCENE
// ==================================================


// --------------------------------------------------
// CONNECTION SCENE: TIMER HELPERS
// --------------------------------------------------

function connectionDelay(callback, delay) {

  const timer = setTimeout(() => {

    connectionTimers = connectionTimers.filter(item => item !== timer);

    callback();

  }, delay);

  connectionTimers.push(timer);

  return timer;
}


function clearConnectionTimers() {

  connectionTimers.forEach(timer => clearTimeout(timer));

  connectionTimers = [];
}


// --------------------------------------------------
// TYPEWRITER EFFECT
// --------------------------------------------------

function typeText(element, text, speed = 38, onComplete = null) {

  if (!element) {
    if (onComplete) onComplete();
    return;
  }

  element.textContent = "";

  let index = 0;

  function typeNextCharacter() {

    if (index < text.length) {

      element.textContent += text.charAt(index);

      index++;

      connectionDelay(typeNextCharacter, speed);

    } else if (onComplete) {

      onComplete();

    }

  }

  typeNextCharacter();
}


// --------------------------------------------------
// CONNECTION SCENE: RESET
// --------------------------------------------------

function resetConnectionScene() {

  clearConnectionTimers();

  connectionAcceptanceShown = false;

  connectionScene.classList.remove("split", "show-phone");

  connectionThoughtPaper.classList.add("hidden");

  connectionDialoguePaper.classList.add("hidden");
  connectionDialoguePaper.classList.remove("show");

  connectionPhone.classList.add("hidden");
  connectionPhone.classList.remove("show");

  connectionNextButton.classList.add("hidden");
  connectionNextButton.classList.remove("show-next");
  connectionNextButton.disabled = false;

  connectionThoughtKicker.textContent = "PETER HEGEMANN — THINKING";
  connectionThoughtText.textContent = "";

  connectionDialogueKicker.textContent = "PETER HEGEMANN";
  connectionDialogueText.textContent = "";

}


// --------------------------------------------------
// CONNECTION SCENE: PETER'S THOUGHTS
// --------------------------------------------------

function startConnectionScene() {

  if (connectionStarted) return;

  connectionStarted = true;

  resetConnectionScene();

  showScene(connectionScene);

  const firstThought =
    "We have found a promising light-sensitive protein in Chlamydomonas...";

  const secondThought =
    "But how can we investigate its function? We need to measure its electrical response.";


  connectionDelay(() => {

    connectionThoughtPaper.classList.remove("hidden");

    typeText(
      connectionThoughtText,
      firstThought,
      38,
      () => {

        connectionDelay(() => {

          connectionThoughtText.textContent = "";

          typeText(
            connectionThoughtText,
            secondThought,
            38,
            () => {

              connectionDelay(() => {

                connectionThoughtPaper.classList.add("hidden");

                connectionDelay(() => {

                  connectionScene.classList.add("split");

                  connectionDelay(() => {

                    connectionPhone.classList.remove("hidden");

                    connectionDelay(() => {
                      connectionPhone.classList.add("show");
                    }, 50);

                    connectionDelay(() => {

                      connectionDialoguePaper.classList.remove("hidden");

                      connectionDelay(() => {

                        connectionDialoguePaper.classList.add("show");

                        typeText(
                          connectionDialogueText,

                          "Georg, I've found a promising light-sensitive protein in Chlamydomonas. I need your expertise in electrophysiology to investigate whether it functions as a light-gated ion channel. Could you help me test its function?",

                          34,

                          () => {

                            connectionDelay(() => {

                              connectionNextButton.classList.remove("hidden");

                              connectionDelay(() => {
                                connectionNextButton.classList.add("show-next");
                              }, 50);

                            }, 500);

                          }
                        );

                      }, 50);

                    }, 1700);

                  }, 900);

                }, 700);

              }, 900);

            }
          );

        }, 1200);

      }
    );

  }, 600);

}


// --------------------------------------------------
// CELL ZOOM CONTINUE → CONNECTION SCENE
// --------------------------------------------------

cellZoomContinueButton.addEventListener("click", () => {

  startConnectionScene();

});


// --------------------------------------------------
// CONNECTION SCENE: NEXT
// First click: Nagel accepts.
// Second click: Nagel's laboratory.
// --------------------------------------------------

connectionNextButton.addEventListener("click", () => {

  if (connectionNextButton.disabled) return;


  if (!connectionAcceptanceShown) {

    connectionAcceptanceShown = true;

    connectionNextButton.disabled = true;

    connectionNextButton.classList.add("hidden");
    connectionNextButton.classList.remove("show-next");

    connectionDialogueKicker.textContent =
      "THE COLLABORATION BEGINS";

    typeText(
      connectionDialogueText,

      "Nagel agrees to help. Together, they will express the light-sensitive protein in Xenopus laevis oocytes and investigate its electrical response.",

      34,

      () => {

        connectionDelay(() => {

          connectionNextButton.disabled = false;

          connectionNextButton.classList.remove("hidden");

          connectionDelay(() => {
            connectionNextButton.classList.add("show-next");
          }, 50);

        }, 500);

      }
    );

    return;
  }


  connectionNextButton.disabled = true;

  connectionNextButton.classList.add("hidden");
  connectionNextButton.classList.remove("show-next");

  clearNagelTimers();

  connectionScene.classList.add("nagel-transition-out");

  nagelDelay(() => {

    connectionScene.classList.remove("nagel-transition-out");

    showScene(nagelInjectionScene);

    startNagelInjectionScene();

  }, 850);

});


// ==================================================
// GEORG NAGEL — RNA MICROINJECTION INTO XENOPUS OOCYTES
// ==================================================


// --------------------------------------------------
// NAGEL ELEMENTS
// --------------------------------------------------

const nagelPortraitName = document.getElementById("nagelPortraitName");
const nagelPortraitRole = document.getElementById("nagelPortraitRole");

const nagelSpeech = document.getElementById("nagelSpeech");
const nagelSpeechKicker = document.getElementById("nagelSpeechKicker");
const nagelSpeechText = document.getElementById("nagelSpeechText");

const nagelInjectionStage = document.getElementById("nagelInjectionStage");

const nagelOocyteWrap = document.getElementById("nagelOocyteWrap");
const nagelOocyte = document.getElementById("nagelOocyte");
const nagelOocyteRipple = document.getElementById("nagelOocyteRipple");

const nagelMembraneProteins = document.getElementById("nagelMembraneProteins");
const nagelRnaParticle = document.getElementById("nagelRnaParticle");
const nagelOocyteLabel = document.getElementById("nagelOocyteLabel");

const nagelRnaVialWrap = document.getElementById("nagelRnaVialWrap");
const nagelRnaLabel = document.getElementById("nagelRnaLabel");

const nagelLabNote = document.getElementById("nagelLabNote");
const nagelLabNoteKicker = document.getElementById("nagelLabNoteKicker");
const nagelLabNoteText = document.getElementById("nagelLabNoteText");

const nagelNeedle = document.getElementById("nagelNeedle");

const nagelIncubation = document.getElementById("nagelIncubation");
const nagelIncubationRing = document.getElementById("nagelIncubationRing");
const nagelDayCounter = document.getElementById("nagelDayCounter");
const nagelIncubationTitle = document.getElementById("nagelIncubationTitle");
const nagelIncubationSubtitle = document.getElementById("nagelIncubationSubtitle");

const nagelMembraneCard = document.getElementById("nagelMembraneCard");
const nagelMembraneHeading = document.getElementById("nagelMembraneHeading");

const nagelLipidTop = document.getElementById("nagelLipidTop");
const nagelLipidBottom = document.getElementById("nagelLipidBottom");

const nagelInjectionNextButton = document.getElementById("nagelInjectionNextButton");
const nagelInjectionNextText = document.getElementById("nagelInjectionNextText");


// --------------------------------------------------
// QUESTION SCENE ELEMENTS
// --------------------------------------------------

const nagelQuestionPortraitName = document.getElementById("nagelQuestionPortraitName");
const nagelQuestionPortraitRole = document.getElementById("nagelQuestionPortraitRole");

const nagelQuestionEyebrow = document.getElementById("nagelQuestionEyebrow");
const nagelQuestionTitle = document.getElementById("nagelQuestionTitle");
const nagelQuestionSubtitle = document.getElementById("nagelQuestionSubtitle");

const nagelOptionAText = document.getElementById("nagelOptionAText");
const nagelOptionBText = document.getElementById("nagelOptionBText");
const nagelOptionCText = document.getElementById("nagelOptionCText");

const nagelQuestionFeedback = document.getElementById("nagelQuestionFeedback");
const nagelQuestionFeedbackKicker = document.getElementById("nagelQuestionFeedbackKicker");
const nagelQuestionFeedbackText = document.getElementById("nagelQuestionFeedbackText");

const nagelQuestionNextButton = document.getElementById("nagelQuestionNextButton");
const nagelQuestionNextText = document.getElementById("nagelQuestionNextText");


// --------------------------------------------------
// ELECTROPHYSIOLOGY SCENE ELEMENTS
// --------------------------------------------------

const nagelBlueLightButton =
  document.getElementById("nagelBlueLightButton");

const nagelPhotocurrentWaiting =
  document.getElementById("nagelPhotocurrentWaiting");

const nagelPhotocurrentFigure =
  document.getElementById("nagelPhotocurrentFigure");

const nagelElectrophysFeedback =
  document.getElementById("nagelElectrophysFeedback");

const nagelElectrophysFeedbackKicker =
  document.getElementById("nagelElectrophysFeedbackKicker");

const nagelElectrophysFeedbackText =
  document.getElementById("nagelElectrophysFeedbackText");

let nagelPhotocurrentShown = false;


// --------------------------------------------------
// NAGEL TIMER STATES
// --------------------------------------------------

let nagelTimers = [];

let nagelInjectionStarted = false;
let nagelInjectionCompleted = false;
let nagelExpressionShown = false;
let nagelQuestionAnswered = false;

let nagelNeedleDragging = false;
let nagelNeedlePointerId = null;

let nagelNeedleStart = {
  x: 0,
  y: 0,
  left: 0,
  top: 0
};


// --------------------------------------------------
// NAGEL TIMER HELPERS
// --------------------------------------------------

function nagelDelay(callback, delay) {

  const timer = setTimeout(() => {

    nagelTimers = nagelTimers.filter(item => item !== timer);

    callback();

  }, delay);

  nagelTimers.push(timer);

  return timer;
}


function clearNagelTimers() {

  nagelTimers.forEach(timer => clearTimeout(timer));

  nagelTimers = [];
}


// --------------------------------------------------
// NAGEL TYPEWRITER
// --------------------------------------------------

function nagelTypeText(element, text, speed = 38, onComplete = null) {

  if (!element) {

    if (onComplete) onComplete();

    return;
  }

  element.textContent = "";

  let index = 0;

  function typeNextCharacter() {

    if (index < text.length) {

      element.textContent += text.charAt(index);

      index++;

      nagelDelay(typeNextCharacter, speed);

    } else if (onComplete) {

      onComplete();

    }

  }

  typeNextCharacter();
}


function setNagelText(element, text) {

  if (element) {
    element.textContent = text;
  }

}


// --------------------------------------------------
// MEMBRANE DRAWING
// --------------------------------------------------

function buildNagelLipidLayer() {

  if (!nagelLipidTop || !nagelLipidBottom) return;

  nagelLipidTop.innerHTML = "";
  nagelLipidBottom.innerHTML = "";

  for (let x = 14; x <= 406; x += 16) {

    const top = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle"
    );

    top.setAttribute("cx", x);
    top.setAttribute("cy", "28");
    top.setAttribute("r", "5.5");
    top.setAttribute("fill", "#e7f2d9");
    top.setAttribute("stroke", "#829b87");
    top.setAttribute("stroke-width", "1");


    const topTail = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

    topTail.setAttribute(
      "d",
      `M${x - 2} 34 l-3 15 M${x + 2} 34 l3 15`
    );

    topTail.setAttribute("stroke", "#a9bca8");
    topTail.setAttribute("stroke-width", "2");
    topTail.setAttribute("stroke-linecap", "round");


    const bottom = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle"
    );

    bottom.setAttribute("cx", x);
    bottom.setAttribute("cy", "122");
    bottom.setAttribute("r", "5.5");
    bottom.setAttribute("fill", "#e7f2d9");
    bottom.setAttribute("stroke", "#829b87");
    bottom.setAttribute("stroke-width", "1");


    const bottomTail = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

    bottomTail.setAttribute(
      "d",
      `M${x - 2} 116 l-3 -15 M${x + 2} 116 l3 -15`
    );

    bottomTail.setAttribute("stroke", "#a9bca8");
    bottomTail.setAttribute("stroke-width", "2");
    bottomTail.setAttribute("stroke-linecap", "round");


    nagelLipidTop.appendChild(top);
    nagelLipidTop.appendChild(topTail);

    nagelLipidBottom.appendChild(bottom);
    nagelLipidBottom.appendChild(bottomTail);

  }

}


// --------------------------------------------------
// RESET INJECTION PHASE
// --------------------------------------------------

function resetNagelInjectionScene() {

  clearNagelTimers();

  nagelInjectionStarted = true;
  nagelInjectionCompleted = false;
  nagelExpressionShown = false;

  nagelNeedleDragging = false;
  nagelNeedlePointerId = null;


  nagelInjectionStage.classList.remove(
    "show-objects",
    "expression-phase"
  );

  nagelSpeech.classList.remove("show", "expression-speech");

  nagelLabNote.classList.add("hidden");

  nagelIncubation.classList.remove("show");

  nagelMembraneCard.classList.remove("show");

  nagelMembraneProteins.classList.remove("visible");

  nagelOocyte.classList.remove("injected", "expressed");

  nagelOocyteRipple.classList.remove("animate");

  nagelRnaParticle.classList.remove("travel");


  nagelNeedle.classList.remove(
    "injected",
    "dragging",
    "ready"
  );

  nagelNeedle.style.cssText = "";

  nagelNeedle.style.pointerEvents = "auto";


  nagelInjectionNextButton.classList.add("hidden");

  nagelInjectionNextButton.disabled = true;


  nagelIncubationRing.style.setProperty(
    "--incubation-progress",
    "0%"
  );


  setNagelText(nagelPortraitName, "");
  setNagelText(nagelPortraitRole, "");

  setNagelText(nagelSpeechKicker, "");
  setNagelText(nagelSpeechText, "");

  setNagelText(nagelOocyteLabel, "");
  setNagelText(nagelRnaLabel, "");

  setNagelText(nagelLabNoteKicker, "");
  setNagelText(nagelLabNoteText, "");

  setNagelText(nagelDayCounter, "");

  setNagelText(nagelIncubationTitle, "");
  setNagelText(nagelIncubationSubtitle, "");

  setNagelText(nagelMembraneHeading, "");
  setNagelText(nagelInjectionNextText, "");

}


// --------------------------------------------------
// START — FIRST SHOW NAGEL'S MESSAGE
// --------------------------------------------------

function startNagelInjectionScene() {

  if (!nagelInjectionScene || !nagelNeedle || !nagelOocyte) return;

  resetNagelInjectionScene();

  buildNagelLipidLayer();


  nagelDelay(() => {

    nagelTypeText(
      nagelPortraitName,
      "Georg Nagel",
      55
    );

    nagelTypeText(
      nagelPortraitRole,
      "University of Würzburg",
      38
    );

  }, 200);


  nagelDelay(() => {

    nagelSpeech.classList.add("show");

    nagelTypeText(
      nagelSpeechKicker,
      "GEORG NAGEL — THE EXPERIMENT",
      38
    );

    nagelTypeText(
      nagelSpeechText,
      "Let's test the protein in a system we can study electrically. I will inject ChR2 RNA into a Xenopus laevis oocyte.",
      30,
      showNagelInjectionInstruction
    );

  }, 450);

}


// --------------------------------------------------
// SECOND STEP — INSTRUCTION UNDER NAGEL'S MESSAGE
// --------------------------------------------------

function showNagelInjectionInstruction() {

  nagelDelay(() => {

    nagelLabNote.classList.remove("hidden");

    nagelTypeText(
      nagelLabNoteKicker,
      "MICROINJECTION",
      42
    );

    nagelTypeText(
      nagelLabNoteText,
      "Move the injection needle toward the oocyte — or click the needle to inject the RNA.",
      29,
      revealNagelInjectionObjects
    );

  }, 350);

}


// --------------------------------------------------
// THIRD STEP — REVEAL OOCYTE AND NEEDLE
// --------------------------------------------------

function revealNagelInjectionObjects() {

  nagelTypeText(
    nagelOocyteLabel,
    "Xenopus laevis oocyte",
    35
  );

  nagelTypeText(
    nagelRnaLabel,
    "ChR2 RNA",
    35
  );

  nagelInjectionStage.classList.add("show-objects");

  nagelDelay(() => {
    nagelNeedle.classList.add("ready");
  }, 500);

}


// --------------------------------------------------
// NEEDLE / OOCYTE COLLISION
// --------------------------------------------------

function nagelNeedleTouchesEgg() {

  if (!nagelNeedle || !nagelOocyte) return false;

  const needleRect = nagelNeedle.getBoundingClientRect();
  const eggRect = nagelOocyte.getBoundingClientRect();

  const tipX = needleRect.left + Math.min(needleRect.width * 0.06, 14);

  const tipY = needleRect.top + needleRect.height * 0.5;

  return (
    tipX >= eggRect.left - 28 &&
    tipX <= eggRect.right + 28 &&
    tipY >= eggRect.top - 28 &&
    tipY <= eggRect.bottom + 28
  );

}


// --------------------------------------------------
// INJECTION
// --------------------------------------------------

function performNagelInjection() {

  if (nagelInjectionCompleted) return;

  nagelInjectionCompleted = true;

  nagelNeedleDragging = false;
  nagelNeedlePointerId = null;

  clearNagelTimers();


  nagelNeedle.classList.remove("dragging", "ready");

  nagelNeedle.classList.add("injected");

  nagelNeedle.style.pointerEvents = "none";


  nagelOocyte.classList.add("injected");

  nagelOocyteRipple.classList.add("animate");

  nagelRnaParticle.classList.add("travel");


  nagelLabNote.classList.remove("hidden");


  nagelTypeText(
    nagelLabNoteKicker,
    "RNA INJECTED",
    42
  );

  nagelTypeText(
    nagelLabNoteText,
    "ChR2 RNA has been delivered into the oocyte. The cell can now translate this RNA into channel protein.",
    27
  );


  nagelDelay(() => {

    nagelInjectionNextButton.disabled = false;

    nagelInjectionNextButton.classList.remove("hidden");

    nagelTypeText(
      nagelInjectionNextText,
      "NEXT",
      65
    );

  }, 1100);

}


// --------------------------------------------------
// NEXT — SHOW THE EXPRESSION PHASE IN THE SAME LAB
// --------------------------------------------------

function showNagelExpressionPhase() {

  clearNagelTimers();

  nagelExpressionShown = true;

  nagelInjectionNextButton.classList.add("hidden");

  nagelInjectionNextButton.disabled = true;


  nagelInjectionStage.classList.add("expression-phase");

  nagelLabNote.classList.add("hidden");


  nagelIncubation.classList.remove("show");

  nagelIncubation.style.display = "none";


  nagelMembraneProteins.classList.add("visible");

  nagelOocyte.classList.add("expressed");

  nagelMembraneCard.classList.add("show");


  nagelTypeText(
    nagelMembraneHeading,
    "ChR2 channels expressed in the oocyte membrane",
    32
  );


  nagelSpeech.classList.add("show", "expression-speech");


  nagelTypeText(
    nagelSpeechKicker,
    "GEORG NAGEL — EXPRESSION CONFIRMED",
    35
  );


  nagelTypeText(
    nagelSpeechText,
    "Excellent! Seven days have passed, and look! ChR2 is now expressed in the oocyte membrane!",
    45
  );


  nagelDelay(() => {

    nagelInjectionNextButton.disabled = false;

    nagelInjectionNextButton.classList.remove("hidden");

    nagelTypeText(
      nagelInjectionNextText,
      "NEXT",
      65
    );

  }, 1800);

}


// --------------------------------------------------
// NEEDLE POINTER INTERACTION
// --------------------------------------------------

if (nagelNeedle) {

  nagelNeedle.addEventListener("pointerdown", event => {

    if (nagelInjectionCompleted || !nagelInjectionStarted) return;

    event.preventDefault();

    nagelNeedleDragging = true;

    nagelNeedlePointerId = event.pointerId;

    nagelNeedle.classList.add("dragging");


    const stageRect = nagelInjectionStage.getBoundingClientRect();

    const needleRect = nagelNeedle.getBoundingClientRect();


    nagelNeedleStart = {

      x: event.clientX,

      y: event.clientY,

      left: needleRect.left - stageRect.left,

      top: needleRect.top - stageRect.top

    };


    nagelNeedle.setPointerCapture(event.pointerId);

  });


  nagelNeedle.addEventListener("pointermove", event => {

    if (
      !nagelNeedleDragging ||
      event.pointerId !== nagelNeedlePointerId
    ) return;


    const nextLeft =
      nagelNeedleStart.left +
      event.clientX -
      nagelNeedleStart.x;


    const nextTop =
      nagelNeedleStart.top +
      event.clientY -
      nagelNeedleStart.y;


    nagelNeedle.style.left = `${nextLeft}px`;

    nagelNeedle.style.top = `${nextTop}px`;

  });


  function finishNagelNeedleDrag(event) {

    if (
      !nagelNeedleDragging ||
      event.pointerId !== nagelNeedlePointerId
    ) return;


    nagelNeedleDragging = false;

    nagelNeedlePointerId = null;

    nagelNeedle.classList.remove("dragging");


    if (nagelNeedleTouchesEgg()) {
      performNagelInjection();
    }

  }


  nagelNeedle.addEventListener("pointerup", finishNagelNeedleDrag);

  nagelNeedle.addEventListener("pointercancel", finishNagelNeedleDrag);


  nagelNeedle.addEventListener("click", () => {

    if (!nagelInjectionCompleted && nagelInjectionStarted) {
      performNagelInjection();
    }

  });


  nagelNeedle.addEventListener("keydown", event => {

    if (
      (event.key === "Enter" || event.key === " ") &&
      !nagelInjectionCompleted
    ) {

      event.preventDefault();

      performNagelInjection();

    }

  });

}


// --------------------------------------------------
// INJECTION NEXT BUTTON
// First click: expression phase.
// Second click: electrophysiology question.
// --------------------------------------------------

if (nagelInjectionNextButton) {

  nagelInjectionNextButton.addEventListener("click", () => {

    if (nagelInjectionNextButton.disabled) return;


    if (!nagelExpressionShown) {

      showNagelExpressionPhase();

      return;

    }


    nagelInjectionNextButton.disabled = true;

    nagelInjectionNextButton.classList.add("hidden");


    showScene(nagelQuestionScene);

    startNagelQuestionScene();

  });

}


// ==================================================
// QUESTION — HOW DID NAGEL TEST THE EXPRESSED CHANNEL?
// ==================================================


// --------------------------------------------------
// START QUESTION SCENE
// --------------------------------------------------

function startNagelQuestionScene() {

  if (!nagelQuestionScene) return;

  clearNagelTimers();

  nagelQuestionAnswered = false;


  nagelQuestionFeedback.classList.add("hidden");


  nagelQuestionNextButton.classList.add("hidden");

  nagelQuestionNextButton.disabled = true;

  nagelQuestionNextButton.style.removeProperty("display");

  nagelQuestionNextButton.style.removeProperty("visibility");

  nagelQuestionNextButton.style.removeProperty("opacity");


  document.querySelectorAll(
    "#nagelQuestionOptions [data-nagel-answer]"
  ).forEach(button => {

    button.disabled = false;

    button.classList.remove(
      "selected-correct",
      "selected-wrong"
    );

  });


  setNagelText(nagelQuestionPortraitName, "");
  setNagelText(nagelQuestionPortraitRole, "");

  setNagelText(nagelQuestionEyebrow, "");
  setNagelText(nagelQuestionTitle, "");
  setNagelText(nagelQuestionSubtitle, "");

  setNagelText(nagelOptionAText, "");
  setNagelText(nagelOptionBText, "");
  setNagelText(nagelOptionCText, "");

  setNagelText(nagelQuestionFeedbackKicker, "");
  setNagelText(nagelQuestionFeedbackText, "");
  setNagelText(nagelQuestionNextText, "");


  nagelDelay(() => {

    nagelTypeText(
      nagelQuestionPortraitName,
      "Georg Nagel",
      55
    );

    nagelTypeText(
      nagelQuestionPortraitRole,
      "University of Würzburg",
      38
    );

    nagelTypeText(
      nagelQuestionEyebrow,
      "DESIGN THE EXPERIMENT",
      40
    );

  }, 150);


  nagelDelay(() => {

    nagelTypeText(
      nagelQuestionTitle,
      "How can we test whether blue light opens the expressed ChR2 channels?",
      30
    );

    nagelTypeText(
      nagelQuestionSubtitle,
      "Choose the experiment that directly measures the electrical response of the oocyte.",
      27
    );

  }, 550);


  nagelDelay(() => {

    nagelTypeText(
      nagelOptionAText,
      "Measure the oocyte's size under a microscope.",
      27
    );

    nagelTypeText(
      nagelOptionBText,
      "Measure the amount of ChR2 RNA remaining in the cell.",
      27
    );

    nagelTypeText(
      nagelOptionCText,
      "Use two-electrode voltage clamp to record light-evoked photocurrents.",
      27
    );

  }, 950);

}


// --------------------------------------------------
// QUESTION FEEDBACK
// --------------------------------------------------

function showNagelQuestionFeedback(message, correct) {

  nagelQuestionFeedback.classList.remove(
    "hidden",
    "wrong",
    "correct"
  );

  nagelQuestionFeedback.classList.add(
    correct ? "correct" : "wrong"
  );


  nagelQuestionFeedback.style.display = "block";

  nagelQuestionFeedback.style.visibility = "visible";

  nagelQuestionFeedback.style.opacity = "1";


  nagelQuestionFeedbackKicker.textContent = "";

  nagelQuestionFeedbackText.textContent = message;


  if (correct) {

    nagelQuestionNextText.textContent = "NEXT";

    nagelQuestionNextButton.disabled = false;

    nagelQuestionNextButton.classList.remove("hidden");


    nagelQuestionNextButton.style.setProperty(
      "display",
      "inline-flex",
      "important"
    );

    nagelQuestionNextButton.style.visibility = "visible";

    nagelQuestionNextButton.style.opacity = "1";

  } else {

    nagelQuestionNextButton.classList.add("hidden");

    nagelQuestionNextButton.disabled = true;

  }

}


// --------------------------------------------------
// ANSWER SELECTION
// --------------------------------------------------

document.querySelectorAll(
  "#nagelQuestionOptions [data-nagel-answer]"
).forEach(button => {

  button.addEventListener("click", () => {

    if (nagelQuestionAnswered) return;

    const answer = button.dataset.nagelAnswer;


    if (answer === "A" || answer === "B") {

      button.classList.add("selected-wrong");

      showNagelQuestionFeedback(
        "Not quite! This doesn't test channel function.",
        false
      );

      return;

    }


    if (answer === "C") {

      nagelQuestionAnswered = true;


      document.querySelectorAll(
        "#nagelQuestionOptions [data-nagel-answer]"
      ).forEach(option => {

        option.disabled = true;

      });


      button.classList.remove("selected-wrong");

      button.classList.add("selected-correct");


      showNagelQuestionFeedback(
        "Excellent!",
        true
      );

    }

  });

});


// ==================================================
// NAGEL — ELECTROPHYSIOLOGY EXPERIMENT
// ==================================================


// --------------------------------------------------
// START ELECTROPHYSIOLOGY SCENE
// --------------------------------------------------

function startNagelElectrophysScene() {

  clearNagelTimers();

  nagelPhotocurrentShown = false;


  nagelElectrophysScene.classList.remove("illuminated");

  nagelBlueLightButton.disabled = false;


  nagelPhotocurrentWaiting.classList.remove("hidden");

  nagelPhotocurrentFigure.classList.add("hidden");

  nagelElectrophysFeedback.classList.add("hidden");

  publicationNextButton.classList.add("hidden");

  publicationNextButton.disabled = false;


  nagelElectrophysFeedbackKicker.textContent =
    "GEORG NAGEL — RESULT";

  nagelElectrophysFeedbackText.textContent = "";

}


// --------------------------------------------------
// BLUE LIGHT → PHOTOCURRENT RECORDING
// --------------------------------------------------

nagelBlueLightButton.addEventListener("click", () => {

  if (nagelPhotocurrentShown) return;

  nagelPhotocurrentShown = true;

  nagelBlueLightButton.disabled = true;

  nagelElectrophysScene.classList.add("illuminated");


  nagelDelay(() => {

    nagelPhotocurrentWaiting.classList.add("hidden");

    nagelPhotocurrentFigure.classList.remove("hidden");


    nagelDelay(() => {

      nagelElectrophysFeedback.classList.remove("hidden");


      nagelTypeText(
        nagelElectrophysFeedbackKicker,
        "GEORG NAGEL — RESULT CONFIRMED",
        38
      );


      nagelTypeText(
        nagelElectrophysFeedbackText,

        "Peter, your hypothesis is correct! Blue light opens ChR2, allowing positively charged ions to enter the oocyte. The resulting inward photocurrent is recorded by voltage clamp.",

        27,

        () => {

          nagelDelay(() => {

            publicationNextButton.classList.remove("hidden");

          }, 600);

        }
      );

    }, 500);

  }, 800);

});


// ==================================================
// FINAL NAVIGATION — QUESTION → ELECTROPHYSIOLOGY
// ==================================================

if (nagelQuestionNextButton) {

  nagelQuestionNextButton.onclick = function () {

    nagelQuestionAnswered = true;

    nagelQuestionNextButton.disabled = true;

    showScene(nagelElectrophysScene);

    startNagelElectrophysScene();

  };

}


// ==================================================
// MISSION 02 — KARL DEISSEROTH
// ==================================================

if (publicationNextButton) {

  publicationNextButton.addEventListener("click", () => {

    publicationNextButton.disabled = true;

    showScene(karlMissionScene);

    if (missionLabel) {

      missionLabel.innerHTML =
        'MISSION 02 <i></i> THE NEURON SWITCH';

    }

  });

}

// ==================================================
// MISSION 02 — KARL DEISSEROTH
// ==================================================

// --------------------------------------------------
// NEXT (bottom-right) → NEURON / ChR2 SCENE
// --------------------------------------------------

const karlMissionNextButton = document.getElementById("karlMissionNextButton");

if (karlMissionNextButton) {

  karlMissionNextButton.addEventListener("click", () => {

    showScene(karlNeuronScene);

    startKarlNeuronScene();

  });

}


// ==================================================
// KARL — NEURON + ChR2 ANIMATION
// ==================================================

// --------------------------------------------------
// ELEMENTS
// --------------------------------------------------

const knSvg = document.getElementById("knSvg");
const knWorld = document.getElementById("knWorld");
const knNeuron = document.getElementById("knNeuron");
const knSomaOutline = document.getElementById("knSomaOutline");
const knVirus = document.getElementById("knVirus");
const knVirusCaption = document.getElementById("knVirusCaption");
const knRipple = document.getElementById("knRipple");
const knSomaChannels = document.querySelectorAll("#knSomaChannels .kn-soma-channel");
const knLink = document.getElementById("knLink");
const knLens = document.getElementById("knLens");
const knLamp = document.getElementById("knLamp");
const knRig = document.getElementById("knRig");
const knScope = document.getElementById("knScope");
const knPeak = document.getElementById("knPeak");
const knSwitch = document.getElementById("knSwitch");
const knToggleState = document.getElementById("knToggleState");

const knTrace = document.getElementById("knTrace");
const knTraceGlow = document.getElementById("knTraceGlow");
const knPen = document.getElementById("knPen");

const knLipidTop = document.getElementById("knLipidTop");
const knLipidBottom = document.getElementById("knLipidBottom");
const knGrid = document.getElementById("knGrid");

const karlNeuronPaper = document.getElementById("karlNeuronPaper");
const karlNeuronPaperText = document.getElementById("karlNeuronPaperText");


// --------------------------------------------------
// MESSAGES FROM KARL
// --------------------------------------------------

const KN_MESSAGE_EXPRESSED =
  "Wonderful! How fascinating — the neuron was able to express ChR2 in its membrane too!";

const KN_MESSAGE_FUNCTIONAL =
  "Excellent, it works! That means the channel is functional too!";


// --------------------------------------------------
// STATE + TIMERS
// --------------------------------------------------

let karlTimers = [];
let karlFrame = null;

let knReady = false;
let knUsed = false;


function karlDelay(callback, delay) {

  const timer = setTimeout(() => {

    karlTimers = karlTimers.filter(item => item !== timer);

    callback();

  }, delay);

  karlTimers.push(timer);

  return timer;
}


function clearKarlTimers() {

  karlTimers.forEach(timer => clearTimeout(timer));

  karlTimers = [];

  if (karlFrame) {

    cancelAnimationFrame(karlFrame);

    karlFrame = null;

  }
}


function karlTypeText(element, text, speed = 30, onComplete = null) {

  if (!element) {

    if (onComplete) onComplete();

    return;
  }

  element.textContent = "";

  let index = 0;

  function typeNextCharacter() {

    if (index < text.length) {

      element.textContent += text.charAt(index);

      index++;

      karlDelay(typeNextCharacter, speed);

    } else if (onComplete) {

      onComplete();

    }

  }

  typeNextCharacter();
}


// --------------------------------------------------
// STATIC DRAWING: LIPID BILAYER + OSCILLOSCOPE GRID
// --------------------------------------------------

function knSvgElement(name, attributes) {

  const element = document.createElementNS(
    "http://www.w3.org/2000/svg",
    name
  );

  Object.keys(attributes).forEach(key => {
    element.setAttribute(key, attributes[key]);
  });

  return element;
}


function buildKnLipids() {

  if (!knLipidTop || !knLipidBottom) return;

  knLipidTop.innerHTML = "";
  knLipidBottom.innerHTML = "";

  for (let x = 566; x <= 740; x += 14) {

    knLipidTop.appendChild(knSvgElement("path", {
      d: `M${x - 2} 156 L${x - 3} 172 M${x + 2} 156 L${x + 3} 172`,
      stroke: "#a9bca8",
      "stroke-width": "2",
      "stroke-linecap": "round",
      fill: "none"
    }));

    knLipidTop.appendChild(knSvgElement("circle", {
      cx: x, cy: 150, r: 5.5,
      fill: "#c7efe0", stroke: "#829b87", "stroke-width": "1"
    }));

    knLipidBottom.appendChild(knSvgElement("path", {
      d: `M${x - 2} 194 L${x - 3} 178 M${x + 2} 194 L${x + 3} 178`,
      stroke: "#a9bca8",
      "stroke-width": "2",
      "stroke-linecap": "round",
      fill: "none"
    }));

    knLipidBottom.appendChild(knSvgElement("circle", {
      cx: x, cy: 200, r: 5.5,
      fill: "#c7efe0", stroke: "#829b87", "stroke-width": "1"
    }));

  }

}


// Oscilloscope plot area (SVG units) and time / voltage scale

const KN_PLOT = {
  x0: 662,
  x1: 922,
  yTop: 180,
  yBottom: 370,
  tMax: 16,      // ms shown on screen
  dt: 0.04       // ms per sample
};


function knX(t) {
  return KN_PLOT.x0 + (t / KN_PLOT.tMax) * (KN_PLOT.x1 - KN_PLOT.x0);
}

function knY(v) {
  // −90 mV at the bottom, +50 mV at the top
  return KN_PLOT.yBottom - (v + 90) * ((KN_PLOT.yBottom - KN_PLOT.yTop) / 140);
}


function buildKnGrid() {

  if (!knGrid) return;

  knGrid.innerHTML = "";

  for (let v = -80; v <= 40; v += 20) {

    knGrid.appendChild(knSvgElement("line", {
      x1: KN_PLOT.x0, x2: KN_PLOT.x1,
      y1: knY(v).toFixed(1), y2: knY(v).toFixed(1)
    }));

  }

  for (let t = 0; t <= KN_PLOT.tMax; t += 2) {

    knGrid.appendChild(knSvgElement("line", {
      x1: knX(t).toFixed(1), x2: knX(t).toFixed(1),
      y1: KN_PLOT.yTop, y2: KN_PLOT.yBottom
    }));

  }

}


// --------------------------------------------------
// ACTION POTENTIAL WAVEFORM
// --------------------------------------------------

function knSmooth(u) {

  const x = Math.min(1, Math.max(0, u));

  return x * x * (3 - 2 * x);
}


function knVoltage(t) {

  if (t < 1.2) return -70;                                          // resting

  if (t < 3.0) return -70 + 15 * knSmooth((t - 1.2) / 1.8);         // light-evoked depolarisation

  if (t < 3.9) return -55 + 95 * knSmooth((t - 3.0) / 0.9);         // upstroke

  if (t < 6.4) return 40 - 120 * knSmooth((t - 3.9) / 2.5);         // repolarisation + undershoot

  return -70 - 10 * Math.exp(-(t - 6.4) / 2.6);                     // recovery to rest
}


const KN_POINTS = [];

(function buildKnPoints() {

  const steps = Math.round(KN_PLOT.tMax / KN_PLOT.dt);

  for (let i = 0; i <= steps; i++) {

    const t = i * KN_PLOT.dt;

    KN_POINTS.push({
      t: t,
      x: knX(t),
      y: knY(knVoltage(t))
    });

  }

})();

const KN_POINT_STRINGS = KN_POINTS.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`);

buildKnLipids();
buildKnGrid();


// --------------------------------------------------
// RESET
// --------------------------------------------------

function knPlace(element, transform, opacity) {

  // jump to a state without playing a transition

  element.style.transition = "none";

  element.style.transform = transform;

  element.style.opacity = opacity;

  void element.getBoundingClientRect();

  element.style.transition = "";
}


function resetKarlNeuronScene() {

  clearKarlTimers();

  knReady = false;
  knUsed = false;

  knSvg.classList.remove("light-on", "switch-ready", "firing");

  knWorld.classList.remove("shifted");

  knNeuron.classList.remove("show");

  knSomaOutline.classList.remove("pulse");

  knRipple.classList.remove("go");

  knSomaChannels.forEach(channel => channel.classList.remove("show"));

  [knLink, knLens, knLamp, knRig, knScope, knPeak].forEach(element => {

    element.classList.remove("show");

    element.style.transitionDuration = "";

  });

  knPlace(knVirus, "translate(810px, 92px)", "0");

  knVirus.style.transition = "";

  knVirusCaption.style.opacity = "1";

  knTrace.setAttribute("points", "");
  knTraceGlow.setAttribute("points", "");

  knPen.style.opacity = "0";
  knPen.setAttribute("cx", KN_PLOT.x0);
  knPen.setAttribute("cy", knY(-70).toFixed(1));

  knToggleState.textContent = "OFF";

  karlNeuronPaper.classList.remove("show");

  karlNeuronPaperText.textContent = "";

}


// --------------------------------------------------
// SCENE TIMELINE
// --------------------------------------------------

function startKarlNeuronScene() {

  if (!karlNeuronScene || !knSvg) return;

  resetKarlNeuronScene();


  // 1. The neuron fades in (centre of the screen)

  karlDelay(() => {
    knNeuron.classList.add("show");
  }, 300);


  // 2. A virus appears

  karlDelay(() => {

    knVirus.style.transition = "opacity .8s ease";

    knVirus.style.opacity = "1";

  }, 2300);


  // 3. The virus travels to the neuron's membrane

  karlDelay(() => {

    knVirus.style.transition =
      "transform 2.6s cubic-bezier(.45, 0, .25, 1), opacity .8s ease";

    knVirus.style.transform = "translate(526px, 262px)";

  }, 3000);

  karlDelay(() => {

    knVirusCaption.style.opacity = "0";

  }, 4700);


  // 4. The virus enters the neuron

  karlDelay(() => {

    knRipple.classList.add("go");

    knSomaOutline.classList.add("pulse");

    knVirus.style.transition =
      "transform 1.2s cubic-bezier(.4, 0, .2, 1), opacity .8s ease";

    knVirus.style.transform = "translate(500px, 291px) scale(.85)";

  }, 5650);


  // 5. The virus fades away gradually…

  karlDelay(() => {

    knVirus.style.transition = "opacity 3.2s ease";

    knVirus.style.opacity = "0";

  }, 6900);


  // …and the ChR2 channels appear in the membrane instead

  knSomaChannels.forEach((channel, index) => {

    karlDelay(() => {
      channel.classList.add("show");
    }, 7300 + index * 300);

  });

  karlDelay(() => {

    knLink.style.transitionDuration = "1.4s";

    knLink.classList.add("show");

  }, 7800);

  karlDelay(() => {

    knLens.style.transitionDuration = "2.2s";

    knLens.classList.add("show");

  }, 8300);


  // 6. Karl: "the neuron expressed it too"

  karlDelay(() => {

    karlNeuronPaper.classList.add("show");

    karlTypeText(
      karlNeuronPaperText,
      KN_MESSAGE_EXPRESSED,
      28,
      () => { karlDelay(showKnRecordingSetup, 1500); }
    );

  }, 10700);

}


// --------------------------------------------------
// RECORDING SETUP + BLUE LIGHT SWITCH
// --------------------------------------------------

function showKnRecordingSetup() {

  // the neuron slides to the left to make room

  knWorld.classList.add("shifted");

  karlDelay(() => { knRig.classList.add("show"); }, 1800);

  karlDelay(() => { knScope.classList.add("show"); }, 2700);

  karlDelay(() => { knLamp.classList.add("show"); }, 3600);

  karlDelay(() => {

    knReady = true;

    knSvg.classList.add("switch-ready");

  }, 4300);

}


// --------------------------------------------------
// THE PLAYER SWITCHES ON THE BLUE LIGHT
// --------------------------------------------------

function knSwitchOn() {

  if (!knReady || knUsed) return;

  knUsed = true;

  knSvg.classList.remove("switch-ready");

  knSvg.classList.add("light-on");

  knToggleState.textContent = "ON";

  karlNeuronPaper.classList.remove("show");

  karlDelay(runKnTrace, 600);

}


if (knSwitch) {

  knSwitch.addEventListener("click", knSwitchOn);

  knSwitch.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

      event.preventDefault();

      knSwitchOn();

    }

  });

}


// --------------------------------------------------
// ACTION POTENTIAL IS DRAWN GRADUALLY
// --------------------------------------------------

function runKnTrace() {

  const duration = 4300;

  const startTime = performance.now();

  knPen.style.opacity = "1";


  function frame(now) {

    const progress = Math.min(1, (now - startTime) / duration);

    const timeNow = progress * KN_PLOT.tMax;

    const count = Math.min(
      KN_POINTS.length,
      Math.max(2, Math.floor(timeNow / KN_PLOT.dt) + 1)
    );

    const points = KN_POINT_STRINGS.slice(0, count).join(" ");

    knTrace.setAttribute("points", points);
    knTraceGlow.setAttribute("points", points);

    const head = KN_POINTS[count - 1];

    knPen.setAttribute("cx", head.x.toFixed(1));
    knPen.setAttribute("cy", head.y.toFixed(1));

    knSvg.classList.toggle("firing", timeNow > 3.0 && timeNow < 5.2);


    if (progress < 1) {

      karlFrame = requestAnimationFrame(frame);

    } else {

      karlFrame = null;

      knSvg.classList.remove("firing");

      knPeak.classList.add("show");

      karlDelay(() => {

        karlNeuronPaper.classList.add("show");

        karlTypeText(
          karlNeuronPaperText,
          KN_MESSAGE_FUNCTIONAL, 30, () => { karlDelay(showOptogeneticsStep, 2500); });

      }, 1000);

    }

  }


  karlFrame = requestAnimationFrame(frame);
}

// ==================================================
// KARL: OPTOGENETICS NOTE, THEN IN VIVO SCENE
// ==================================================

const karlOptoNote = document.getElementById("karlOptoNote");
const karlOptoNextButton = document.getElementById("karlOptoNextButton");
const invivoScene = document.getElementById("invivoScene");
const finaleScene = document.getElementById("finaleScene");
const invivoNextButton = document.getElementById("invivoNextButton");
const finalePaper = document.getElementById("finalePaper");
const finaleMessage = document.getElementById("finaleMessage");
const finaleImageWrap = document.getElementById("finaleImageWrap");
const finaleEnd = document.getElementById("finaleEnd");

const invivoPaper = document.getElementById("invivoPaper");
const invivoPaperText = document.getElementById("invivoPaperText");
const invivoStage = document.getElementById("invivoStage");
const invivoSvg = document.getElementById("invivoSvg");
const invivoSyringe = document.getElementById("ivSyringe");
const invivoFiber = document.getElementById("ivFiber");
const invivoCloud = document.getElementById("ivCloud");
const invivoCaption = document.getElementById("invivoCaption");
const invivoLightButton = document.getElementById("invivoLightButton");
const invivoLightText = document.getElementById("invivoLightText");
const invivoAP = document.getElementById("invivoAP");
const invivoLightBeam = document.getElementById("ivLightBeam");

const INVIVO_QUESTION = "What if we control the activity of specific neurons in a living brain using light?";
const INVIVO_FINAL = "Blue light activates ChR2-expressing neurons in the motor cortex, triggering action potentials.";
const FINALE_MESSAGE = "Congratulations! You’ve completed the path to the 2026 Nobel Prize. Optogenetics lets us switch specific neurons on or off with light, revealing how neural circuits shape behavior.";


let invivoTimers = [];
function invivoDelay(callback, delay) {
  const timer = setTimeout(() => {
    invivoTimers = invivoTimers.filter(item => item !== timer);
    callback();
  }, delay);
  invivoTimers.push(timer);
  return timer;
}
function clearInvivoTimers() {
  invivoTimers.forEach(timer => clearTimeout(timer));
  invivoTimers = [];
}
function invivoType(element, text, speed, onComplete) {
  if (!element) { if (onComplete) onComplete(); return; }
  element.textContent = "";
  let index = 0;
  function next() {
    if (index < text.length) {
      element.textContent += text.charAt(index++);
      invivoDelay(next, speed);
    } else if (onComplete) onComplete();
  }
  next();
}
function showOptogeneticsStep() {
  karlNeuronPaper.classList.remove("show");
  [document.getElementById("knWorld"), document.getElementById("knSetup")].forEach(el => {
    if (!el) return;
    el.style.transition = "opacity 1.2s ease";
    el.style.opacity = "0";
    el.style.pointerEvents = "none";
  });
  invivoDelay(() => {
    karlOptoNote.classList.add("show");
    karlOptoNextButton.classList.remove("hidden");
  }, 1400);
}
karlOptoNextButton.addEventListener("click", () => {
  karlOptoNextButton.classList.add("hidden");
  karlNeuronScene.classList.remove("active");
  invivoScene.classList.add("active");
  startInvivoScene();
});
function startInvivoScene() {
  clearInvivoTimers();
  invivoNextButton.classList.remove("show");
  invivoPaper.classList.remove("show");
  invivoPaperText.textContent = "";
  invivoPaperText.style.fontWeight = "";
  invivoStage.classList.remove("show");
  invivoSvg.classList.remove("light-on", "twitch", "injecting");
  invivoCloud.classList.remove("show");
  invivoCaption.textContent = "";
  invivoAP.classList.remove("show");
  invivoLightBeam.style.opacity = "0";

  invivoSyringe.style.transition = "none";
  invivoSyringe.style.transform = "translateY(-41px)";
  invivoSyringe.style.opacity = "0";
  invivoFiber.style.transition = "none";
  invivoFiber.style.transform = "translateY(-44px)";
  invivoFiber.style.opacity = "0";
  void invivoSvg.getBoundingClientRect();
  invivoSyringe.style.transition = "";
  invivoFiber.style.transition = "";

  invivoLightButton.disabled = true;
  invivoLightText.textContent = "ACTIVATE BLUE LIGHT";
  invivoDelay(() => {
    invivoPaper.classList.add("show");
    invivoType(invivoPaperText, INVIVO_QUESTION, 30, () => invivoDelay(showInvivoMouse, 700));
  }, 400);
}
function startFinaleScene() {
  finalePaper.classList.remove("show");
  finaleImageWrap.classList.remove("show");
  finaleEnd.classList.remove("show");
  finaleMessage.textContent = "";
  finaleScene.classList.add("active");
  invivoDelay(() => {
    finaleImageWrap.classList.add("show");
    invivoDelay(() => {
      finalePaper.classList.add("show");
      invivoType(finaleMessage, FINALE_MESSAGE, 27, () => {
        invivoDelay(() => finaleEnd.classList.add("show"), 450);
      });
    }, 950);
  }, 350);
}

invivoNextButton.addEventListener("click", () => {
  invivoNextButton.classList.remove("show");
  invivoScene.classList.remove("active");
  startFinaleScene();
});

function showInvivoMouse() {
  invivoStage.classList.add("show");
  invivoCaption.textContent = "AAV carrying the ChR2 gene will be injected into the motor cortex";
  invivoDelay(injectInvivoVirus, 1200);
}
function injectInvivoVirus() {
  invivoCaption.textContent = "Step 1 · Injecting AAV-ChR2 into the motor cortex";
  invivoSyringe.style.opacity = "1";
  invivoSyringe.style.transform = "translateY(0px)";
  invivoDelay(() => {
    invivoSvg.classList.add("injecting");
    invivoCloud.classList.add("show");
  }, 1200);
  invivoDelay(() => {
    invivoSyringe.style.transform = "translateY(-41px)";
    invivoSyringe.style.opacity = "0";
  }, 3100);
  invivoDelay(() => {
    invivoSvg.classList.remove("injecting");
    invivoCloud.classList.remove("show");
    invivoCaption.textContent = "Step 2 · The optical fiber is lowered to the same motor-cortex site";
    insertInvivoFiber();
  }, 3900);
}
function insertInvivoFiber() {
  invivoFiber.style.opacity = "1";
  invivoFiber.style.transform = "translateY(0px)";
  invivoDelay(() => {
    invivoCaption.textContent = "Optical fiber positioned above the ChR2-expressing motor-cortex neurons. Activate blue light.";
    invivoLightButton.disabled = false;
  }, 1600);
}
invivoLightButton.addEventListener("click", () => {
  if (invivoLightButton.disabled) return;
  invivoLightButton.disabled = true;
  invivoLightText.textContent = "BLUE LIGHT ON";
  invivoSvg.classList.add("light-on", "twitch");
  invivoLightBeam.style.opacity = "0.62";
  invivoCaption.textContent = "Blue light travels through the fiber and activates ChR2 channels";
  invivoDelay(() => {
    invivoAP.classList.add("show");
    invivoCaption.textContent = "Neuronal action potentials are generated in the stimulated motor-cortex neurons";
  }, 1100);
  invivoDelay(() => {
    invivoPaperText.style.fontWeight = "800";
    invivoType(invivoPaperText, INVIVO_FINAL, 25, () => {
      invivoDelay(() => invivoNextButton.classList.add("show"), 900);
    });
  }, 2300);
});
