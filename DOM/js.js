c = 0;

document.getElementById("inventory").onclick = () => {
  document.getElementById("inventory1").classList.remove("hidden");
  document.getElementById("characteristics1").classList.add("hidden");
};

document.getElementById("characteristics").onclick = () => {
  document.getElementById("characteristics1").classList.remove("hidden");
  document.getElementById("inventory1").classList.add("hidden");
};

document.getElementById("task").onclick = () => {
  c += 10;
  document.getElementById("experience").textContent = c;
};

document.getElementById("quest").onclick = () => {
  document.getElementById("quest1").classList.remove("hidden");
};

document.getElementById("close").onclick = () => {
  document.getElementById("quest1").classList.add("hidden");
};

const name1 = document.getElementById("name");
const card1 = document.getElementById("card");
const val = document.getElementById("select");
val.addEventListener("change", () => {
    if (val.value == "warrior") {
        name1.textContent = "Чудище";
        card1.style.backgroundColor = "rgb(189, 119, 119)"; 
    }
    else if (val.value == "mage") {
        name1.textContent = "Колдун";
        card1.style.backgroundColor = "rgb(112, 181, 212)"; 
    }
    else if (val.value == "rogue") {
        name1.textContent = "Охотник";
        card1.style.backgroundColor = "rgb(128, 210, 104)"; 
    }
});

