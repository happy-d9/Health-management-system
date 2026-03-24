const jwt = require('jsonwebtoken');
const User = require('../model/user');

const Doctor = require('../model/doctor');
// exports.register = async (req, res) => {
//   const { name, email, password, role, phone } = req.body;
//   try {
//     let user = await User.findOne({ email });
//     if (user) return res.status(400).json({ msg: 'User already exists' });

//     user = new User({ name, email, password, role, phone });
//     await user.save();

//    const payload = { id: user.id };
//     const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

//     res.json({
//       token,
//       user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone }
//     });
//   } catch (err) {
//     console.error('Register error', err);
//     res.status(500).send('Server error');
//   }
// };

// exports.login = async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

//     // Compare plain password directly
//     if (user.password !== password) return res.status(400).json({ msg: 'Invalid credentials' });

//     const payload = { id: user.id };
//     const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

//     res.json({
//       token,
//       user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone }
//     });
//   } catch (err) {
//     console.error('Login error', err);
//     res.status(500).send('Server error');
//   }
// };
exports.register = async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: "User already exists" });
    }

    user = new User({ name, email, password, role, phone });
    await user.save();

    // ✅ INCLUDE ROLE IN TOKEN
    const payload = {
      id: user._id,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).send("Server error");
  }
};

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ msg: "Invalid credentials" });
//     }

//     const isMatch = await user.matchPassword(password);
//     if (!isMatch) {
//       return res.status(400).json({ msg: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     let doctor = null;
//     let patient = null;

//     // ✅ FETCH ROLE SPECIFIC DATA
//     if (user.role === "doctor") {
//       doctor = await Doctor.findOne({ user: user._id });
//     }

//     if (user.role === "patient") {
//       patient = await Patient.findOne({ user: user._id });
//     }

//     res.json({
//       token,
//       user,
//       doctor,   
//       patient,  
//     });
//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ msg: "Email & password required" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ msg: "Invalid credentials" });

    // plain password check (as per your requirement)
    if (user.password !== password)
      return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    let doctor = null;
    let patient = null;

    if (user.role === "doctor") {
      doctor = await User.findOne({ user: user._id });
    }

    if (user.role === "patient") {
      patient = await User.findOne({ user: user._id });
    }

    res.json({
      token,
      user,
      doctor,
      patient,
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
};