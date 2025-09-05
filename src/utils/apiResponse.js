export const ok = (res, data = {}, message = "OK") =>
res.status(200).json({ success: true, message, data });


export const created = (res, data = {}, message = "Created") =>
res.status(201).json({ success: true, message, data });


export const badRequest = (res, message = "Bad Request", details = null) =>
res.status(400).json({ success: false, message, details });


export const serverError = (res, message = "Server Error", details = null) =>
res.status(500).json({ success: false, message, details });