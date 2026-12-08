-- CreateEnum
CREATE TYPE "LessonTopic" AS ENUM ('Huruf', 'Angka', 'Warna');

-- CreateEnum
CREATE TYPE "LessonLevel" AS ENUM ('Pemula', 'Menengah');

-- CreateTable
CREATE TABLE "Lesson" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "topic" "LessonTopic" NOT NULL,
    "level" "LessonLevel" NOT NULL,
    "duration" INTEGER NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lesson_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Lesson_title_key" ON "Lesson"("title");
