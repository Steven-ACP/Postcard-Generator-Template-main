/** @format */
let dropDown = document.getElementById("states");
let backGround = document.getElementById("postcard");
let greeting = document.getElementById("greeting");
let stateName = document.getElementById("state-heading");

dropDown.addEventListener("change", stateImages);

function stateImages() {
  let selectedState = dropDown.value;
  greeting.innerHTML = "Greetings from";
  backGround.style.backgroundImage = "url('img/" + selectedState + "@2x.jpg')";
}

dropDown.addEventListener("change", stateNames);

function stateNames() {
  let selectedState = (dropDown.innerHTML =
    dropDown.options[dropDown.selectedIndex].text);
  stateName.innerHTML = selectedState;
}
