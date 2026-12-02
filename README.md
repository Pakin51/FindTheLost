# FindTheLost

ระบบเว็บแอปพลิเคชันสำหรับแจ้งคนหาย สัตว์เลี้ยงหาย และสิ่งของสูญหาย (Lost and Found Platform) เพื่อเป็นศูนย์กลางในการช่วยเหลือ ส่งต่อข้อมูล และแจ้งเบาะแสระหว่างผู้ใช้งาน

---

## ฟังก์ชันการทำงานหลัก

1. ระบบจัดการผู้ใช้และการยืนยันตัวตน (Authentication)
   - ลงทะเบียน (Register) และเข้าสู่ระบบ (Login)
   - ระบุตัวตนของผู้แจ้งหายและผู้แจ้งเบาะแส
   - จัดการสิทธิ์การใช้งานผ่าน Role (USER, ADMIN)

2. ระบบแจ้งหาย (Lost Reports)
   - รองรับการแจ้ง 3 ประเภท: คน (PERSON), สัตว์เลี้ยง (PET), สิ่งของ (ITEM)
   - บันทึกข้อมูลสำคัญ: ชื่อ, ประเภท, วันที่หาย, รายละเอียด, สถานที่พบเห็นล่าสุด, เบอร์โทรติดต่อ, ลิงก์รูปภาพ
   - จัดการสถานะเคส: กำลังตามหา (LOST), พบแล้ว/ปิดเคส (FOUND)
   - หน้าแสดงรายละเอียดเคส (Report Detail Page): แสดงข้อมูลครบถ้วน, ลิงก์เบอร์โทรศัพท์เพื่อโทรออกได้ทันที, ฟังก์ชันแก้ไขข้อมูล และฟังก์ชันลบเคส
   - หน้าจัดการรายการของฉัน (My Lost Page): สร้าง แก้ไข เปลี่ยนสถานะ และลบรายการแจ้งหายที่ตนเองเป็นผู้โพสต์

3. ระบบแจ้งเบาะแส (Clues / Tips)
   - ผู้ใช้สามารถส่งข้อความเบาะแส สถานที่พบเห็น รูปถ่ายหลักฐานยืนยัน และเลือกเปิด/ปิดการแสดงเบอร์โทรศัพท์ติดต่อได้
   - ระบบป้องกันการส่งเบาะแสซ้ำหากเคสดังกล่าวปิดรับเบาะแสแล้ว (สถานะพบแล้ว)
   - แสดงรายการเบาะแสเรียงตามเวลาล่าสุด พร้อมฟังก์ชันแก้ไขและลบเบาะแส (เฉพาะเจ้าของเบาะแส)

4. ระบบประวัติ (History)
   - ผู้ใช้สามารถตรวจสอบ แก้ไข และลบประวัติเบาะแสทั้งหมดที่ตนเองเคยส่งได้
   - ตรวจสอบรายการที่ตนเองเคยโพสต์แจ้งหายไว้

---

## เทคโนโลยีที่ใช้ (Tech Stack)

### Backend
- Node.js (Runtime Environment)
- Express.js (RESTful API Framework)
- TypeScript (Language)
- Prisma ORM (Database ORM)
- PostgreSQL / Supabase (Relational Database)
- Zod (Request Validation & Schema Checking)

### Frontend
- React 19
- React Router v7 (Client-side Routing)
- Vite (Build Tool & Dev Server)
- Tailwind CSS v4 (Styling)
- TanStack Query v5 (Data Fetching & Caching)
- Zustand (State Management)
- Lucide React (Icons)

---

## โครงสร้างโปรเจกต์ (Project Structure)

