function run() {
  let limit = Number(document.getElementById("limit").value);
  let sayilar="";
  let terssayilar="";
  let htmltek = "";
  let htmlcift = "";
  let asal = "";

  let tek_sayi_toplam = 0;
  let cift_sayi_toplam = 0;
  let asal_sayi_toplam = 0;

function isPrime(n)
{
  if(n < 2) return false;
  for(x = 2; x <= Math.sqrt(n); x++)
  {
    if(n % x ===0) return false;
  }
  return true;
}
function shortNumber(n) {
  let units = ["", "K", "M", "B", "T"]; // bin – milyon – milyar – trilyon
  let order = Math.floor(Math.log10(n) / 3);
  let abbrev = units[order];
  let scaled = n / Math.pow(1000, order);
  return scaled.toFixed(2) + abbrev;
}

  for (let i = 0; i <= limit; i++) {
    if (i % 2 !== 0) {
      htmltek += `${i} <br>`;
      tek_sayi_toplam+=i;
    } else {
      htmlcift += `${i} <br>`;
      cift_sayi_toplam +=i;
    }
    if (isPrime(i))
    {
      asal+=`${i} <br>`;
      asal_sayi_toplam +=i;
    }
    sayilar+= `${i + " "}`;
    terssayilar+= `${limit - i} `;
  }
  document.getElementById("full-numbers").innerHTML = sayilar;
  document.getElementById("full-numbers-reverse").innerHTML = terssayilar;
  document.getElementById("preview-one").innerHTML = htmltek;
  document.getElementById("preview-one-total").textContent =`Toplamı : `+ shortNumber(tek_sayi_toplam);
  document.getElementById("preview-two").innerHTML = htmlcift;
  document.getElementById("preview-two-total").textContent =`Toplamı : `+ shortNumber(cift_sayi_toplam);
  document.getElementById("preview-three").innerHTML = asal;
  document.getElementById("preview-three-total").textContent =`Toplamı : `+ shortNumber(asal_sayi_toplam);


}
document.getElementById("limit").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    run();
  }
});

