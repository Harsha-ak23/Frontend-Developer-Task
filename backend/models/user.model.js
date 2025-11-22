import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    userType: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
    profileImg: {
      type: String,
      default:
        "https://imgs.search.brave.com/OLipHLgA-10j8HzuLdO95KRd9ONXVEHttOCsEL7JC4w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTIv/NzU1Lzk4MS9zbWFs/bC9hLW1hbi1wcm9m/aWxlLWF2YXRhci1p/Y29uLXdpdGgtYS13/aGl0ZS1iYWNrZ3Jv/dW5kLWZyZWUtdmVj/dG9yLmpwZw",
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
    },
    posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
