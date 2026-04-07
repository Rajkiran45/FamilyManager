import multer from "multer";
import { Request } from "express";
import { SupportedDocumentTypes } from "../../types/upload";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
  type?: SupportedDocumentTypes
}

const fileFilter = (req: MulterRequest, file: Express.Multer.File, cb: any) => {

  return cb(null, true);
};

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 1 * 1024 * 1024, // Maz image size is 1 MB
  },
});

export default upload;