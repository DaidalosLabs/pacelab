//const values
const getHours = document.getElementById("zeit-stunde");
const getMinutes = document.getElementById("zeit-minute");
const getSeconds = document.getElementById("zeit-sekunde");
const getDistance = document.getElementById("distanz");
const getDistance_radio_5k = document.getElementById("distanz-5");
const getDistance_radio_10k = document.getElementById("distanz-10");
const getDistance_radio_half = document.getElementById("distanz-halbmarathon");
const getDistance_radio_marathon = document.getElementById("distanz-marathon");
const paceOutput = document.getElementById("pace-output");

//function to calculate pace

function pace(hours, minutes, seconds, distance_km) {
  if (distance_km <= 0) {
    return "-:--/km";
  }
  if (hours < 0 || minutes < 0 || seconds < 0) {
    return "-:--/km";
  }
  if (hours + minutes + seconds === 0) {
    return "-:--/km";
  }

  const time_sum = hours * 3600 + minutes * 60 + seconds;
  const pace_sec = Math.round(time_sum / distance_km);
  const pace_min = Math.floor(pace_sec / 60);
  let pace_remainder = pace_sec % 60;
  if (pace_remainder < 10) {
    pace_remainder = "0" + pace_remainder;
  }
  return `${pace_min}:${pace_remainder}/km`;
}
//update function for event listener

function update() {
  const setHours = +getHours.value;
  const setMinutes = +getMinutes.value;
  const setSeconds = +getSeconds.value;
  const setDistance = +getDistance.value;
  return (paceOutput.textContent = pace(
    setHours,
    setMinutes,
    setSeconds,
    setDistance,
  ));
}

//function radio writing in distance field
function readevent(event) {
  getDistance.value = event.target.value;
  update();
}
//function updating radios based on getDistance input
function upadteradios() {
  const container = document.querySelectorAll("input[name='distanz-input']");
  container.forEach((radio) => {
    if (radio.value === getDistance.value) {
      radio.checked = true;
    } else {
      radio.checked = false;
    }
  });
}

//event listener distance radio
getDistance_radio_5k.addEventListener("click", readevent);
getDistance_radio_10k.addEventListener("click", readevent);
getDistance_radio_half.addEventListener("click", readevent);
getDistance_radio_marathon.addEventListener("click", readevent);
getDistance.addEventListener("input", upadteradios);

//event listener of the inputs

getHours.addEventListener("input", update);
getMinutes.addEventListener("input", update);
getSeconds.addEventListener("input", update);
getDistance.addEventListener("input", update);

update();

/*
const paceOutput = document.getElementById("pace-output");
paceOutput.textContent = pace(getHours,getMinutes,getSeconds,getDistance);
*/
