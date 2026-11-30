// Zakaria Dichouri Mahjoub


//Home 


 
const supportBtn=document.getElementById("supportBtn");

if (supportBtn) {
	supportBtn.addEventListener("mouseover", function () {
		supportBtn.textContent="We're here to help "
		//page button mouse over
	});
	supportBtn.addEventListener("mouseout", function () {
		supportBtn.textContent="Get support"
		//page button mouse out
	});
}