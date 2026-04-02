import { Injectable } from '@nestjs/common';
import { CreateTermekDto } from './dto/create-termek.dto';
import { UpdateTermekDto } from './dto/update-termek.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TermekService {

  constructor(private readonly prisma: PrismaService) {}

  create(createTermekDto: CreateTermekDto) {
    return this.prisma.termek.create({ data: createTermekDto });
  }

  findAll() {
    return this.prisma.termek.findMany();
  }

  findOne(id: number) {
    return this.prisma.termek.findUnique({ where: { id } });
  }

  update(id: number, updateTermekDto: UpdateTermekDto) {
    return this.prisma.termek.update({ where: { id }, data: updateTermekDto });
  }

  remove(id: number) {
    return this.prisma.termek.delete({ where: { id } });
  }
}
