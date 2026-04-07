interface DocumentUploadRequest {
    name: string;
    labels: string[];
    file: File;
    type: SupportedDocumentTypes;
    mimetype: string;
    userId: string;
}

interface DocumentUploadResponse {
    success: boolean;
    message: string;
    uploadLink?: string;
}


enum SupportedDocumentTypes { AADHAR="aadhar", PAN="pan", PASSPORT="passport", VOTER_ID="voter_id", DRIVING_LICENSE="driving_license", PASSPORT_SIZE_PHOTO="passport_size_photo" }


export type { DocumentUploadRequest, DocumentUploadResponse, SupportedDocumentTypes };