```text
FindTheLost/
├── Backend/
│   ├── prisma/
│   │   ├── schema.prisma      # กำหนดโครงสร้างตารางและ Enums
│   │   ├── migrations/        # ประวัติ SQL Migration (Prisma Migrate)
│   │   └── seed.ts            # จำลองข้อมูล Mock Data 40 รายการ
│   ├── src/
│   │   ├── lib/
│   │   │   └── prisma.ts      # กำหนดการเชื่อมต่อ Prisma Client และ Pg Pool
│   │   └── server.ts          # Express REST API Server
│   ├── .env                   # ตัวแปรสภาพแวดล้อม (DATABASE_URL, DIRECT_URL)
│   ├── prisma.config.ts       # การตั้งค่า Prisma 7
│   ├── tsconfig.json
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── history/
│   │   │   │   ├── ClueEditModal.tsx    # โมดอลแก้ไขเบาะแสในหน้าประวัติ
│   │   │   │   ├── HistoryClueCard.tsx  # การ์ดแสดงประวัติเบาะแสที่เคยส่ง
│   │   │   │   └── labels.ts            # ป้ายกำกับและสถานะสำหรับหน้าประวัติ
│   │   │   ├── mylost/
│   │   │   │   ├── ConfirmDialog.tsx    # กล่องยืนยันการลบรายการ
│   │   │   │   ├── Modal.tsx            # โครงโมดอลกลาง
│   │   │   │   ├── MyLostCard.tsx       # การ์ดแสดงรายการแจ้งหายของผู้ใช้
│   │   │   │   ├── ReportFormModal.tsx  # โมดอลสร้าง/แก้ไขรายการแจ้งหาย
│   │   │   │   └── labels.ts            # ป้ายกำกับหมวดหมู่และสถานะ
│   │   │   ├── report/
│   │   │   │   ├── ClueCard.tsx         # การ์ดแสดงข้อมูลเบาะแส
│   │   │   │   ├── ClueForm.tsx         # ฟอร์มส่งเบาะแสใหม่
│   │   │   │   ├── EditReportForm.tsx   # ฟอร์มแก้ไขรายละเอียดเคส
│   │   │   │   ├── ErrorNotice.tsx      # แจ้งเตือนข้อผิดพลาด
│   │   │   │   ├── Photo.tsx            # แสดงผลรูปภาพพร้อม Placeholder
│   │   │   │   └── utils.ts             # ฟังก์ชันจัดรูปแบบวันเวลาและสไตล์
│   │   │   ├── Dashboard.tsx            # หน้าหลักแดชบอร์ด
│   │   │   ├── HeroBanner.tsx           # แบนเนอร์แนะนำระบบและปุ่มแจ้งหาย
│   │   │   ├── HistoryPage.tsx          # หน้าประวัติเบาะแสที่เคยส่ง
│   │   │   ├── Layout.tsx               # โครงหน้าเว็บหลัก (Layout Wrapper)
│   │   │   ├── LoginPage.tsx            # หน้าเข้าสู่ระบบ
│   │   │   ├── MyLostPage.tsx           # หน้าจัดการรายการแจ้งหายของตนเอง
│   │   │   ├── Navbar.tsx               # แถบเมนูด้านบนและช่องค้นหา
│   │   │   ├── NotFoundPage.tsx         # หน้าแจ้งเตือนกรณีไม่พบ URL (404)
│   │   │   ├── RegisterPage.tsx         # หน้าสมัครสมาชิก
│   │   │   ├── ReportCard.tsx           # การ์ดแสดงรายการของหายหน้าแรก
│   │   │   ├── ReportDetailPage.tsx     # หน้ารายละเอียดเคสและรายการเบาะแส
│   │   │   ├── ReportSection.tsx        # ส่วนแสดงรายการแยกหมวดหมู่และปุ่มแสดงเพิ่มเติม
│   │   │   └── Sidebar.tsx              # เมนูด้านข้าง (Dashboard, My Lost, History)
│   │   ├── hooks/
│   │   │   ├── useReportMutations.ts    # React Query Mutations สำหรับเคสและเบาะแส
│   │   │   └── useUsers.ts              # Hook ดึงรายชื่อผู้ใช้
│   │   ├── services/
│   │   │   └── api.ts                   # ฟังก์ชันเชื่อมต่อกับ Backend API
│   │   ├── stores/
│   │   │   └── useAuthStore.ts          # Zustand Store จัดการสถานะการเข้าสู่ระบบ
│   │   ├── types/
│   │   │   └── index.ts                 # TypeScript Interfaces
│   │   ├── App.tsx                    # กำหนดเส้นทาง URL (Routes)
│   │   ├── main.tsx                   # จุดเริ่มต้นแอปและ Router Provider
│   │   └── index.css
│   ├── vite.config.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## การติดตั้งและการเริ่มใช้งาน (Getting Started)

### 1. ความต้องการของระบบ (Prerequisites)
- Node.js เวอร์ชั่น 18 หรือใหม่กว่า
- บัญชีฐานข้อมูล PostgreSQL (เช่น Supabase)

### 2. ติดตั้งและตั้งค่า Backend

1. เข้าสู่โฟลเดอร์ Backend และติดตั้ง Dependencies:
   ```bash
   cd Backend
   npm install
   ```

2. สร้างไฟล์ `.env` ในโฟลเดอร์ `Backend/` โดยระบุค่า Connection String:
   ```env
   PORT=3000
   DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-1-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-1-[REGION].pooler.supabase.com:5432/postgres"
   ```

3. สร้าง Prisma Client (ต้องรันทุกครั้งหลัง clone โปรเจกต์ หรือหลังแก้ `schema.prisma`):
   ```bash
   npx prisma generate
   ```

4. **กรณีที่ฐานข้อมูลมีตารางและข้อมูลอยู่แล้ว** ให้ข้ามขั้นตอนนี้ไปที่ข้อ 5 ได้เลย

   **กรณีฐานข้อมูลใหม่ที่ยังไม่มีตาราง** ให้สร้างตารางด้วย Prisma Migrate และนำเข้าข้อมูลจำลอง (Mock Data 40 รายการ):
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```
   > ถ้าแก้ `schema.prisma` ให้รัน `npx prisma migrate dev --name <ชื่อการเปลี่ยนแปลง>` เพื่อสร้าง Migration ใหม่ในโฟลเดอร์ `prisma/migrations/`
   >
   > กรณีฐานข้อมูลเดิมถูกสร้างด้วย `db push` มาก่อน ให้รัน `npx prisma migrate resolve --applied 20261125000000_init` หนึ่งครั้ง เพื่อบอก Prisma ว่าตารางชุดแรกมีอยู่แล้ว
   >
   > (ไม่ควรรัน `npx prisma db seed` ซ้ำกับฐานข้อมูลที่มีข้อมูลอยู่แล้ว)

