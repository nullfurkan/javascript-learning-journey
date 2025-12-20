document.getElementById("checkBtn").addEventListener("click", function () {
  let vip = document.getElementById("vip").value === "true";
  let age = parseInt(document.getElementById("age").value);
  let height = parseInt(document.getElementById("height").value);
  let adult = document.getElementById("adult").value === "true";
  let weekday = document.getElementById("weekday").value;
  const weekend = ["Saturday","Sunday"];
  const dataDiv = document.getElementById("data");

  function output(msg, type){
    dataDiv.classList.remove("error","success");
    dataDiv.textContent=msg;
    dataDiv.classList.add(type);
  }

  if (!vip) {
    if(age >=12 && age <= 15)
    {
      if(!adult) return output("you need an adult escort for this ride", "error");
      if(height<160) return output("not tall enough for skydrop", "error");
      return output("allowed with adult escort", "success");
    }
    else if (age<12)
    {
      output("too young for skydrop", "error");
      return;
    }
    else if (age>15)
    {
      if(height>=160)
      {
        if(weekend.includes(weekday))
          {
            if(age>=16 && age <=18)
            {
              output("weekend teen limit: allowed only once per day", "success");
            }
            else if(age>=19)
            {
              output("standard access granted", "success");
            }
            return;
          }
          else
          {
            output("standard access granted", "success");
          }
          return;
      }
      else
      {
        output("not tall enough for skydrop", "error");
        return;
      }
    }
    else
    {
      output("standard access granted", "success");
      return;
    }

  } else {
    output("VIP — unlimited access", "success");
    return;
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
