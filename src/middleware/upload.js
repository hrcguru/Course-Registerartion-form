import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const rootUploads = path.join(__dirname, "../../uploads");
const imgDir = path.join(rootUploads, "images");
const fileDir = path.join(rootUploads, "files");


for (const dir of [rootUploads, imgDir, fileDir]) {
if (!fs.existsSync(dir)) fs.mkdirSync(dir);
}


const storage = multer.diskStorage({
destination: (req, file, cb) => {
if (file.fieldname === "profilePicture") return cb(null, imgDir);
return cb(null, fileDir);
},
filename: (req, file, cb) => {
const timestamp = Date.now();
const safeName = file.originalname.replace(/\s+/g, "_");
cb(null, `${file.fieldname}-${timestamp}-${safeName}`);
}
});


function imageFilter(req, file, cb) {
if (file.fieldname === "profilePicture") {
// Accept images only for profilePicture
if (/^image\//.test(file.mimetype)) return cb(null, true);
return cb(new Error("Profile picture must be an image"));
}
// otherFile: accept anything except executable types (basic guard)
if (/octet-stream|x-msdownload|x-msdos-program/.test(file.mimetype)) {
return cb(new Error("Executable files are not allowed"));
}
cb(null, true);
}


export const upload = multer({ storage, fileFilter: imageFilter, limits: { fileSize: 10 * 1024 * 1024 } });


// Expect both fields; they can be optional
export const uploadRegistrationFiles = upload.fields([
{ name: "profilePicture", maxCount: 1 },
{ name: "otherFile", maxCount: 1 }
]);