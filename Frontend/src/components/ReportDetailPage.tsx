import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { ArrowLeft, Phone } from "lucide-react";
import { ApiError, getReportById } from "../services/api";
import type { ReportDetail } from "../types";
import ClueCard from "./report/ClueCard";
import ClueForm from "./report/ClueForm";
import Photo from "./report/Photo";
import { CATEGORY_LABEL, formatDateTime } from "./report/utils";

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-x-4 gap-y-0.5 py-3 border-t border-blue-100 first:border-t-0">
      <dt className="text-sm font-semibold text-gray-700">{label}</dt>
      <dd className="min-w-0 text-sm text-gray-900 leading-relaxed whitespace-pre-line break-words">
        {children}
      </dd>
    </div>
  );
}

/** ปุ่มกลับอยู่มุมซ้ายบนของพื้นที่ content ส่วนเนื้อหาจัดกึ่งกลางอยู่ด้านล่าง */
function DetailLayout({
  onBack,
  children,
}: {
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 mb-4 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden />
        กลับ
      </button>
      <div className="mx-auto max-w-3xl">{children}</div>
    </div>
  );
}

export default function ReportDetailPage() {
  // อ่านค่า :id จาก URL (/reports/:id)
  const { id } = useParams();
  const reportId = Number(id);
  const isValidId = Number.isInteger(reportId) && reportId > 0;

  const navigate = useNavigate();

  const {
    data: report,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<ReportDetail>({
    queryKey: ["report", reportId],
    queryFn: () => getReportById(reportId),
    enabled: isValidId,
    // 404 ไม่ต้อง retry เพราะลองกี่ครั้งผลก็เหมือนเดิม
    retry: (failureCount, err) =>
      !(err instanceof ApiError && err.status === 404) && failureCount < 2,
  });

  // มาจากลิงก์ /reports/:id#clue-<id> → เลื่อนไปที่เบาะแสนั้นและไฮไลต์ไว้
  const { hash } = useLocation();
  const targetClueId = /^#clue-(\d+)$/.test(hash) ? Number(hash.slice(6)) : null;
  const clueLoaded = report !== undefined;
  useEffect(() => {
    if (targetClueId === null || !clueLoaded) return;
    document
      .getElementById(`clue-${targetClueId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [targetClueId, clueLoaded]);

  // กลับหน้าก่อนหน้า ถ้าเปิดหน้านี้ตรง ๆ (ไม่มีประวัติ) ให้กลับ Dashboard
  const goBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate("/");
  };

  if (!isValidId) {
    return (
      <DetailLayout onBack={goBack}>
        <div className="text-center py-12 bg-white/70 rounded-3xl border border-gray-200">
          <p className="font-semibold text-gray-800">ลิงก์ไม่ถูกต้อง</p>
        </div>
      </DetailLayout>
    );
  }

  if (isLoading) {
    return (
      <DetailLayout onBack={goBack}>
        <div className="bg-[#f0f8ff] rounded-[32px] p-8 animate-pulse space-y-4">
          <div className="h-6 bg-blue-100 rounded w-1/2 mx-auto" />
          <div className="h-64 bg-blue-100 rounded-[18px] w-64 mx-auto" />
          <div className="h-4 bg-blue-100 rounded w-3/4" />
          <div className="h-4 bg-blue-100 rounded w-2/3" />
        </div>
      </DetailLayout>
    );
  }

  if (isError || !report) {
    const notFound = error instanceof ApiError && error.status === 404;
    return (
      <DetailLayout onBack={goBack}>
        <div className="text-center py-12 bg-white/70 rounded-3xl border border-gray-200">
          <p className="font-semibold text-gray-800">
            {notFound ? "ไม่พบรายการแจ้งหายนี้" : "โหลดรายละเอียดไม่สำเร็จ"}
          </p>
          {!notFound && (
            <>
              <p className="text-sm text-gray-500 mt-1">
                ตรวจสอบว่า Backend ทำงานอยู่ที่ http://localhost:3000
                แล้วลองอีกครั้ง
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-4 px-5 py-2 rounded-xl text-sm font-medium bg-[#1a1a1a] text-white hover:bg-black transition-colors cursor-pointer"
              >
                ลองอีกครั้ง
              </button>
            </>
          )}
        </div>
      </DetailLayout>
    );
  }

  const isFound = report.status === "FOUND";

  return (
    <DetailLayout onBack={goBack}>
      {/* การ์ดรายละเอียดเคส */}
      <section className="bg-[#f0f8ff] rounded-[32px] p-6 md:p-8 border border-blue-100/60 shadow-sm">
            <div className="text-center">
              <h2 className="text-xl md:text-2xl font-bold text-[#1a1a1a] leading-snug break-words">
                {report.title}
              </h2>
              <span
                className={`inline-block mt-2 px-3 py-0.5 rounded-full text-xs font-semibold ${
                  isFound
                    ? "bg-green-600 text-white"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {isFound ? "พบแล้ว" : "กำลังตามหา"}
              </span>
            </div>

            <Photo
              src={report.imageUrl}
              alt={report.title}
              className="w-full max-w-sm h-72 mx-auto mt-5 rounded-[18px]"
            />

            <dl className="mt-6">
              <InfoRow label="ประเภทสิ่งที่หาย">
                {CATEGORY_LABEL[report.category]}
              </InfoRow>
              <InfoRow label="วันที่หาย">{formatDateTime(report.lostDate)}</InfoRow>
              <InfoRow label="รายละเอียด">{report.description}</InfoRow>
              <InfoRow label="พบเห็นล่าสุด">{report.lastSeenLocation}</InfoRow>
              <InfoRow label="ติดต่อหากพบ">
                <a
                  href={`tel:${report.contactTel.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden />
                  {report.contactTel}
                </a>
              </InfoRow>
              <InfoRow label="ผู้แจ้ง">{report.user.name}</InfoRow>
            </dl>
      </section>

      {/* เบาะแสที่ได้รับ */}
      <section className="mt-8" aria-labelledby="clues-heading">
        <div className="flex items-center justify-between mb-4">
          <h3 id="clues-heading" className="text-lg font-bold text-gray-900">
            เบาะแสที่ได้รับ
          </h3>
          <span className="text-sm text-gray-500">
            ({report.clues.length} รายการ)
          </span>
        </div>

        {isFound ? (
          <div
            role="status"
            className="mb-6 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-800"
          >
            เคสนี้พบแล้ว จึงปิดรับเบาะแสใหม่ หากต้องการรับเบาะแสต่อ
            ให้กด “เปิดเคสอีกครั้ง” ที่ด้านบน
          </div>
        ) : (
          <ClueForm reportId={report.id} />
        )}

        {report.clues.length === 0 ? (
          <div className="text-center py-10 bg-white/60 rounded-2xl border border-dashed border-gray-300 text-gray-500">
            ยังไม่มีเบาะแสสำหรับรายการนี้
          </div>
        ) : (
          <div className="space-y-4 mt-4">
            {report.clues.map((clue) => (
              <ClueCard
                key={clue.id}
                clue={clue}
                highlighted={targetClueId === clue.id}
              />
            ))}
          </div>
        )}
      </section>
    </DetailLayout>
  );
}
