// Dark Mode
function darkMode(){
  document.body.classList.toggle("dark");
}

// Notification Alert
function notify(){
  alert("🌱 Soil moisture low! Water your crops!");
}

// Live Soil Moisture Data
setInterval(()=>{
  document.getElementById("moisture").innerHTML = Math.floor(Math.random()*100);
},2000);

// Weather Data (mock)
setInterval(()=>{
  document.getElementById("temp").innerHTML = 25 + Math.floor(Math.random()*5);
  document.getElementById("humidity").innerHTML = 50 + Math.floor(Math.random()*20);
},5000);

// AI Crop Suggestion (dynamic)
const crops = ["Rice", "Wheat", "Corn", "Soybean", "Barley"];
setInterval(()=>{
  const rand = crops[Math.floor(Math.random()*crops.length)];
  document.getElementById("crop-suggestion").innerHTML = "Suggested: " + rand;
},7000);