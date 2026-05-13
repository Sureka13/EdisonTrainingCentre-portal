import { ArrowRight, Flame } from 'lucide-react';
import AnnouncementBanner from '../components/AnnouncementBanner.jsx';
import DashboardStats from '../components/DashboardStats.jsx';
import LessonCard from '../components/LessonCard.jsx';
import LinkButton from '../components/LinkButton.jsx';
import PageTransition from '../components/PageTransition.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useAuth } from '../hooks/useAuth.jsx';
import { activities, courses, lessons, quickAccess, recentNotes, student } from '../data/portalData.js';

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const activeStudent = currentUser || student;

  return (
    <PageTransition>
      <div className="space-y-8">
        <section className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-200">{activeStudent.level}</p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Welcome back, {activeStudent.name}.</h1>
              <p className="mt-3 max-w-2xl text-slate-300">Your STEM lab is ready. Continue today&apos;s robotics lesson, open class notes, or jump into a challenge.</p>
            </div>
            <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
              <Flame className="text-red-200" size={28} />
              <div>
                <p className="text-2xl font-extrabold">{student.streak} days</p>
                <p className="text-sm font-semibold text-slate-300">Learning streak</p>
              </div>
            </div>
          </div>
        </section>

        <DashboardStats />
        <AnnouncementBanner />

        <section>
          <SectionHeader
            eyebrow="Lesson Space"
            title="Today's Lesson"
            action={
              <LinkButton to="/classroom" icon={ArrowRight}>Open classroom</LinkButton>
            }
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {lessons.map((lesson) => (
              <LessonCard key={lesson.subtitle} lesson={lesson} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Fast Launch" title="Quick Access Buttons" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickAccess.map((item) => (
              <button
                key={item.title}
                className={`flex min-h-28 items-center gap-4 rounded-3xl border border-slate-200 p-5 text-left shadow-soft transition hover:-translate-y-1 hover:shadow-glow dark:border-white/10 ${item.tone}`}
              >
                <item.icon size={28} />
                <span className="text-lg font-extrabold">{item.title}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <section>
            <SectionHeader eyebrow="My Courses" title="Keep Building" />
            <div className="grid gap-4 md:grid-cols-3">
              {courses.slice(0, 3).map((course) => (
                <div key={course.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
                  <course.icon className="text-edison-red" size={26} />
                  <h3 className="mt-4 font-extrabold text-slate-950 dark:text-white">{course.title}</h3>
                  <div className="mt-4 h-2 rounded-full bg-slate-100 dark:bg-white/10">
                    <div className="h-full rounded-full bg-edison-red" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section>
            <SectionHeader eyebrow="Recent Notes" title="Latest Materials" />
            <div className="space-y-3">
              {recentNotes.map((note) => (
                <div key={note.title} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                  <note.icon className="text-edison-red" size={22} />
                  <div>
                    <p className="font-extrabold text-slate-950 dark:text-white">{note.title}</p>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{note.updated}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section>
          <SectionHeader eyebrow="Calendar" title="Upcoming Activities" />
          <div className="grid gap-4 md:grid-cols-3">
            {activities.map((activity) => (
              <div key={activity.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-edison-red dark:bg-red-500/10">
                  {activity.status}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-950 dark:text-white">{activity.title}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{activity.date}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
