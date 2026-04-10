let s = 0;

function resp(c) {
  if (c) {
    alert("Acertou!");
    s++;
  } else {
    alert("Errou!");
  }

  document.getElementById("s").innerText = s;
}