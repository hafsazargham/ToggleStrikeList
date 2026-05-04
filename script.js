let ul = document.querySelector(".list");
ul.addEventListener("click", function(dets){
  dets.target.classList.toggle("lt");
});