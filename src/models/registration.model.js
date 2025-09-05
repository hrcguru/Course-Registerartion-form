import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, unique: true },
    phone: { type: String },
    dateOfBirth: { type: Date, required: true },
    currentEducationLevel: {
      type: String,
      enum: ["High School", "Bachelor's", "Master's", "PhD"],
      required: true
    },
    fieldOfStudy: { type: String, required: true },
    yearsOfExperience: { type: Number, min: 0, max: 20, required: true },
    preferredLearningMode: {
      type: String,
      enum: ["Online", "Offline", "Hybrid"],
      required: true
    },
    courseCategories: [{ type: String }],
    preferredSchedule: {
      type: String,
      enum: ["Weekdays", "Weekends", "Flexible"]
    },
    programmingExperienceLevel: { type: Number, min: 1, max: 10 },
    specialRequirements: { type: String },
    preferredContactMethod: {
      type: String,
      enum: ["Email", "Phone", "SMS"]
    },
    agreedToTerms: { type: Boolean, required: true },
    wantsNewsletter: { type: Boolean, default: false },
    profilePicturePath: { type: String },
    otherFilePath: { type: String }
  },
  { timestamps: true }
);

const Registration = mongoose.model("Registration", registrationSchema);

// ✅ Default export
export default Registration;
