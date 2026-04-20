/*
  Warnings:

  - The primary key for the `USER` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `created_date` on the `USER` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `USER` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `USER` table. All the data in the column will be lost.
  - The primary key for the `USER_STATS` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `user_id` on the `USER_STATS` table. All the data in the column will be lost.
  - You are about to drop the `USER_SEX` table. If the table is not empty, all the data it contains will be lost.
  - The required column `id` was added to the `USER` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `userId` to the `USER_STATS` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ACCOUNT" DROP CONSTRAINT "ACCOUNT_userId_fkey";

-- DropForeignKey
ALTER TABLE "CART" DROP CONSTRAINT "CART_user_id_fkey";

-- DropForeignKey
ALTER TABLE "COUPON_USAGE" DROP CONSTRAINT "COUPON_USAGE_user_id_fkey";

-- DropForeignKey
ALTER TABLE "PRODUCT_REVIEW" DROP CONSTRAINT "PRODUCT_REVIEW_user_id_fkey";

-- DropForeignKey
ALTER TABLE "SESSION" DROP CONSTRAINT "SESSION_userId_fkey";

-- DropForeignKey
ALTER TABLE "STORE" DROP CONSTRAINT "STORE_owner_id_fkey";

-- DropForeignKey
ALTER TABLE "TRANSACTION" DROP CONSTRAINT "TRANSACTION_user_id_fkey";

-- DropForeignKey
ALTER TABLE "USER" DROP CONSTRAINT "USER_country_id_fkey";

-- DropForeignKey
ALTER TABLE "USER_SEX" DROP CONSTRAINT "USER_SEX_user_id_fkey";

-- DropForeignKey
ALTER TABLE "USER_STATS" DROP CONSTRAINT "USER_STATS_user_id_fkey";

-- AlterTable
ALTER TABLE "USER" DROP CONSTRAINT "USER_pkey",
DROP COLUMN "created_date",
DROP COLUMN "password",
DROP COLUMN "user_id",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "emailVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "id" TEXT NOT NULL,
ADD COLUMN     "name" TEXT,
ADD COLUMN     "profileComplete" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "username" DROP NOT NULL,
ALTER COLUMN "first_name" DROP NOT NULL,
ALTER COLUMN "last_name" DROP NOT NULL,
ALTER COLUMN "date_of_birth" DROP NOT NULL,
ALTER COLUMN "country_id" DROP NOT NULL,
ADD CONSTRAINT "USER_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "USER_STATS" DROP CONSTRAINT "USER_STATS_pkey",
DROP COLUMN "user_id",
ADD COLUMN     "userId" TEXT NOT NULL,
ADD CONSTRAINT "USER_STATS_pkey" PRIMARY KEY ("userId");

-- DropTable
DROP TABLE "USER_SEX";

-- CreateTable
CREATE TABLE "USER_GENDER" (
    "userId" TEXT NOT NULL,
    "gender" "GenderEnum" NOT NULL,

    CONSTRAINT "USER_GENDER_pkey" PRIMARY KEY ("userId")
);

-- AddForeignKey
ALTER TABLE "USER" ADD CONSTRAINT "USER_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "COUNTRY"("country_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SESSION" ADD CONSTRAINT "SESSION_userId_fkey" FOREIGN KEY ("userId") REFERENCES "USER"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ACCOUNT" ADD CONSTRAINT "ACCOUNT_userId_fkey" FOREIGN KEY ("userId") REFERENCES "USER"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "USER_GENDER" ADD CONSTRAINT "USER_GENDER_userId_fkey" FOREIGN KEY ("userId") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "USER_STATS" ADD CONSTRAINT "USER_STATS_userId_fkey" FOREIGN KEY ("userId") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "STORE" ADD CONSTRAINT "STORE_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT_REVIEW" ADD CONSTRAINT "PRODUCT_REVIEW_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CART" ADD CONSTRAINT "CART_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TRANSACTION" ADD CONSTRAINT "TRANSACTION_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COUPON_USAGE" ADD CONSTRAINT "COUPON_USAGE_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
