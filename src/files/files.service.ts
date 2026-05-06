import { Injectable } from '@nestjs/common';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class FilesService {
  private readonly uploadPath = join(process.cwd(), 'static');

  constructor() {
    if (!existsSync(this.uploadPath)) {
      mkdirSync(this.uploadPath, { recursive: true });
    }
  }

  async saveFile(file: any): Promise<string> {
    if (!file) {
      throw new Error('File is required');
    }

    const fileExtension = path.extname(file.originalname);
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${fileExtension}`;
    const filePath = join(this.uploadPath, fileName);

    fs.writeFileSync(filePath, file.buffer);

    return `/static/${fileName}`;
  }

  async deleteFile(filePath: string): Promise<void> {
    if (!filePath || !filePath.startsWith('/static/')) {
      return;
    }

    const fileName = filePath.replace('/static/', '');
    const fullPath = join(this.uploadPath, fileName);

    if (existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
}

