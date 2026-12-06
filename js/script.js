// Zakaria Dichouri Mahjoub


//Home 
function addHoverText(button, hoverText, normalText) {
	if (button) {
		button.addEventListener("mouseover", function () {
			button.textContent=hoverText;
		});
		button.addEventListener("mouseout", function () {
			button.textContent=normalText;
		});
	}
}
addHoverText(document.getElementById("supportBtn"), "We're here to help", "Get Support");
addHoverText(document.getElementById("takeActionBtn"), "Start Today", "Take Action");
addHoverText(document.getElementById("whyBtn"), "Find out why", "Why It Matters");
addHoverText(document.getElementById("guideBtn"), "Get healthy tips", "Healthy Living Guide");

// Zakaria – Take Action: update checklist progress
const checkboxes = document.querySelectorAll(".action-check");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  let done = 0;
  checkboxes.forEach(function (box) {
    if (box.checked) {
      done++;
    }
  });
  const percent = Math.round((done / checkboxes.length) * 100);
  progressText.textContent = done + " of " + checkboxes.length + " actions done";
  progressBar.style.width = percent + "%";
  progressBar.textContent = percent + "%";
}

if (checkboxes.length > 0) {
  checkboxes.forEach(function (box) {
    box.addEventListener("change", updateProgress);
  });
}
