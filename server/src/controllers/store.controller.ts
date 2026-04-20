import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { supabase } from '../utils/supabase';
import crypto from 'crypto';

export const getStores = async (req: any, res: Response) => {
    const userId = req.user.id;
    try {
        const stores = await prisma.store.findMany({
            where: { owner_id: userId },
            orderBy: { created_at: 'desc' }
        });
        res.status(200).json(stores);
    } catch (error: any) {
        res.status(500).json({ message: "Failed to fetch stores", error: error.message });
    }
};

export const createStore = async (req: any, res: Response) => {
    const uploadedPaths: string[] = [];
    try {
        const userId = req.user?.id; 
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const files = req.files as { [fieldname: string]: Express.Multer.File[] };
        const iconFile = files['store_profile']?.[0];
        const coverFile = files['store_cover']?.[0];

        // เพิ่มการเช็คไฟล์

        console.log("Check iconFile:", iconFile);
        console.log("Check bannerFile:", coverFile);

        if (!iconFile || !coverFile) {
            return res.status(400).json({ message: "Store icon and banner are required" });
        }
        
        // ... (ส่วนการ upload Supabase เหมือนเดิม) ...
        const iconPath = `profiles/${crypto.randomUUID()}.png`;
        const coverPath = `covers/${crypto.randomUUID()}.png`;

        const { error: iconError } = await supabase.storage.from('store').upload(iconPath, iconFile.buffer, { contentType: iconFile.mimetype });
        if (iconError) throw iconError;
        uploadedPaths.push(iconPath);

        const { error: bannerError } = await supabase.storage.from('store').upload(coverPath, coverFile.buffer, { contentType: coverFile.mimetype });
        if (bannerError) throw bannerError;
        uploadedPaths.push(coverPath);

        const iconUrl = supabase.storage.from('store').getPublicUrl(iconPath).data.publicUrl;
        const bannerUrl = supabase.storage.from('store').getPublicUrl(coverPath).data.publicUrl;

        const newStore = await prisma.store.create({
            data: {
                owner_id: userId,
                name: req.body.name,
                description: req.body.description,
                profile_image: iconUrl,
                cover_image: bannerUrl,
                business_type: parseInt(req.body.business_type)
            }
        });
        return res.status(201).json(newStore);
    } catch (error: any) {
    console.error("FULL ERROR:", error); // ดูใน Terminal เท่านั้น
    if (uploadedPaths.length > 0) await supabase.storage.from('store').remove(uploadedPaths);
    res.status(500).json({ 
        message: "Failed to set up store", 
        details: error.message, 
        stack: error.stack // เพิ่มบรรทัดนี้ชั่วคราวเพื่อดูว่าพังที่ไฟล์ไหน
    });
}
};

export const getStore = async (req: any, res: Response) => {
    try {
        const { storeId } = req.params;
        const numericStoreId = parseInt(storeId);

        if (isNaN(numericStoreId)) return res.status(400).json({ message: "Invalid Store ID format" });

        const store = await prisma.store.findFirst({
            where: { store_id: numericStoreId, owner_id: req.user.id }
        });

        if (!store) return res.status(403).json({ message: "Unauthorized: You do not own this store." });

        res.status(200).json(store);
    } catch (error) {
        res.status(500).send();
    }
};