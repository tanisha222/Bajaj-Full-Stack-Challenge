import express from "express";
import cors from "cors";

const app = express();

// Allow frontend requests from React (port 5173)
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// ✅ POST route
app.post("/bfhl", (req, res) => {
  try {
    const { full_name, dob, email, roll_number, data } = req.body;

    // --- Generate user_id ---
    // Convert name to lowercase, replace spaces with underscores
    const formattedName = full_name.trim().toLowerCase().replace(/\s+/g, "_");

    // Format dob (input yyyy-mm-dd OR yyyymmdd) → ddmmyyyy
    let formattedDob = "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
      // yyyy-mm-dd → ddmmyyyy
      const [year, month, day] = dob.split("-");
      formattedDob = `${day}${month}${year}`;
    } else if (/^\d{8}$/.test(dob)) {
      // yyyymmdd → ddmmyyyy
      const year = dob.substring(0, 4);
      const month = dob.substring(4, 6);
      const day = dob.substring(6, 8);
      formattedDob = `${day}${month}${year}`;
    } else {
      formattedDob = dob; // fallback (if already in correct format)
    }

    const user_id = `${formattedName}_${formattedDob}`;

    // --- Process data array ---
    let even_numbers = [];
    let odd_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    (data || []).forEach(item => {
      if (!isNaN(item)) {
        let num = parseInt(item);
        sum += num;
        num % 2 === 0
          ? even_numbers.push(item.toString())
          : odd_numbers.push(item.toString());
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    });

    // Reverse + alternating caps for alphabets
    let concat_string = alphabets
      .join("")
      .split("")
      .reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    // --- Send response ---
    res.status(200).json({
      is_success: true,
      user_id,
      email,
      roll_number,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });

  } catch (err) {
    res.status(500).json({ is_success: false, error: err.message });
  }
});

// ✅ Start server
app.listen(3000, () => console.log("🚀 Server running on port 3000"));
