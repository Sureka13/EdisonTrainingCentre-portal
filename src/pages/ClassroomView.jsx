import { HelpCircle, PlayCircle } from 'lucide-react';
import Button from '../components/Button.jsx';
import PageTransition from '../components/PageTransition.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { classroomFiles, lessons, videos } from '../data/portalData.js';

export default function ClassroomView() {
  const lesson = lessons[0];

  return (
    <PageTransition>
      <div className="space-y-8">
        <section className="overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-soft">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_360px]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-200">Classroom View</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight">{lesson.subtitle}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Follow the teacher&apos;s instructions, open each file when asked, and test your robot only inside the marked track area.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button icon={PlayCircle}>Start lesson</Button>
                <Button icon={HelpCircle} variant="secondary">Quiz</Button>
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-red-200">Today&apos;s Instructions</p>
              <div className="mt-4 space-y-3">
                {lesson.checklist.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-edison-red text-sm font-extrabold">{index + 1}</span>
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <section>
            <SectionHeader eyebrow="Files" title="Lesson Files" />
            <div className="space-y-3">
              {classroomFiles.map((file) => (
                <button key={file.name} className="flex w-full items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-soft transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/5">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-edison-red dark:bg-red-500/10">
                    <file.icon size={22} />
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-950 dark:text-white">{file.name}</p>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{file.type}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section>
            <SectionHeader eyebrow="Videos" title="Watch With Your Teacher" />
            <div className="grid gap-4 md:grid-cols-3">
              {videos.map((video) => (
                <article key={video.title} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-white/5">
                  <div className="grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-slate-950 to-edison-red text-white">
                    <video.icon size={30} />
                  </div>
                  <h3 className="mt-4 font-extrabold text-slate-950 dark:text-white">{video.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{video.duration}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
