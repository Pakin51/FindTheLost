import { useState } from "react";
import { Link } from "react-router";
import { MapPin, Pencil, Trash2 } from "lucide-react";
import { useDeleteClue, useUpdateClue } from "../../hooks/useReportMutations";
import type { MyClue } from "../../types";
import ConfirmDialog from "../mylost/ConfirmDialog";
import { CATEGORY_LABEL, STATUS_LABEL } from "./labels";
import ClueEditModal from "./ClueEditModal";

type OpenDialog = "edit" | "delete" | null;

/**
 * การ์ดเบาะแส 1 รายการในหน้า History
 * - กดที่ชื่อเคส / ข้อความเบาะแส / รูป → ไปหน้า detail ของเคส และเลื่อนไปที่เบาะแสนี้ (/reports/:id#clue-:clueId)
 * - ปุ่มแก้ไข / ลบ มุมขวาบน เหมือนการ์ดในหน้า My Lost
 */
export default function HistoryClueCard({ clue }: { clue: MyClue }) {
  const [open, setOpen] = useState<OpenDialog>(null);

  const updateMutation = useUpdateClue(clue.report.id, clue.id);
  const deleteMutation = useDeleteClue(clue.report.id);

  const close = () => {
    updateMutation.reset();
    deleteMutation.reset();
    setOpen(null);
  };

  const target = { pathname: `/reports/${clue.report.id}`, hash: `#clue-${clue.id}` };

  return (
    <li className="relative bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
      <div className="pr-20">
        <Link to={`/reports/${clue.report.id}`} className="font-semibold text-[#1a1a1a] hover:underline">
          {clue.report.title}
        </Link>
        <p className="text-xs text-gray-500 mt-0.5">
          {CATEGORY_LABEL[clue.report.category]} · {STATUS_LABEL[clue.report.status]}
        </p>
        <span className="block text-xs text-gray-400 mt-0.5">
          {new Date(clue.createdAt).toLocaleString("th-TH")}
        </span>
      </div>

      {/* ส่วน comment: คลิกแล้วไปหน้า detail ที่เบาะแสนี้ */}
      <Link
        to={target}
        title="ดูเบาะแสนี้ในหน้ารายละเอียด"
        className="block mt-3 -mx-2 px-2 py-2 rounded-xl hover:bg-blue-50 transition-colors"
      >
        <p className="text-sm text-gray-700 whitespace-pre-line break-words">{clue.message}</p>
        {clue.location && (
          <p className="mt-1 text-xs text-gray-500 inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden />
            <span>{clue.location}</span>
          </p>
        )}
        {clue.imageUrl && (
          <img src={clue.imageUrl} alt="" className="mt-3 block w-auto h-auto max-w-full rounded-lg" />
        )}
      </Link>

      {/* ปุ่มแก้ไข / ลบ มุมขวาบน */}
      <div className="absolute top-3 right-3 flex gap-1">
        <button
          type="button"
          onClick={() => setOpen("edit")}
          aria-label="แก้ไขเบาะแส"
          title="แก้ไข"
          className="p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-blue-700 transition-colors cursor-pointer"
        >
          <Pencil className="w-4 h-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => setOpen("delete")}
          aria-label="ลบเบาะแส"
          title="ลบ"
          className="p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-red-600 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" aria-hidden />
        </button>
      </div>

      {open === "edit" && (
        <ClueEditModal
          clue={clue}
          pending={updateMutation.isPending}
          error={updateMutation.error}
          onClose={close}
          onSubmit={(input) => updateMutation.mutate(input, { onSuccess: close })}
        />
      )}

      {open === "delete" && (
        <ConfirmDialog
          title={
            <>
              Delete this clue?
              <span className="block mt-2 text-sm font-normal text-gray-600 break-words">
                เบาะแสนี้จะถูกลบ และย้อนกลับไม่ได้
              </span>
            </>
          }
          confirmLabel="Delete"
          pending={deleteMutation.isPending}
          error={deleteMutation.error}
          onCancel={close}
          onConfirm={() => deleteMutation.mutate(clue.id, { onSuccess: close })}
        />
      )}
    </li>
  );
}
