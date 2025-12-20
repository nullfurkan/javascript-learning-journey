document.getElementById("checkBtn").addEventListener("click", function () {
  let reservation_name = document.getElementById("name").value;
  let reservation_membership = document.getElementById("membership").value;
  let reservation_age = document.getElementById("age").value;
  let reservation_adult = document.getElementById("adult").value === "true";
  let reservation_seatType = document.getElementById("seatType").value;
  let reservation_weekday = document.getElementById("weekday").value;
  let info = document.getElementById("warn");
  const data = document.getElementById("data");

  function output(msg, type) {
    info.classList.remove("error", "warn", "success");
    info.textContent = msg;
    info.classList.add(type);
  }
  function printdata()
  {
    setTimeout(() => {
      data.style.display = "flex";
      document.getElementById("out_name").textContent = reservation_name;
      document.getElementById("out_membership").textContent = reservation_membership;
      document.getElementById("out_age").textContent = reservation_age;
      document.getElementById("out_adult").textContent = reservation_adult ? "Evet" : "Hayır";
      document.getElementById("out_seat").textContent = reservation_seatType;
      document.getElementById("out_weekday").textContent = reservation_weekday;
    }, 1200);
    document.getElementById("tryButton").addEventListener("click", function () {
      data.style.display="none";
      info.classList.remove("error", "warn", "success");
      info.textContent ="";
      document.getElementById("name").value = "";
      document.getElementById("membership").value = "basic";
      document.getElementById("age").value = "";
      document.getElementById("adult").value = "false";
      document.getElementById("seatType").value = "regular";
      document.getElementById("weekday").value = "";
    });
  }
  const fields = [
    reservation_name.trim(),
    reservation_membership.trim(),
    String(reservation_age).trim(),
    String(reservation_adult).trim(),
    reservation_seatType.trim(),
    reservation_weekday.trim()
  ];
  if (fields.includes("")) {
    output("Tüm alanları Doldurun", "warn");
    setTimeout(() => {
      info.classList.remove("error", "warn", "success");
      info.textContent="";
    }, 2000);
    return;
  }
  if(reservation_membership !== "vip")
  {
    if (reservation_age < 12) {
      output("Rezervasyon için yaşınız küçük", "error");
      return;
    }
    
    if (reservation_age >= 12 && reservation_age <= 17 && !reservation_adult) {
      output("Yanınızda yetişkin olmadan rezervasyon alamazsınız.", "warn");
      return;
    }
    const seatPermissions = {
      basic: ["regular"],
      gold: ["regular", "window"],
      platinum: ["regular", "window", "terrace"],
      vip: ["vip-room"]
    };
    const allowedSeats = seatPermissions[reservation_membership];
    if (!allowedSeats.includes(reservation_seatType)) {
      let requiredLevel = Object.keys(seatPermissions).find(level =>
        seatPermissions[level].includes(reservation_seatType)
      );
    
      if (!requiredLevel) requiredLevel = "Üst Kademe";
    
      output(
        `Bu koltuk tipi sadece ${requiredLevel.toUpperCase()} Kartı olan üyelerde mevcut.`,
        "warn"
      );
      return;
    }
    output("Rezervasyon Alındı", "success");
    setTimeout(() => {
      printdata();
    }, 1200);
    
  }
  else {
    output("Rezervasyon Alındı", "success");
    printdata();
  }
});
