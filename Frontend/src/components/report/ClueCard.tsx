import { MapPin, Phone, User } from "lucide-react";
import type { Clue } from "../../types";
import Photo from "./Photo";
import { formatDateTime } from "./utils";

interface ClueCardProps {
  clue: Clue;
  /** true เมื่อเปิดหน้านี้มาจากลิงก์ #clue-<id> (เช่นกดจากหน้า History) */
  highlighted?: boolean;
}

export default function ClueCard({ clue, highlighted = false }: ClueCardProps) {
  return (
    <article
      id={`clue-${clue.id}`}
      className={`scroll-mt-24 bg-[#f0f8ff] rounded-[28px] border p-5 md:p-6 transition-all ${
        highlighted
          ? "border-blue-500 ring-4 ring-blue-300/60"
          : "border-blue-100/60"
      }`}
    >
      {clue.imageUrl && (
        <Photo
          src={clue.imageUrl}
          alt={`ภาพเบาะแสจาก ${clue.user.name}`}
          natural
          className="mx-auto rounded-[18px] mb-4"
        />
      )}

      <p className="text-sm text-gray-900 leading-relaxed whitespace-pre-line break-words">
        {clue.message}
      </p>

      {clue.location && (
        <p className="mt-3 flex items-start gap-1.5 text-sm text-gray-700">
          <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
          <span className="min-w-0 break-words">
            <span className="font-semibold">เจอที่:</span> {clue.location}
          </span>
        </p>
      )}

      <footer className="mt-4 pt-3 border-t border-blue-100 flex items-center justify-between gap-3 text-xs text-gray-600">
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="w-6 h-6 shrink-0 rounded-full bg-black text-white flex items-center justify-center">
            <User className="w-3.5 h-3.5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block break-words">จาก {clue.user.name}</span>
            {clue.user.tel && (
              <a
                href={`tel:${clue.user.tel.replace(/[^0-9+]/g, "")}`}
                className="mt-0.5 inline-flex items-center gap-1 text-blue-700 hover:underline"
              >
                <Phone className="w-3 h-3" aria-hidden />
                {clue.user.tel}
              </a>
            )}
          </span>
        </span>
        <time dateTime={clue.createdAt}>{formatDateTime(clue.createdAt)}</time>
      </footer>
    </article>
  );
}