5. เริ่มต้นรันเซิร์ฟเวอร์ Backend:
   ```bash
   npm run dev
   ```
   เซิร์ฟเวอร์จะเริ่มทำงานที่ `http://localhost:3000`

---

### 3. ติดตั้งและตั้งค่า Frontend

1. เปิด Terminal ใหม่ เข้าสู่โฟลเดอร์ Frontend และติดตั้ง Dependencies:
   ```bash
   cd Frontend
   npm install
   ```

2. เริ่มต้นรัน Frontend Dev Server:
   ```bash
   npm run dev
   ```
   เปิดเบราว์เซอร์และเข้าไปที่ URL ที่แสดงบนหน้าจอ (เช่น `http://localhost:5173`)

---

## รายการ API Endpoints (REST API Reference)

| Method | Endpoint | รายละเอียด |
| :--- | :--- | :--- |
| GET | `/api/reports` | ดึงรายการแจ้งหายทั้งหมด (รองรับ Filter: `category`, `status`, `search`) |
| GET | `/api/reports/:id` | ดึงรายละเอียดเคสพร้อมรายการเบาะแสทั้งหมด |
| POST | `/api/reports` | บันทึกการแจ้งหายใหม่ |
| PUT | `/api/reports/:id` | แก้ไขข้อมูลการแจ้งหาย |
| PATCH | `/api/reports/:id/status` | อัปเดตสถานะของเคส (`LOST` หรือ `FOUND`) |
| DELETE | `/api/reports/:id` | ลบรายการแจ้งหายพร้อมเบาะแสที่เกี่ยวข้อง |
| POST | `/api/clues` | ส่งเบาะแสให้กับเคส (ตรวจสอบสถานะว่าปิดเคสแล้วหรือไม่) |
| PUT | `/api/clues/:id` | แก้ไขข้อมูลเบาะแส |
| DELETE | `/api/clues/:id` | ลบข้อมูลเบาะแส |
| GET | `/api/users/:userId/history` | ดึงประวัติเบาะแสและโพสต์ของผู้ใช้ |
| GET | `/api/users/:userId/reports` | ดึงรายการแจ้งหายของผู้ใช้ (หน้า My Lost) |
| POST | `/api/auth/register` | สมัครสมาชิกผู้ใช้ใหม่ |
| POST | `/api/auth/login` | เข้าสู่ระบบ |
| GET | `/api/users` | ดึงรายชื่อผู้ใช้ทั้งหมด |

---

## โครงสร้างฐานข้อมูล (Database Schema)

- **User**: จัดเก็บข้อมูลผู้ใช้งาน (`id`, `email`, `password`, `name`, `tel`, `role`, `createdAt`, `updatedAt`)
- **LostReport**: จัดเก็บข้อมูลการแจ้งหาย (`id`, `title`, `category`, `lostDate`, `description`, `lastSeenLocation`, `contactTel`, `imageUrl`, `status`, `userId`, `createdAt`, `updatedAt`)
- **Clue**: จัดเก็บเบาะแส (`id`, `message`, `imageUrl`, `location`, `showTel`, `reportId`, `userId`, `createdAt`)
- **Enums**:
  - `Role`: `USER`, `ADMIN`
  - `Category`: `PERSON`, `PET`, `ITEM`
  - `ReportStatus`: `LOST`, `FOUND`
