import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { supabase } from '../utils/supabase';
import crypto from 'crypto';

export const getProducts = async (req: any, res: Response) => {
    const products = await prisma.$queryRaw`
    SELECT * FROM "PRODUCT"
    ORDER BY "product_id" DESC
    `;
    res.json(products);
};

export const searchProduct = async (req: any, res: Response) => {
  const { q } = req.query
  const products = await prisma.$queryRaw`
    SELECT * FROM "PRODUCT"
    WHERE title ILIKE ${'%' + q + '%'}
    OR description ILIKE ${'%' + q + '%'}
    ORDER BY "createdAt" DESC
  `
  res.json(products)
};

export const getProduct = async (req: any, res: Response) => {
    const { id } = req.params
    const product = await prisma.$queryRaw`
    SELECT * FROM "PRODUCT"
    WHERE id = ${id}
    `
    res.json(product)
};

export const createProduct = async (req: any, res: Response) => {
    const { title, description, price, category, fileUrl, storeId } = req.body
    const product = await prisma.$queryRaw`
        INSERT INTO "PRODUCT" (id, title, description, price, category, "fileUrl", "storeId", "createdAt")
        VALUES (gen_random_uuid(), ${title}, ${description}, ${price}, ${category}::"Category", ${fileUrl}, ${storeId}, NOW())
        RETURNING *
    `
    res.json(product)
};