const getHours = +document.getElementById("zeit-stunde").value;
const getMinutes = +document.getElementById("zeit-minute").value;
const getSeconds = +document.getElementById("zeit-sekunde").value;
const getDistance = +document.getElementById("distanz").value;
/*
getHours.addEventListener ("input", () => {
 getHours.innerText = ${getHours.value}
});
*/



// Function calculates the sum of the whole time in seconds

function pace (hours, minutes, seconds,distance_km) 
{
if (distance_km <= 0) {
  return "Bitte Distanz eingeben"
}
const time_sum =  
    hours*3600 + 
    minutes*60 + 
    seconds;
const pace_sec = 
    Math.round(time_sum/distance_km);
const pace_min = 
    Math.floor(pace_sec/60);
let pace_remainder = pace_sec%60;
if  (pace_remainder < 10){
   pace_remainder = "0" + pace_remainder 

}
return `Deine Pace ist: ${pace_min}:${pace_remainder}/km`;
  
}
const paceOutput = document.getElementById("pace-output");
paceOutput.textContent = pace(getHours,getMinutes,getSeconds,getDistance);




