const correctName = "fitriana";

const message = `Di hari istimewa ini, aku ingin kamu tahu betapa berharganya dirimu. 
Bukan hanya karena bertambah usia, tetapi karena semua kebaikan dan kekuatan yang ada dalam dirimu.
Semoga setiap langkahmu dipenuhi kebahagiaan, cinta yang tulus, dan impian yang perlahan menjadi nyata. 
Semoga hal-hal baik selalu menyertaimu, dan kamu semakin yakin pada dirimu sendiri✨`;

function checkLogin() {
  const input = document.getElementById("password").value.toLowerCase();
  const errorText = document.getElementById("error");
  const music = document.getElementById("music");

  if (input === correctName) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("birthdayBox").classList.remove("hidden");

    music.play(); // langsung play lagu
    typeWriter(); // animasi ketik
  } else {
    errorText.innerText = "Hmm... itu bukan namamu";
  }
}

/* TYPEWRITER EFFECT MULTILINE */
function typeWriter() {
  let i = 0;
  const speed = 40;
  const textElement = document.getElementById("typedText");
  textElement.innerHTML = "";

  function typing() {
    if (i < message.length) {
      textElement.innerHTML +=
        message.charAt(i) === "\n" ? "<br>" : message.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}
