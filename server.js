const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Users data file
const USERS_FILE = path.join(__dirname, 'users.json');

// Ensure users.json exists
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}

app.use(cors());
app.use(express.json());

// Serve static files from parent folder
app.use(express.static(path.join(__dirname, '..')));

// Load users
function loadUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Save users
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Login or Register API
app.post('/api/login-or-register', (req, res) => {
  const { fullname, phone } = req.body;

  if (!phone || !/^01[3-9][0-9]{8}$/.test(phone)) {
    return res.json({ success: false, message: 'সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)।' });
  }

  const users = loadUsers();
  const existingUser = users.find(u => u.phone === phone);

  if (existingUser) {
    // Existing user - login without name
    return res.json({
      success: true,
      message: 'লগইন সফল হয়েছে।',
      user: { phone: existingUser.phone, fullname: existingUser.fullname },
      isNew: false
    });
  } else {
    // New user - require name
    if (!fullname || fullname.trim().length < 2) {
      return res.json({ success: false, message: 'নতুন ব্যবহারকারীর জন্য নাম লিখুন।' });
    }

    const newUser = {
      fullname: fullname.trim(),
      phone: phone,
      registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    return res.json({
      success: true,
      message: 'রেজিস্ট্রেশন সফল হয়েছে।',
      user: { phone: newUser.phone, fullname: newUser.fullname },
      isNew: true
    });
  }
});

// Optional: Get all users (for admin)
app.get('/api/users', (req, res) => {
  const users = loadUsers();
  res.json({ success: true, users });
});

app.listen(PORT, () => {
  console.log(`Salman Hotspots server running on http://localhost:${PORT}`);
  console.log(`Open http://localhost:${PORT}/index.html`);
});
