import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const conectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Database connected successfully with Prisma");
    } catch (error) {
        console.error("Error connecting to the database:", error);
    }
}

export { prisma, conectDB };