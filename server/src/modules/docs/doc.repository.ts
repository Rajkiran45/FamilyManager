import { prisma } from "../../../prisma/lib/client";

export const createDoc = async (data: {
    title: string;
    type: any;
    authorId: number;
    mimeType: string;
    filePath: string;
    labels: string[];
}) => {
    return prisma.doc.create({
        data
    });
};