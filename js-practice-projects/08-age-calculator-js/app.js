document.addEventListener("DOMContentLoaded", () => {
    const hesaplaBtn = document.getElementById("hesapla");
    const yearsInput = document.getElementById("years");
    const yearsInfo = document.getElementById("yearsinfo");

    hesaplaBtn.addEventListener("click", () => {
      const dogumTarihi = yearsInput.value;

      if (!dogumTarihi) {
        yearsInfo.textContent = "⚠️ Lütfen doğum tarihinizi giriniz.";
        yearsInfo.style.color = "red";
        return;
      }

      const today = new Date();
      const birthDate = new Date(dogumTarihi);

      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();

      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
      }

      const nextBirthday = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
      );

      if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
      }

      const diffTime = nextBirthday - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      const remainingMonths = Math.floor(diffDays / 30.44);
      const remainingDays = Math.round(diffDays % 30.44);

      yearsInfo.style.color = "green";
      yearsInfo.textContent = `🎉 ${birthDate.toLocaleDateString()} doğumlusunuz, ${age} yaşındasınız. 
      ${
        remainingMonths > 0 || remainingDays > 0
          ? `${remainingMonths > 0 ? remainingMonths + " ay " : ""}${
              remainingDays > 0 ? remainingDays + " gün " : ""
            }sonra ${age + 1} yaşına gireceksiniz.`
          : `Bugün ${age + 1} yaşına girdiniz! 🎂`
      }`;
      
    });
  });