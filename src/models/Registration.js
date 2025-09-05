import mongoose from "mongoose";


const RegistrationSchema = new mongoose.Schema(
{
fullName: { type: String, required: true, trim: true },
email: { type: String, required: true, trim: true, lowercase: true, index: true },
phone: { type: String },
dateOfBirth: { type: Date },


profilePicturePath: { type: String },
otherFilePath: { type: String },


currentEducationLevel: { type: String, enum: ["High School", "Bachelor's", "Master's", "PhD"] },
fieldOfStudy: { type: String },
yearsOfExperience: { type: Number, min: 0, max: 20 },


preferredLearningMode: { type: String, enum: ["Online", "Offline", "Hybrid"] },
courseCategories: [{ type: String }],
preferredSchedule: { type: String, enum: ["Weekdays", "Weekends", "Flexible"] },


programmingExperienceLevel: { type: Number, min: 1, max: 10 },
specialRequirements: { type: String },
preferredContactMethod: { type: String, enum: ["Email", "Phone", "SMS"] },


agreedToTerms: { type: Boolean, default: false },
wantsNewsletter: { type: Boolean, default: false }
},
{ timestamps: true }
);


export default mongoose.model("Registration", RegistrationSchema);