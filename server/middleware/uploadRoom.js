import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPath = "uploads/rooms";

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `room-${Date.now()}${ext}`);
  }
});

export const uploadRoomImages = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});
