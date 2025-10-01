const legends = new Map([
  ["Ash", "img/ash.jpg"],
  ["Ballistic", "img/ballistic.jpg"],
  ["Bangalore", "img/bangalore.jpg"],
  ["Bloodhound", "img/bloodhound.jpg"],
  ["Catalyst", "img/catalyst.jpg"],
  ["Caustic", "img/caustic.jpg"],
  ["Conduit", "img/conduit.jpg"],
  ["Crypto", "img/crypto.jpg"],
  ["Fuse", "img/fuse.jpg"],
  ["Gibraltar", "img/gibraltar.jpg"],
  ["Horizon", "img/horizon.jpg"],
  ["Lifeline", "img/lifeline.jpg"],
  ["Loba", "img/loba.jpg"],
  ["Mad Maggie", "img/maggie.jpg"],
  ["Mirage", "img/mirage.jpg"],
  ["Newcastle", "img/newcastle.jpg"],
  ["Octane", "img/octane.jpg"],
  ["Pathfinder", "img/pathfinder.jpg"],
  ["Rampart", "img/rampart.jpg"],
  ["Revenant", "img/revenant.jpg"],
  ["Seer", "img/seer.jpg"],
  ["Sparrow", "img/sparrow.jpg"],
  ["Valkyrie", "img/valkyrie.jpg"],
  ["Vantage", "img/vantage.jpg"],
  ["Wattson", "img/wattson.jpg"],
  ["Wraith", "img/wraith.jpg"],
  ["Alter", "img/alter.webp"]
]);

const btn = document.getElementById("btn1");

btn.addEventListener("click", function randomChar(){
const keys = Array.from(legends.keys());
let indexOfName = Math.floor(Math.random() * keys.length);
let getName = keys[indexOfName];
resultName.textContent = getName;
const img  = legends.get(getName);
resultNameImg.src = img;

});