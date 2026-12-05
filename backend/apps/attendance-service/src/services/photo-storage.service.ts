import { Injectable, Logger } from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import { RpcException } from '@nestjs/microservices';

import { mkdir, writeFile, unlink, readFile } from 'node:fs/promises';

import { resolve, join, relative, isAbsolute, sep } from 'node:path';

import { randomUUID } from 'node:crypto';

import { fileTypeFromBuffer } from 'file-type';



@Injectable()
export class PhotoStorageService {
  private readonly logger = new Logger(PhotoStorageService.name);

  private readonly uploadDir: string;

  private readonly maxFileSize: number;

  constructor(private readonly configService: ConfigService) {
    this.uploadDir = resolve(
      this.configService.get<string>('UPLOAD_DIR', 'uploads'),
    );

    this.maxFileSize = Number(this.configService.get('MAX_FILE_SIZE', 5242880));

    if (!Number.isSafeInteger(this.maxFileSize) || this.maxFileSize <= 0) {
      throw new Error('Invalid MAX_FILE_SIZE');
    }
  }

  async getPhoto(photoPath: string): Promise<{
    base64: string;
    mimeType: string;
  }> {
    const absolutePath = this.resolveSafePath(photoPath);

    let buffer: Buffer;

    try {
      buffer = await readFile(absolutePath);
    } catch (error) {
      const fileError = error as NodeJS.ErrnoException;

      if (fileError.code === 'ENOENT') {
        throw new RpcException({
          statusCode: 404,
          message: 'Attendance photo not found',
        });
      }

      this.logger.error('Failed to read attendance photo');

      throw new RpcException({
        statusCode: 500,
        message: 'Failed to read attendance photo',
      });
    }

    if (buffer.length === 0 || buffer.length > this.maxFileSize) {
      throw new RpcException({
        statusCode: 500,
        message: 'Invalid stored attendance photo',
      });
    }

    let detectedType: Awaited<ReturnType<typeof fileTypeFromBuffer>>;

    try {
      detectedType = await fileTypeFromBuffer(buffer);
    } catch {
      throw new RpcException({
        statusCode: 500,
        message: 'Invalid stored attendance photo',
      });
    }

    if (
      !detectedType ||
      !['image/jpeg', 'image/png'].includes(detectedType.mime)
    ) {
      throw new RpcException({
        statusCode: 500,
        message: 'Invalid stored attendance photo',
      });
    }

    return {
      base64: buffer.toString('base64'),

      mimeType: detectedType.mime,
    };
  }

  async saveAttendancePhoto(
    base64: string,
    mimeType: string,
    attendanceDate: string,
  ): Promise<string> {

    if (typeof base64 !== 'string' || base64.length === 0) {
      throw new RpcException({
        statusCode: 400,
        message: 'Attendance photo is required',
      });
    }

    const maxBase64Length = Math.ceil(this.maxFileSize / 3) * 4;

    if (base64.length > maxBase64Length) {
      throw new RpcException({
        statusCode: 413,
        message: 'Photo exceeds maximum file size',
      });
    }

    const buffer = Buffer.from(base64, 'base64');

    if (buffer.length === 0 || buffer.toString('base64') !== base64) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid photo data',
      });
    }

    if (buffer.length > this.maxFileSize) {
      throw new RpcException({
        statusCode: 413,
        message: 'Photo exceeds maximum file size',
      });
    }

    let detectedType: Awaited<ReturnType<typeof fileTypeFromBuffer>>;

    try {
      detectedType = await fileTypeFromBuffer(buffer);
    } catch {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid photo file',
      });
    }

    const allowedMimeTypes = ['image/jpeg', 'image/png'];

    if (
      !detectedType ||
      !allowedMimeTypes.includes(detectedType.mime) ||
      detectedType.mime !== mimeType
    ) {
      throw new RpcException({
        statusCode: 400,
        message: 'Only JPEG and PNG photos are allowed',
      });
    }

    const [year, month, day] = attendanceDate.split('-');

    const directory = join('attendances', year, month, day);

    const filename = `${randomUUID()}.${detectedType.ext}`;

    const relativePath = join(directory, filename);

    const absolutePath = this.resolveSafePath(relativePath);

    try {
      await mkdir(join(this.uploadDir, directory), { recursive: true });

      await writeFile(absolutePath, buffer, { flag: 'wx' });
    } catch (error) {
      this.logger.error('Failed to save attendance photo');

      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
        await this.deletePhoto(relativePath);
      }

      throw new RpcException({
        statusCode: 500,
        message: 'Failed to save attendance photo',
      });
    }

    return relativePath.replace(/\\/g, '/');
  }

  async deletePhoto(photoPath: string): Promise<void> {
    try {
      const absolutePath = this.resolveSafePath(photoPath);

      await unlink(absolutePath);
    } catch (error) {
      const fileError = error as NodeJS.ErrnoException;

      if (fileError.code !== 'ENOENT') {
        this.logger.error('Failed to clean up attendance photo');
      }
    }
  }

  private resolveSafePath(photoPath: string): string {
    const absolutePath = resolve(this.uploadDir, photoPath);

    const relativePath = relative(this.uploadDir, absolutePath);

    if (
      !relativePath ||
      relativePath === '..' ||
      relativePath.startsWith(`..${sep}`) ||
      isAbsolute(relativePath)
    ) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid photo path',
      });
    }

    return absolutePath;
  }
}
