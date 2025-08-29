# 🚀 Bajaj Full Stack Challenge

A full-stack web application built for the **Bajaj Finserv Full-Stack Challenge**.  
It takes user details and a data array as input, processes them via a Node.js backend, and returns structured results including numbers, alphabets, special characters, and a custom concatenated string.

---
## 📸 Demo

1. 📍  https://bajaj-full-stack-challenge-mngy.vercel.app/ (Frontend) 
2. ⚙️  https://bajaj-full-stack-challenge-2.onrender.com (Backend)

---

## 🌐 Live Preview
<img width="1200" height="565" alt="image" src="https://github.com/user-attachments/assets/f36586b6-61af-4918-9256-be1879802e56" />
<img width="1201" height="618" alt="image" src="https://github.com/user-attachments/assets/59cae31b-75f2-4923-b2c0-2b280fcba93d" />

---

## ✨ Features

- 📌 User form with inputs: Full Name, Date of Birth, Email, Roll Number, and Data Array.  
- 📤 Sends data to backend API (`/bfhl`) using Axios.  
- 🔄 Backend processes the array:
  - Separates **odd numbers**, **even numbers**, **alphabets**, and **special characters**.  
  - Calculates **sum of numbers**.  
  - Generates a **reverse alternating-caps concatenated string** from alphabets.  
- 🆔 Creates a unique **User ID** based on name and DOB (`name_ddmmyyyy`).  
- 📊 Clean, responsive UI using TailwindCSS with sections for each response category.  
- ⚠️ Handles loading state and error messages gracefully.  

---

## 🛠️ Technologies Used

**Frontend**  
- React (Vite)  
- Tailwind CSS  
- Axios  

**Backend**  
- Node.js  
- Express.js  
- CORS  

## 📂 Project Structure
Bajaj-Full-Stack-Challenge/
├── client/ # React frontend
│ ├── App.jsx
│ ├── index.html
│ └── ...
├── server/ # Express backend
│ ├── index.js
│ └── ...

## ⚙️ How It Works

1. User fills in form details and provides a comma-separated array.  
   Example: a, 1, 334, 4, R, $  

2. Backend (/bfhl) processes:
   - Numbers → separated into odd/even & summed.  
   - Alphabets → converted to uppercase, reversed, and styled alternating caps.  
   - Special characters → collected separately.  
   - User ID generated (john_doe_25091999).  

3. Response is returned as JSON and displayed on the frontend.  

---
