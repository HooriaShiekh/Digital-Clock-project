function updateClock() {

 
const tickSound = new Audio('./sound.mp3');


tickSound.play().catch(e => {
  
    console.log("Sound blocked until user interacts with page");
});

  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12; 

  const hoursStr = hours < 10 ? "0" + hours : hours;
  const minutesStr = minutes < 10 ? "0" + minutes : minutes;
  const secondsStr = seconds < 10 ? "0" + seconds : seconds;

  document.querySelector(".hours").textContent = hoursStr;
  document.querySelector(".minutes").textContent = minutesStr;
  document.querySelector(".seconds").textContent = secondsStr;
  document.querySelector(".period").textContent = period;


  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const dateNum = now.getDate();
  const year = now.getFullYear();

  document.querySelector(".date").textContent = `${dayName}, ${dateNum} ${monthName} ${year}`;
}

// Run clock every second
setInterval(updateClock, 1000);
updateClock();
