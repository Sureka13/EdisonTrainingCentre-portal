import { useEffect, useState } from 'react';
import { BarChart3, Send } from 'lucide-react';
import Button from '../components/Button.jsx';
import PageTransition from '../components/PageTransition.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { usePortalStore } from '../hooks/usePortalStore.jsx';
import { adminActions, activities } from '../data/portalData.js';

export default function TeacherAdminDashboard() {
  const {
    classes,
    students,
    addClass,
    addStudent,
    deactivateStudent,
    reactivateStudent,
    removeStudent,
    resetStudentPassword,
    storeError,
  } = usePortalStore();
  const [newCredentials, setNewCredentials] = useState(null);
  const [formError, setFormError] = useState('');
  const [classForm, setClassForm] = useState({
    name: '',
    level: '',
    teacher: '',
    schedule: '',
    courses: '',
  });
  const [studentForm, setStudentForm] = useState({
    name: '',
    level: 'Primary 5',
    classId: classes[0]?.id || '',
  });

  useEffect(() => {
    if (!studentForm.classId && classes[0]?.id) {
      setStudentForm((current) => ({ ...current, classId: classes[0].id }));
    }
  }, [classes, studentForm.classId]);

  async function handleClassSubmit(event) {
    event.preventDefault();
    setFormError('');

    try {
      const createdClass = await addClass(classForm);
      setClassForm({ name: '', level: '', teacher: '', schedule: '', courses: '' });
      setStudentForm((current) => ({ ...current, classId: createdClass.id }));
    } catch (error) {
      setFormError(error.message);
    }
  }

  async function handleStudentSubmit(event) {
    event.preventDefault();
    setFormError('');

    try {
      const credentials = await addStudent(studentForm);
      setNewCredentials(credentials);
      setStudentForm({ name: '', level: studentForm.level, classId: studentForm.classId });
    } catch (error) {
      setFormError(error.message);
    }
  }

  async function handleResetPassword(studentId) {
    setFormError('');

    try {
      setNewCredentials(await resetStudentPassword(studentId));
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <PageTransition>
      <div className="space-y-8">
        <section className="rounded-[2rem] bg-white p-6 shadow-soft dark:bg-white/5 sm:p-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-edison-red">Teacher Admin</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">Class Control Centre</h1>
              <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
                Prepare lessons, publish materials, monitor activity, and keep students focused during STEM lab time.
              </p>
            </div>
            <Button icon={Send}>Broadcast announcement</Button>
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {adminActions.map((action) => (
            <button
              key={action.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-soft transition hover:-translate-y-1 hover:shadow-glow dark:border-white/10 dark:bg-white/5"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-edison-red dark:bg-red-500/10">
                <action.icon size={24} />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-slate-950 dark:text-white">{action.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{action.description}</p>
            </button>
          ))}
        </div>

        {(formError || storeError) && (
          <div className="rounded-3xl border border-red-100 bg-red-50 p-5 text-sm font-bold text-edison-red dark:border-red-500/20 dark:bg-red-500/10">
            {formError || storeError}
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <SectionHeader eyebrow="Activity" title="Class Activity" />
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.title} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                  <BarChart3 className="text-edison-red" size={22} />
                  <div>
                    <p className="font-extrabold text-slate-950 dark:text-white">{activity.title}</p>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <SectionHeader eyebrow="Uploader" title="Create New Lesson" />
            <div className="grid gap-4">
              {['Lesson title', 'Learning objective', 'Class instructions'].map((label) => (
                <label key={label}>
                  <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">{label}</span>
                  <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5" />
                </label>
              ))}
              <Button className="justify-self-start">Save lesson draft</Button>
            </div>
          </section>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <SectionHeader eyebrow="Classes" title="Create Classes" />
            <form className="grid gap-4" onSubmit={handleClassSubmit}>
              <label>
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Class name</span>
                <input
                  required
                  value={classForm.name}
                  onChange={(event) => setClassForm({ ...classForm, name: event.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                  placeholder="STEM Explorers B"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Level</span>
                  <input
                    required
                    value={classForm.level}
                    onChange={(event) => setClassForm({ ...classForm, level: event.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                    placeholder="Primary 4"
                  />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Teacher</span>
                  <input
                    required
                    value={classForm.teacher}
                    onChange={(event) => setClassForm({ ...classForm, teacher: event.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                    placeholder="Ms. Lim"
                  />
                </label>
              </div>
              <label>
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Schedule</span>
                <input
                  required
                  value={classForm.schedule}
                  onChange={(event) => setClassForm({ ...classForm, schedule: event.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                  placeholder="Saturday 2:00 PM"
                />
              </label>
              <label>
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Courses</span>
                <input
                  required
                  value={classForm.courses}
                  onChange={(event) => setClassForm({ ...classForm, courses: event.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                  placeholder="Robotics, Arduino, AI"
                />
              </label>
              <Button type="submit" className="justify-self-start">Create class</Button>
            </form>

            <div className="mt-6 space-y-3">
              {classes.map((classItem) => (
                <div key={classItem.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-extrabold text-slate-950 dark:text-white">{classItem.name}</p>
                      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                        {classItem.level} / {classItem.teacher} / {classItem.schedule}
                      </p>
                    </div>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-edison-red dark:bg-red-500/10">
                      {students.filter((student) => student.classId === classItem.id).length} students
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <SectionHeader eyebrow="Students" title="Add & Manage Students" />
            <form className="grid gap-4" onSubmit={handleStudentSubmit}>
              <label>
                <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Student full name</span>
                <input
                  required
                  value={studentForm.name}
                  onChange={(event) => setStudentForm({ ...studentForm, name: event.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                  placeholder="Student name"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Level</span>
                  <input
                    required
                    value={studentForm.level}
                    onChange={(event) => setStudentForm({ ...studentForm, level: event.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-white/5"
                    placeholder="Primary 5"
                  />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Class</span>
                  <select
                    required
                    value={studentForm.classId}
                    onChange={(event) => setStudentForm({ ...studentForm, classId: event.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-edison-red dark:border-white/10 dark:bg-[#171923]"
                  >
                    {classes.map((classItem) => (
                      <option key={classItem.id} value={classItem.id}>{classItem.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <Button type="submit" className="justify-self-start">Create student login</Button>
            </form>

            {newCredentials && (
              <div className="mt-5 rounded-3xl border border-red-100 bg-red-50 p-5 dark:border-red-500/20 dark:bg-red-500/10">
                <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-edison-red">New login created</p>
                <p className="mt-2 font-bold text-slate-900 dark:text-white">Username: {newCredentials.username}</p>
                <p className="font-bold text-slate-900 dark:text-white">Password: {newCredentials.password}</p>
              </div>
            )}

            <div className="mt-6 max-h-[520px] space-y-3 overflow-y-auto pr-1">
              {students.map((student) => {
                const classItem = classes.find((item) => item.id === student.classId);

                return (
                  <div key={student.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-extrabold text-slate-950 dark:text-white">{student.name}</p>
                        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                          {student.username} / {student.level} / {classItem?.name || 'No class'}
                        </p>
                        <p className={`mt-2 text-xs font-extrabold uppercase tracking-[0.12em] ${student.status === 'active' ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {student.status}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleResetPassword(student.id)}
                          className="rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-slate-700 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-100 dark:ring-white/10"
                        >
                          Reset
                        </button>
                        {student.status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => deactivateStudent(student.id)}
                            className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-extrabold text-amber-700 dark:bg-amber-500/10 dark:text-amber-200"
                          >
                            Deactivate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => reactivateStudent(student.id)}
                            className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200"
                          >
                            Reactivate
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeStudent(student.id)}
                          className="rounded-xl bg-red-50 px-3 py-2 text-xs font-extrabold text-edison-red dark:bg-red-500/10"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
