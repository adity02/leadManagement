const Lead = require ("../models/Lead");


exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const lead = await Lead.create({ name, email, phone, message });
    res.status(201).json(lead);
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      res.status(400).json({ message: "Email already exists" });
    } else {
      res.status(500).json({ message: "Server Error" });
    }
  }
};


exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
