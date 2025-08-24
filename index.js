import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

const main = async () => {
    // try {
    //     const user = await prisma.user.create({
    //         data: {
    //             name: "de",
    //             email: "de@example.com"
    //         }
    //     });
    //     console.log("Inserted User:", user);

    //     const lab = await prisma.lab.create({
    //         data: {
    //             name: "Test Lab"
    //         }
    //     });
    //     console.log("Inserted Lab:", lab);

    // } catch (e) {
    //     console.error("Error:", e);
    // } finally {
    //     await prisma.$disconnect();
    // }

    try {
        const user = await prisma.user.findMany();
        console.log("Find User:", user);
    } catch (error) {
        console.error(error)
    }
};

main();
