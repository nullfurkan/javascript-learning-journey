function run() {
  let limit = Number(document.getElementById("limit").value);
  let html = "";
  let htmlcift = "";
  let asal = "";
  let karekok = "";
  let i = 0;
  let tek_sayi_toplam = 0;
  let cift_sayi_toplam = 0;
  let asal_sayi_toplam = 0;

  function isPrime(n) {
    if (n < 2) return false;
    for (let x = 2; x <= Math.sqrt(n); x++) {
      if (n % x === 0) return false;
    }
    return true;
  }

  do {
    if (i % 2 !== 0) {
      html += `${i}<br>`;
      tek_sayi_toplam += i;
    } else {
      htmlcift += `${i}<br>`;
      cift_sayi_toplam += i;
    }

    if (isPrime(i)) {
      asal += `${i}<br>`;
      karekok += `${i} ➜ √${Math.sqrt(i).toFixed(2)}<br>`;

      asal_sayi_toplam += i;
    }

    i++;
  } while (i < limit);

  document.getElementById("preview-one").innerHTML = html;
  document.getElementById("preview-total").textContent =
    `Toplamı: ` + tek_sayi_toplam;
  document.getElementById("preview-two").innerHTML = htmlcift;
  document.getElementById("preview-two-total").textContent =
    `Toplamı: ` + cift_sayi_toplam;
  document.getElementById("preview-three").innerHTML = asal;
  document.getElementById("preview-three-total").textContent =
    `Toplamı: ` + asal_sayi_toplam;
  document.getElementById("preview-four").innerHTML = karekok;
}
document.getElementById("limit").addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    run();
  }
});


const c = document.getElementById("c");
const ctx = c.getContext("2d");

function rs() {
  c.width = innerWidth;
  c.height = innerHeight;
}
rs();
addEventListener("resize", rs);

let mx = 0;
addEventListener("mousemove", (e) => {
  mx = e.clientX;
});

let layers = [
  { c: 180, s: 1, pts: [] },
  { c: 140, s: 2, pts: [] },
  { c: 100, s: 4, pts: [] },
];

layers.forEach((l) => {
  l.pts = [...Array(l.c)].map((_) => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
  }));
});

function tick() {
  ctx.clearRect(0, 0, c.width, c.height);
  layers.forEach((l, i) => {
    ctx.fillStyle = "rgba(255,255,255," + (0.3 + i * 0.22) + ")";
    l.pts.forEach((p) => {
      let dx = l.s * 0.06;
      let m = (mx / innerWidth - 0.5) * l.s * 1.2;
      p.x += dx + m;
      if (p.x > c.width) p.x = 0;
      if (p.x < 0) p.x = c.width;
      ctx.beginPath();
      ctx.arc(p.x, p.y, l.s * 0.27, 0, Math.PI * 2);
      ctx.fill();
    });
  });
  requestAnimationFrame(tick);
}
tick();
