import dotenv from 'dotenv';
dotenv.config();
import { faker } from '@faker-js/faker';
import "dotenv/config";
import { PrismaClient } from 'generated/prisma/client';

const prisma = new PrismaClient({  });
async function main() {
    for (let i = 0; i < 10; i++) {
        await prisma.termek.create({
            data: {
                nev: faker.commerce.productName(),
                ar: faker.commerce.price(),
                raktarDarab: faker.number.int({ min: 0, max: 100 }),
                szin: faker.color.human(),
                ertekeles: faker.number.float({ min: 0, max: 10, multipleOf: 0.1 }),
                kiadasEv: faker.number.int({ min: 2000, max: 2023 }),
                publikalt: faker.datatype.boolean(),
            },
        });
    }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
