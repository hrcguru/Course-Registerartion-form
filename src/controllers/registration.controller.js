import Registration from "../models/registration.model.js";
import { registrationSchema } from "../validators/registration.validator.js";

// ✅ Submit Registration
export async function submitRegistration(req, res) {
  try {
    const body = { ...req.body };

    // Normalize checkbox/radio values coming as strings
    body.agreedToTerms =
      body.agreedToTerms === true ||
      body.agreedToTerms === "on" ||
      body.agreedToTerms === "true";

    body.wantsNewsletter =
      body.wantsNewsletter === true ||
      body.wantsNewsletter === "on" ||
      body.wantsNewsletter === "true";

    // courseCategories may come as string or array
    if (typeof body.courseCategories === "string") {
      body.courseCategories = [body.courseCategories];
    }

    // ✅ Validate with Joi
    const { error, value } = registrationSchema.validate(body, {
      abortEarly: false,
      convert: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.details.map((d) => d.message),
      });
    }

    // ✅ Handle file uploads
    const files = req.files || {};
    const profilePictureFile = files.profilePicture?.[0];
    const otherFile = files.otherFile?.[0];

    // ✅ Save to DB
    const doc = await Registration.create({
      ...value,
      profilePicturePath: profilePictureFile?.path,
      otherFilePath: otherFile?.path,
    });

    return res.status(201).json({
      success: true,
      message: "Registration submitted",
      data: doc,
    });
  } catch (err) {
    console.error("submitRegistration error", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

// ✅ List Registrations
export async function listRegistrations(req, res) {
  try {
    const data = await Registration.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}
