"use server";

import { prisma } from "../prisma";
import { auth } from "../auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
// import { GenderEnum } from "@prisma/client";

export async function getCountries() {
  const countries = await prisma.country.findMany({
    select: { country_id: true, name: true, country_code: true },
    orderBy: { name: "asc" },
  });
  return countries;
}

export async function completeProfile(data: {
  username: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  countryId: number;
}) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user?.id) {
    throw new Error("Not authenticated. Please sign in again.");
  }

  const userId = session.user.id;

  // ตรวจ username ซ้ำ
  const existingUsername = await prisma.user.findFirst({
    where: { username: data.username, NOT: { user_id: userId } },
  });
  if (existingUsername) {
    throw new Error("Username นี้ถูกใช้แล้ว กรุณาเลือกชื่ออื่น");
  }

  // ตรวจ country มีอยู่จริง
  const country = await prisma.country.findUnique({
    where: { country_id: data.countryId },
  });
  if (!country) {
    throw new Error("ไม่พบข้อมูลประเทศที่เลือก");
  }

  // Transaction: อัปเดต User + upsert UserGender + upsert UserStats พร้อมกัน
  await prisma.$transaction([
    // 1. อัปเดต User หลัก
    prisma.user.update({
      where: { user_id: userId },
      data: {
        username: data.username,
        first_name: data.firstName,
        last_name: data.lastName,
        date_of_birth: new Date(data.birthDate),
        country_id: data.countryId,
        profileComplete: true,
      },
    }),

    prisma.userGender.upsert({
      where: { user_id: userId },
      update: { gender: data.gender },
      create: { user_id: userId, gender: data.gender },
    }),

    // 3. Upsert UserStats (สร้าง default stats ถ้ายังไม่มี)
    prisma.userStats.upsert({
      where: { user_id: userId },
      update: {},
      create: {
        user_id: userId,
        buyer_rank: 0,
        seller_rank: 0,
        role: "USER",
      },
    }),
  ]);

  redirect("/dashboard");
}
