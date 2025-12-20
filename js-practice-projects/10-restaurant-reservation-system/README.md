{"variant":"standard","title":"Restaurant Reservation System – README.md","id":"90417"}
# Restaurant Reservation System

A simple restaurant reservation application built with Vanilla JavaScript.  
The system checks user eligibility based on **age, membership level, seat type, and weekday** before confirming the reservation.

## 🚀 Features

- Membership system: Basic, Gold, Platinum, VIP
- Age & adult accompaniment validation
- Seat restriction based on membership level
- Dynamic UI feedback (warning, error, success)
- Reservation summary screen
- Reset & create new reservation
- Clean and user-friendly interface

## 🧠 Logic Rules

- If the user is **under 12** → Reservation denied
- If the user is **12–17** and **not with an adult** → Reservation denied
- Seat access depends on membership:
  - **Basic** → Regular
  - **Gold** → Regular, Window
  - **Platinum** → Regular, Window, Terrace
  - **VIP** → VIP Room (no restrictions)
- All fields must be filled before submitting

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (DOM & Logic)

## ▶️ How to Run

1. Clone or download the project
2. Open `index.html` in your browser
3. Fill in the reservation form
4. Click **Rezervasyon Yap**

## 📁 Project Structure

```text
/restaurant-reservation
│
├── index.html
├── style.css
└── restaurant.js
```

---

Created as a JavaScript practice project 💡
