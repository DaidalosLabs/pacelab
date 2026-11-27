const hours = 0;
const minutes = 25;
const seconds = 0;
const distance_km = 5;

let time_sum_sec = hours*3600 + minutes*60 + seconds;

let pace_sec = time_sum_sec/distance_km;

let pace_min = Math.floor(pace_sec/60);
let pace_remainder = pace_sec%60;


if  (pace_remainder < 10){
  pace_remainder="0"+pace_remainder 
}
else {
  pace_remainder
}

console.log(time_sum_sec)
console.log("Deine Pace: ",pace_min, pace_remainder)

