console.log("Welcome to karkaaran")
function toggleText() {
  var dots = document.getElementById("dots");
  var moreText = document.getElementById("more");
  var btnText = document.getElementById("toggleBtn");

  if (dots.style.display === "none") {
    // Show less
    dots.style.display = "inline";
    btnText.innerHTML = "View More";
    moreText.style.display = "none";
  } else {
    // View more
    dots.style.display = "none";
    btnText.innerHTML = "View Less";
    moreText.style.display = "inline";
  }
}
