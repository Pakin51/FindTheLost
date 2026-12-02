import { useQuery } from '@tanstack/react-query';
import { getReports } from '../services/api';
import HeroBanner from './HeroBanner';
import ReportSection from './ReportSection';
import type { LostReport } from '../types';

export default function Dashboard() {
  const {
    data: reports = [],
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery<LostReport[]>({
    queryKey: ['reports'],
    queryFn: () => getReports(),
  });

  // แยกข้อมูลตามประเภท 3 หมวดหมู่
  const personReports = reports.filter((r) => r.category === 'PERSON');
  const petReports = reports.filter((r) => r.category === 'PET');
  const itemReports = reports.filter((r) => r.category === 'ITEM');

  return (
    <div className="flex-1 pb-16">
      {/* 1. กล่องแนะนำ Website ด้านบน */}
      <HeroBanner />

      {isError ? (
        // 2. กรณีโหลดข้อมูลไม่สำเร็จ (เช่น Backend ไม่ทำงาน / เครือข่ายล้มเหลว)
        <div
          role="alert"
          className="text-center py-12 bg-white/70 rounded-3xl border border-gray-200"
        >
          <p className="font-semibold text-gray-800">โหลดรายการแจ้งหายไม่สำเร็จ</p>
          <p className="text-sm text-gray-500 mt-1">
            ตรวจสอบการเชื่อมต่อเครือข่ายหรือว่า Backend ทำงานอยู่ แล้วลองอีกครั้ง
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-4 px-5 py-2 rounded-full text-sm font-medium bg-[#1a1a1a] text-white hover:bg-black transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isFetching ? 'กำลังลองใหม่...' : 'ลองอีกครั้ง'}
          </button>
        </div>
      ) : (
        <>
          {/* 2. รายการแจ้งของหาย แยก 3 ประเภท (4 รายการต่อแถว) */}
          <ReportSection
            title="คนหาย"
            reports={personReports}
            isLoading={isLoading}
          />

          <ReportSection
            title="สัตว์หาย"
            reports={petReports}
            isLoading={isLoading}
          />

          <ReportSection
            title="สิ่งของหาย"
            reports={itemReports}
            isLoading={isLoading}
          />
        </>
      )}
    </div>
  );
}
