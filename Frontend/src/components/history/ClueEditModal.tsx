import { useState, type FormEvent, type ReactNode } from "react";
import type { MyClue, UpdateClueInput } from "../../types";
import ErrorNotice from "../report/ErrorNotice";
import { useAuthStore } from "../../stores/useAuthStore";
import Modal from "../mylost/Modal";

const MESSAGE_MAX_LENGTH = 1000;

const fieldClass =
  "w-full px-4 py-2 text-sm rounded-full bg-white text-gray-900 border border-transparent placeholder:text-gray-400 focus:outline-none focus:border-blue-400 disabled:opacity-60";
const areaClass = fieldClass.replace("rounded-full", "rounded-2xl") + " resize-none";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

interface ClueEditModalProps {
  clue: MyClue;
  pending: boolean;
  error: unknown;
  onSubmit: (input: UpdateClueInput) => void;
  onClose: () => void;
}

/** popup แก้ไขเบาะแส (หน้า History) หน้าตาเดียวกับ Edit Lost ของหน้า My Lost */
export default function ClueEditModal({ clue, pending, error, onSubmit, onClose }: ClueEditModalProps) {
  const user = useAuthStore((s) => s.user);
  const hasTel = Boolean(user?.tel?.trim());

  const [message, setMessage] = useState(clue.message);
  const [location, setLocation] = useState(clue.location ?? "");
  const [imageUrl, setImageUrl] = useState(clue.imageUrl ?? "");
  const [showTel, setShowTel] = useState(clue.showTel);

  const canSubmit = message.trim().length > 0 && !pending;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      message: message.trim(),
      location: location.trim(),
      imageUrl: imageUrl.trim(),
      showTel: hasTel && showTel,
    });
  };

  return (
    <Modal
      labelledBy="clue-edit-title"
      onClose={onClose}
      locked={pending}
      className="max-w-lg bg-[#f0f8ff] rounded-[28px] border border-gray-300 px-6 py-6 sm:px-8"
    >
      <form onSubmit={handleSubmit}>
        <h2 id="clue-edit-title" className="text-lg font-bold text-[#1a1a1a] mb-1">
          Edit Clue
        </h2>
        <p className="text-xs text-gray-500 mb-5 truncate">เคส: {clue.report.title}</p>

        <div className="space-y-4">
          <Field id="clue-edit-message" label="Message">
            <textarea
              id="clue-edit-message"
              rows={6}
              maxLength={MESSAGE_MAX_LENGTH}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={pending}
              className={areaClass}
            />
            <p className="mt-1 text-right text-xs text-gray-500">
              {message.length}/{MESSAGE_MAX_LENGTH}
            </p>
          </Field>

          <Field id="clue-edit-location" label="Found at">
            <input
              id="clue-edit-location"
              type="text"
              maxLength={300}
              value={location}
              placeholder="ไม่บังคับ"
              onChange={(e) => setLocation(e.target.value)}
              disabled={pending}
              className={fieldClass}
            />
          </Field>

          <Field id="clue-edit-image" label="Picture url">
            <input
              id="clue-edit-image"
              type="url"
              value={imageUrl}
              placeholder="https://... (ไม่บังคับ)"
              onChange={(e) => setImageUrl(e.target.value)}
              disabled={pending}
              className={fieldClass}
            />
          </Field>

          <div>
            <label
              className={`inline-flex items-center gap-2 text-sm ${
                hasTel ? "text-gray-800 cursor-pointer" : "text-gray-400 cursor-not-allowed"
              }`}
            >
              <input
                type="checkbox"
                checked={hasTel && showTel}
                onChange={(e) => setShowTel(e.target.checked)}
                disabled={!hasTel || pending}
                className="w-4 h-4 accent-black"
              />
              ยินยอมที่จะแสดงเบอร์โทรของฉันใต้ชื่อ
            </label>
            {!hasTel && (
              <p className="mt-1 text-xs text-gray-500">บัญชีนี้ยังไม่มีเบอร์โทร จึงเลือกแสดงเบอร์ไม่ได้</p>
            )}
          </div>
        </div>

        <ErrorNotice error={error} />

        <div className="mt-7 flex justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="w-32 py-2 rounded-full bg-[#e8202a] text-white text-sm font-semibold hover:bg-red-700 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-32 py-2 rounded-full bg-[#6b8cff] text-white text-sm font-semibold hover:bg-[#5476f0] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {pending ? "Saving..." : "Confirm"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
