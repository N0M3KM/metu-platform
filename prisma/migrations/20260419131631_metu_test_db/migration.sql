-- CreateEnum
CREATE TYPE "GenderEnum" AS ENUM ('MALE', 'FEMALE', 'OTHER');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "delivery_method" AS ENUM ('DIGITAL', 'PHYSICAL');

-- CreateEnum
CREATE TYPE "cart_status" AS ENUM ('ACTIVE', 'EXPIRED', 'CHECKED_OUT');

-- CreateEnum
CREATE TYPE "order_status" AS ENUM ('PENDING', 'COMPLETED', 'CANCELLED');

-- CreateTable
CREATE TABLE "COUNTRY" (
    "country_id" SERIAL NOT NULL,
    "country_code" INTEGER NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "COUNTRY_pkey" PRIMARY KEY ("country_id")
);

-- CreateTable
CREATE TABLE "USER" (
    "user_id" TEXT NOT NULL,
    "email" VARCHAR(50) NOT NULL,
    "password" TEXT NOT NULL,
    "image" TEXT,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "username" VARCHAR(20) NOT NULL,
    "first_name" VARCHAR(40) NOT NULL,
    "last_name" VARCHAR(40) NOT NULL,
    "date_of_birth" TIMESTAMP(3) NOT NULL,
    "country_id" INTEGER NOT NULL,

    CONSTRAINT "USER_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "SESSION" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "impersonatedBy" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "SESSION_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ACCOUNT" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "ACCOUNT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VERIFICATION" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3),
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VERIFICATION_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "USER_SEX" (
    "user_id" TEXT NOT NULL,
    "gender" "GenderEnum" NOT NULL,

    CONSTRAINT "USER_SEX_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "USER_STATS" (
    "user_id" TEXT NOT NULL,
    "buyer_rank" INTEGER NOT NULL DEFAULT 0,
    "seller_rank" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'USER',

    CONSTRAINT "USER_STATS_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "BUSINESS_TYPE" (
    "type_id" SERIAL NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "description" VARCHAR(150) NOT NULL,

    CONSTRAINT "BUSINESS_TYPE_pkey" PRIMARY KEY ("type_id")
);

-- CreateTable
CREATE TABLE "STORE" (
    "store_id" SERIAL NOT NULL,
    "owner_id" TEXT NOT NULL,
    "business_type" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "description" VARCHAR(100) NOT NULL,
    "profile_image" TEXT,
    "cover_image" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "STORE_pkey" PRIMARY KEY ("store_id")
);

-- CreateTable
CREATE TABLE "STORE_STATS" (
    "stat_id" SERIAL NOT NULL,
    "store_id" INTEGER NOT NULL,
    "CTR" INTEGER NOT NULL,
    "rating" INTEGER NOT NULL,
    "response_time" INTEGER NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "STORE_STATS_pkey" PRIMARY KEY ("stat_id")
);

-- CreateTable
CREATE TABLE "CATEGORY" (
    "category_id" SERIAL NOT NULL,
    "category_name" VARCHAR(20) NOT NULL,
    "description" VARCHAR(150) NOT NULL,

    CONSTRAINT "CATEGORY_pkey" PRIMARY KEY ("category_id")
);

-- CreateTable
CREATE TABLE "PRODUCT" (
    "product_id" SERIAL NOT NULL,
    "store_id" INTEGER NOT NULL,
    "category_id" INTEGER NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "product_image" TEXT,

    CONSTRAINT "PRODUCT_pkey" PRIMARY KEY ("product_id")
);

-- CreateTable
CREATE TABLE "PRODUCT_ITEM" (
    "product_item_id" SERIAL NOT NULL,
    "product_id" INTEGER NOT NULL,
    "delivery_method" "delivery_method" NOT NULL,
    "quntity" INTEGER NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "discount_percent" INTEGER NOT NULL,
    "discount_amount" DECIMAL(10,2) NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PRODUCT_ITEM_pkey" PRIMARY KEY ("product_item_id")
);

-- CreateTable
CREATE TABLE "PRODUCT_REVIEW" (
    "review_id" SERIAL NOT NULL,
    "product_id" INTEGER NOT NULL,
    "user_id" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" VARCHAR(255) NOT NULL,

    CONSTRAINT "PRODUCT_REVIEW_pkey" PRIMARY KEY ("review_id")
);

-- CreateTable
CREATE TABLE "PRODUCT_TAG" (
    "tag_id" SERIAL NOT NULL,
    "tag_name" VARCHAR(20) NOT NULL,
    "tag_description" VARCHAR(150) NOT NULL,

    CONSTRAINT "PRODUCT_TAG_pkey" PRIMARY KEY ("tag_id")
);

-- CreateTable
CREATE TABLE "PRODUCT_N_TAG" (
    "junction_id" SERIAL NOT NULL,
    "product_id" INTEGER NOT NULL,
    "tag_id" INTEGER NOT NULL,

    CONSTRAINT "PRODUCT_N_TAG_pkey" PRIMARY KEY ("junction_id")
);

-- CreateTable
CREATE TABLE "CART" (
    "cart_id" SERIAL NOT NULL,
    "user_id" TEXT NOT NULL,
    "status" "cart_status" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "expired_at" TIMESTAMP(3),
    "session_id" INTEGER NOT NULL,

    CONSTRAINT "CART_pkey" PRIMARY KEY ("cart_id")
);

-- CreateTable
CREATE TABLE "CART_ITEM" (
    "cart_item_id" SERIAL NOT NULL,
    "cart_id" INTEGER NOT NULL,
    "product_item_id" INTEGER NOT NULL,
    "coupon_id" INTEGER,
    "quantly" INTEGER NOT NULL,
    "is_count" BOOLEAN NOT NULL,

    CONSTRAINT "CART_ITEM_pkey" PRIMARY KEY ("cart_item_id")
);

-- CreateTable
CREATE TABLE "ORDER" (
    "order_id" SERIAL NOT NULL,
    "cart_id" INTEGER NOT NULL,
    "total_price" DECIMAL(10,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "expired_at" TIMESTAMP(3),
    "status" "order_status" NOT NULL,

    CONSTRAINT "ORDER_pkey" PRIMARY KEY ("order_id")
);

-- CreateTable
CREATE TABLE "ORDER_ITEM" (
    "order_item_id" SERIAL NOT NULL,
    "order_id" INTEGER NOT NULL,
    "product_item_id" INTEGER NOT NULL,
    "coupon_id" INTEGER,
    "quantly" INTEGER NOT NULL,
    "price_at_purchase" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "ORDER_ITEM_pkey" PRIMARY KEY ("order_item_id")
);

-- CreateTable
CREATE TABLE "TRANSACTION_TYPE" (
    "type_id" SERIAL NOT NULL,
    "type_name" VARCHAR(50) NOT NULL,
    "description" VARCHAR(150) NOT NULL,

    CONSTRAINT "TRANSACTION_TYPE_pkey" PRIMARY KEY ("type_id")
);

-- CreateTable
CREATE TABLE "TRANSACTION" (
    "transaction_id" SERIAL NOT NULL,
    "transaction_type" INTEGER NOT NULL,
    "user_id" TEXT NOT NULL,
    "total_amount" DECIMAL(10,2) NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TRANSACTION_pkey" PRIMARY KEY ("transaction_id")
);

-- CreateTable
CREATE TABLE "COUPON" (
    "coupon_id" SERIAL NOT NULL,
    "store_id" INTEGER NOT NULL,
    "code" VARCHAR(50) NOT NULL,

    CONSTRAINT "COUPON_pkey" PRIMARY KEY ("coupon_id")
);

-- CreateTable
CREATE TABLE "COUPON_ITEM" (
    "coupon_item_id" SERIAL NOT NULL,
    "coupon_id" INTEGER NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "usage_limit" INTEGER NOT NULL,
    "discount_type" VARCHAR(10) NOT NULL,
    "discount_value" INTEGER NOT NULL,
    "is_active" BOOLEAN NOT NULL,

    CONSTRAINT "COUPON_ITEM_pkey" PRIMARY KEY ("coupon_item_id")
);

-- CreateTable
CREATE TABLE "COUPON_USAGE" (
    "usage_id" SERIAL NOT NULL,
    "coupon_id" INTEGER NOT NULL,
    "user_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "COUPON_USAGE_pkey" PRIMARY KEY ("usage_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "USER_email_key" ON "USER"("email");

-- CreateIndex
CREATE UNIQUE INDEX "USER_username_key" ON "USER"("username");

-- CreateIndex
CREATE UNIQUE INDEX "SESSION_token_key" ON "SESSION"("token");

-- CreateIndex
CREATE UNIQUE INDEX "STORE_STATS_store_id_key" ON "STORE_STATS"("store_id");

-- CreateIndex
CREATE UNIQUE INDEX "ORDER_cart_id_key" ON "ORDER"("cart_id");

-- CreateIndex
CREATE UNIQUE INDEX "COUPON_code_key" ON "COUPON"("code");

-- AddForeignKey
ALTER TABLE "USER" ADD CONSTRAINT "USER_country_id_fkey" FOREIGN KEY ("country_id") REFERENCES "COUNTRY"("country_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SESSION" ADD CONSTRAINT "SESSION_userId_fkey" FOREIGN KEY ("userId") REFERENCES "USER"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ACCOUNT" ADD CONSTRAINT "ACCOUNT_userId_fkey" FOREIGN KEY ("userId") REFERENCES "USER"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "USER_SEX" ADD CONSTRAINT "USER_SEX_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "USER_STATS" ADD CONSTRAINT "USER_STATS_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "STORE" ADD CONSTRAINT "STORE_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "STORE" ADD CONSTRAINT "STORE_business_type_fkey" FOREIGN KEY ("business_type") REFERENCES "BUSINESS_TYPE"("type_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "STORE_STATS" ADD CONSTRAINT "STORE_STATS_store_id_fkey" FOREIGN KEY ("store_id") REFERENCES "STORE"("store_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT" ADD CONSTRAINT "PRODUCT_store_id_fkey" FOREIGN KEY ("store_id") REFERENCES "STORE"("store_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT" ADD CONSTRAINT "PRODUCT_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "CATEGORY"("category_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT_ITEM" ADD CONSTRAINT "PRODUCT_ITEM_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "PRODUCT"("product_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT_REVIEW" ADD CONSTRAINT "PRODUCT_REVIEW_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "PRODUCT"("product_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT_REVIEW" ADD CONSTRAINT "PRODUCT_REVIEW_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT_N_TAG" ADD CONSTRAINT "PRODUCT_N_TAG_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "PRODUCT"("product_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUCT_N_TAG" ADD CONSTRAINT "PRODUCT_N_TAG_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "PRODUCT_TAG"("tag_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CART" ADD CONSTRAINT "CART_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CART_ITEM" ADD CONSTRAINT "CART_ITEM_cart_id_fkey" FOREIGN KEY ("cart_id") REFERENCES "CART"("cart_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CART_ITEM" ADD CONSTRAINT "CART_ITEM_product_item_id_fkey" FOREIGN KEY ("product_item_id") REFERENCES "PRODUCT_ITEM"("product_item_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CART_ITEM" ADD CONSTRAINT "CART_ITEM_coupon_id_fkey" FOREIGN KEY ("coupon_id") REFERENCES "COUPON"("coupon_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ORDER" ADD CONSTRAINT "ORDER_cart_id_fkey" FOREIGN KEY ("cart_id") REFERENCES "CART"("cart_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ORDER_ITEM" ADD CONSTRAINT "ORDER_ITEM_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "ORDER"("order_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ORDER_ITEM" ADD CONSTRAINT "ORDER_ITEM_product_item_id_fkey" FOREIGN KEY ("product_item_id") REFERENCES "PRODUCT_ITEM"("product_item_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ORDER_ITEM" ADD CONSTRAINT "ORDER_ITEM_coupon_id_fkey" FOREIGN KEY ("coupon_id") REFERENCES "COUPON"("coupon_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TRANSACTION" ADD CONSTRAINT "TRANSACTION_transaction_type_fkey" FOREIGN KEY ("transaction_type") REFERENCES "TRANSACTION_TYPE"("type_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TRANSACTION" ADD CONSTRAINT "TRANSACTION_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COUPON" ADD CONSTRAINT "COUPON_store_id_fkey" FOREIGN KEY ("store_id") REFERENCES "STORE"("store_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COUPON_ITEM" ADD CONSTRAINT "COUPON_ITEM_coupon_id_fkey" FOREIGN KEY ("coupon_id") REFERENCES "COUPON"("coupon_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COUPON_USAGE" ADD CONSTRAINT "COUPON_USAGE_coupon_id_fkey" FOREIGN KEY ("coupon_id") REFERENCES "COUPON"("coupon_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COUPON_USAGE" ADD CONSTRAINT "COUPON_USAGE_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USER"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;
