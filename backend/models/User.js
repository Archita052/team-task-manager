const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },

  email: {
    type: String,
    unique: true,
  },

  password: {
    type: String,
  },

  role: {
    type: String,
    enum: ["admin", "member"],
    default: "member",
  },
});

module.exports = mongoose.model("User", userSchema);