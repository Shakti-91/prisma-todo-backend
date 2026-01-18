-- CreateTable
CREATE TABLE "TODO" (
    "id" SERIAL NOT NULL,
    "description" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "TODO_pkey" PRIMARY KEY ("id")
);
