// middleware.ts (สร้างไฟล์นี้ที่ Root ของโปรเจกต์)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // ตรวจสอบเส้นทางที่เป็นหน้า dashboard
  if (request.nextUrl.pathname.startsWith('/store/dashboard')) {
    // ใน Middleware คุณไม่สามารถอ่าน localStorage ได้
    // ให้ใช้การเช็คจาก Cookie แทน (แนะนำให้เก็บ token ใน cookie)
    const token = request.cookies.get('metu_token');
    
    if (!token) {
      return NextResponse.redirect(new URL('/store', request.url));
    }
  }
  return NextResponse.next();
}