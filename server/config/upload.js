import multer from "multer";
import path from "path";
import fs from "fs";

/* =========================
   COMMON HELPERS
   ========================= */

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const fileFilter = (req, file, cb) => {
  const allowed = /jpg|jpeg|png|webp/;
  const ext = path.extname(file.originalname).toLowerCase();

  if (!allowed.test(ext)) {
    return cb(
      new Error("Only image files (jpg, jpeg, png, webp) allowed")
    );
  }

  cb(null, true);
};

const fileNameGenerator = (file) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const name = file.originalname
    .replace(ext, "")
    .replace(/\s+/g, "-")
    .toLowerCase();

  return `${name}-${Date.now()}${ext}`;
};

/* =========================
   ROOM IMAGE UPLOAD
   ========================= */

const roomUploadPath = "uploads/rooms";
ensureDir(roomUploadPath);

const roomStorage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, roomUploadPath);
  },
  filename(req, file, cb) {
    cb(null, fileNameGenerator(file));
  }
});

export const uploadRoomImages = multer({
  storage: roomStorage,
  fileFilter
});

/* =========================
   FOOD IMAGE UPLOAD
   ========================= */

const foodUploadPath = "uploads/food";
ensureDir(foodUploadPath);

const foodStorage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, foodUploadPath);
  },
  filename(req, file, cb) {
    cb(null, fileNameGenerator(file));
  }
});

export const uploadFoodImages = multer({
  storage: foodStorage,
  fileFilter
});
