let h1 = document.querySelector("h1");
let inc = document.querySelector("#inc");
let de = document.querySelector("#dec");

let a = 0;

inc.addEventListener("click", function () {
  a++;
  h1.innerHTML = a;
});

de.addEventListener("click", function () {
  a--;
  h1.innerHTML = a;
});
