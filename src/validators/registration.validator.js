import Joi from "joi";

export const registrationSchema = Joi.object({
  fullName: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9+\- ]{7,15}$/).optional(),
  dateOfBirth: Joi.date().less("now").required(),
  currentEducationLevel: Joi.string()
    .valid("High School", "Bachelor's", "Master's", "PhD")
    .required(),
  fieldOfStudy: Joi.string().required(),
  yearsOfExperience: Joi.number().min(0).max(20).required(),
  preferredLearningMode: Joi.string()
    .valid("Online", "Offline", "Hybrid")
    .required(),
  courseCategories: Joi.alternatives()
    .try(Joi.array().items(Joi.string()), Joi.string())
    .optional(),
  preferredSchedule: Joi.string()
    .valid("Weekdays", "Weekends", "Flexible")
    .optional(),
  programmingExperienceLevel: Joi.number().min(1).max(10).optional(),
  specialRequirements: Joi.string().allow("", null).optional(),
  preferredContactMethod: Joi.string()
    .valid("Email", "Phone", "SMS")
    .optional(),
  agreedToTerms: Joi.alternatives().try(Joi.boolean(), Joi.string()).required(),
  wantsNewsletter: Joi.alternatives()
    .try(Joi.boolean(), Joi.string())
    .optional(),
});
