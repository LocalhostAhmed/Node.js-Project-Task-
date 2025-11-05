// models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  resetPasswordToken: String,
  resetPasswordExpires: Date,
}, { timestamps: true });

// Hash password before save if modified
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Generate reset token (not stored as plain token)
userSchema.methods.createPasswordResetToken = function() {
  // token sent to user
  const resetToken = crypto.randomBytes(32).toString("hex");

  // store hashed token in db for safety
  this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  // expire in 1 hour
  this.resetPasswordExpires = Date.now() + 60 * 60 * 1000;
  return resetToken;
};

module.exports = mongoose.model("User", userSchema);
