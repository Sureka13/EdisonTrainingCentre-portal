import { Megaphone } from 'lucide-react';

export default function AnnouncementBanner() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-edison-red to-edison-redDark p-5 text-white shadow-glow">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
          <Megaphone size={24} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-100">Announcement</p>
          <h2 className="mt-1 text-xl font-extrabold">Bring your robot chassis kit for today&apos;s lab session.</h2>
        </div>
      </div>
    </div>
  );
}
