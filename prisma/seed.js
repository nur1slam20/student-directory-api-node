/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const students = [
    { name: 'Alice Johnson', age: 20, group: 'G1', email: 'alice@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=1' },
    { name: 'Bob Smith', age: 22, group: 'G1', email: 'bob@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=2' },
    { name: 'Carol Lee', age: 19, group: 'G2', email: 'carol@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=3' },
    { name: 'David Kim', age: 24, group: 'G2', email: 'david@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=4' },
    { name: 'Eva Green', age: 21, group: 'G3', email: 'eva@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=5' },
  ];

  for (const s of students) {
    await prisma.student.upsert({
      where: { email: s.email },
      update: {},
      create: s,
    });
  }

  console.log('Seeded 5 students');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


