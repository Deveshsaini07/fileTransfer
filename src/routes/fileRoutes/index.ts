import { Router, Request, Response } from "express";
import { auth } from "../../middleware/auth";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

const upload = multer({ dest: "uploads/" });

interface FileRequest extends Request {
  file?: Express.Multer.File;
}

const router = Router();

router.use(auth);

router.post(
  "/upload",
  upload.single("file"),
  async (req: FileRequest, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "File is required",
        });
      }

      const filePath = req.file.path;

      const fileData = await cloudinary.uploader.upload(filePath, {
        folder: "uploads",
      });

      return res.status(200).json({
        message: "File uploaded successfully",
        data: fileData,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  }
);

export { router };
