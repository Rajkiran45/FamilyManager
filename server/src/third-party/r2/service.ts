import { PutObjectCommand } from "@aws-sdk/client-s3";
import r2 from "./index";

const uploadImageToR2 = async (file: Express.Multer.File,type:string, userId:string, documentType:string, fileName:string) => {
  try {
    const bucketName = process.env.R2_BUCKET_NAME;

    if (!bucketName || !process.env.R2_PUBLIC_URL) {
      throw new Error("Missing R2 configuration");
    }
    const fileKey = `${type}/${userId}/${documentType}/${fileName || file.originalname}.${file.mimetype.split("/")[1]}`;
    const imageUrl = `${process.env.R2_PUBLIC_URL}/${fileKey}`;
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: fileKey,
      Body: file.buffer,
      ContentType: file.mimetype,
    });
    await r2.send(command);
    return imageUrl;
  } catch (error) {
    throw error;
  }
};
export default uploadImageToR2;