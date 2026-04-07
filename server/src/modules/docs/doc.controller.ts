import express, { Request, Response } from 'express';
import { DocCreateDTO } from './dto/doc.dto';
import * as docService from './doc.service';

const router = express.Router();

router.post('/upload', async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file provided' });
        }

        const data = req.body as DocCreateDTO;
        const result = await docService.uploadAndCreateDoc(req.file, data);

        res.json({
            success: true,
            message: 'File uploaded successfully',
            uploadLink: result.uploadUrl,
            doc: result.doc
        });
    } catch (error) {
        console.error('Error uploading doc:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload file or save document to DB'
        });
    }
});

export default router;