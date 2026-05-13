import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import NotesCard from '../components/NotesCard.jsx';
import PageTransition from '../components/PageTransition.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import VideoCard from '../components/VideoCard.jsx';
import { categories, notes, videos } from '../data/portalData.js';

export default function NotesMaterialsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filteredNotes = useMemo(
    () =>
      notes.filter((note) => {
        const matchesQuery = note.title.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = category === 'All' || note.category === category;
        return matchesQuery && matchesCategory;
      }),
    [query, category],
  );

  return (
    <PageTransition>
      <div className="space-y-8">
        <SectionHeader eyebrow="Library" title="Notes & Materials" />
        <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-col gap-4 lg:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <Search size={18} className="text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400"
                placeholder="Search notes, PDFs, worksheets..."
              />
            </label>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                    category === item
                      ? 'bg-edison-red text-white shadow-glow'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Downloads" title="Class Notes" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {filteredNotes.map((note) => (
              <NotesCard key={note.title} note={note} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Video Section" title="Teacher Walkthroughs" />
          <div className="grid gap-4 lg:grid-cols-3">
            {videos.map((video) => (
              <VideoCard key={video.title} video={video} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
