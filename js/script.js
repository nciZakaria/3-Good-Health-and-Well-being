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
addHoverText(document.getElementById("whyBtn"), "Why?", "Why It Matters");