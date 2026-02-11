//& name ,age,phoneNumber,address,gender,rollenumber batch,fees,document, email,bod,

import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    phoneNumber: {
      type: Number,
      required: true,
      min: 10,
      max: 10,
      unique: true,
      index: true,
    },
    address: [
      {
        state: {
          type: String,
          required: true,
        },
        city: {
          type: String,
          required: true,
        },
        pincode: {
          type: Number,
          required: true,
          min: 6,
          max: 6,
        },
      },
    ],
    gender: {
      type: String,
      required: true,
    },
    rollNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", StudentSchema);
