export declare class FilesService {
    private readonly uploadPath;
    constructor();
    saveFile(file: any): Promise<string>;
    deleteFile(filePath: string): Promise<void>;
}
