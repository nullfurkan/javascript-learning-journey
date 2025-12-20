document.getElementById("checkBtn").addEventListener("click", function () {
  let vip = document.getElementById("vip").value === "true";
  let age = parseInt(document.getElementById("age").value);
  let height = parseInt(document.getElementById("height").value);
  let adult = document.getElementById("adult").value === "true";
  let weekday = document.getElementById("weekday").value;
  const dataDiv = document.getElementById("data");
  if (!vip) {
    if(age >=12 && age <= 15)
    {
      if(adult)
      {
        if(height<160)
        {
          dataDiv.classList.remove("error","success");
          dataDiv.textContent = "Not tall enough for skydrop";
          dataDiv.classList.add("error");
        }
        else
        {
          dataDiv.classList.remove("error","success");
          dataDiv.textContent = "allowed with adult escort";
          dataDiv.classList.add("success");
        }
      }
      else
      {
        dataDiv.classList.remove("error","success");
        dataDiv.textContent = "You need an adult escort for this ride";
        dataDiv.classList.add("error");
      }

    }
    else if (age<12)
    {
      dataDiv.classList.remove("error","success");
      dataDiv.textContent = "too young for skydrop";
      dataDiv.classList.add("error");
    }
    else if (age>15)
    {
      if(!(height<160))
      {
        if(weekday ==="Saturday" || weekday === "Sunday")
          {
            if(age>=16 && age <=18)
            {
              dataDiv.classList.remove("error","success");
              dataDiv.textContent = "weekend teen limit: allowed only once per day";
              dataDiv.classList.add("success");
            }
            else if(age>=19)
            {
              dataDiv.classList.remove("error","success");
              dataDiv.textContent = "standard access granted";
              dataDiv.classList.add("success");
            }
          }
          else
          {
            dataDiv.classList.remove("error","success");
            dataDiv.textContent = "Mid-week standard access granted";
            dataDiv.classList.add("success");
            console.log(weekday)
          }
      }
      else
      {
        dataDiv.classList.remove("error","success");
        dataDiv.textContent = "Not tall enough for skydrop";
        dataDiv.classList.add("error");
      }
    }
    else
    {
      dataDiv.classList.remove("error","success");
      dataDiv.textContent = "standard access granted";
      dataDiv.classList.add("success");
    }

  } else {
    dataDiv.classList.remove("error","success");
    dataDiv.textContent = "✅ Unlimited access";
    dataDiv.classList.add("success");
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
