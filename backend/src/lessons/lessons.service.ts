import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createLessonDto: CreateLessonDto) {
    return this.prisma.lesson
      .create({ data: createLessonDto })
      .catch((error: { code?: string }) => {
        if (error.code === 'P2002') {
          throw new ConflictException('Judul pelajaran sudah digunakan');
        }
        throw error;
      });
  }

  findAll() {
    return this.prisma.lesson.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const lesson = await this.prisma.lesson.findUnique({ where: { id } });
    if (!lesson) throw new NotFoundException(`Pelajaran dengan id ${id} tidak ditemukan`);
    return lesson;
  }

  async update(id: number, updateLessonDto: UpdateLessonDto) {
    await this.findOne(id);
    return this.prisma.lesson
      .update({ where: { id }, data: updateLessonDto })
      .catch((error: { code?: string }) => {
        if (error.code === 'P2002') {
          throw new ConflictException('Judul pelajaran sudah digunakan');
        }
        throw error;
      });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.lesson.delete({ where: { id } });
  }
}
