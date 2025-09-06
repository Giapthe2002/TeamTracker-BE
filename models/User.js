const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, require: true },
    email: { type: String, require: true, uinque: true },
    password: { type: String, require: true },
    profileImageUrl: { type: String, default: null },
    role: { type: String, enum: ["admin", "member"], default: "member" }, // Role base access
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
