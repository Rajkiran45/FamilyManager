import uploadImageToR2 from '../../third-party/r2/service';
import * as docRepository from './doc.repository';
import { DocCreateDTO } from './dto/doc.dto';

export const uploadAndCreateDoc = async (file: Express.Multer.File, data: DocCreateDTO) => {
    const uploadUrl = await uploadImageToR2(file, "docs", data.userId, data.type, data.name);
    let parsedLabels: string[] = [];
    try {
        if (typeof data.labels === 'string') {
            parsedLabels = JSON.parse(data.labels);
        } else if (Array.isArray(data.labels)) {
            parsedLabels = data.labels;
        }
    } catch {
        parsedLabels = []; 
    }
    
    const doc = await docRepository.createDoc({
        title: data.name,
        type: data.type,
        authorId: parseInt(data.userId, 10),
        mimeType: data.mimetype,
        filePath: uploadUrl, 
        labels: parsedLabels
    });

    return { uploadUrl, doc };
};