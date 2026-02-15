import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import type { NextFunction } from "express";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    select: false
  },
  rateLimit: {
    type: Number,
    default: 0
  },
  lastCommits: [
    {
      type: Date,
    }
  ]
}, { timestamps: true })

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash((this as any).password, 10);
})

const User = mongoose.model("user", userSchema)

export default User