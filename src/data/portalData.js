import {
  Bot,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  Code2,
  Cpu,
  Download,
  FileText,
  Gauge,
  Megaphone,
  Microchip,
  Plane,
  PlayCircle,
  RadioTower,
  Rocket,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
  Video,
  Zap,
} from 'lucide-react';

export const student = {
  name: 'Aiden Tan',
  level: 'Primary 5',
  className: 'STEM Explorers A',
  avatar: 'AT',
  streak: 8,
};

export const features = [
  { icon: ClipboardCheck, label: 'Structured class materials' },
  { icon: Bot, label: 'Robotics learning' },
  { icon: BrainCircuit, label: 'AI & coding lessons' },
  { icon: Users, label: 'Teacher-led learning spaces' },
];

export const stats = [
  { label: 'Course progress', value: '74%', icon: Gauge, color: 'from-red-500 to-rose-600' },
  { label: 'Lessons done', value: '28', icon: ClipboardCheck, color: 'from-zinc-800 to-zinc-600' },
  { label: 'Challenge stars', value: '142', icon: Sparkles, color: 'from-amber-400 to-orange-500' },
  { label: 'Team rank', value: '#3', icon: Rocket, color: 'from-sky-500 to-cyan-500' },
];

export const quickAccess = [
  { title: 'Drone Missions', icon: Plane, tone: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-200' },
  { title: 'Robotics Lab', icon: Bot, tone: 'bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100' },
  { title: 'Arduino Coding', icon: Cpu, tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200' },
  { title: 'AI Learning', icon: BrainCircuit, tone: 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-200' },
  { title: 'micro:bit Projects', icon: Microchip, tone: 'bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-200' },
  { title: 'Class Notes', icon: FileText, tone: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-200' },
  { title: 'Challenges', icon: Zap, tone: 'bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-200' },
];

export const courses = [
  {
    id: 'drone',
    title: 'Drone Technology',
    teacher: 'Ms. Lim',
    progress: 68,
    tag: 'Flight Systems',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=900&q=80',
    icon: Plane,
  },
  {
    id: 'robotics',
    title: 'Robotics',
    teacher: 'Mr. Kumar',
    progress: 82,
    tag: 'Sensors & Motion',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
    icon: Bot,
  },
  {
    id: 'arduino',
    title: 'Arduino',
    teacher: 'Ms. Wong',
    progress: 54,
    tag: 'Electronics',
    image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=900&q=80',
    icon: Cpu,
  },
  {
    id: 'ai',
    title: 'AI Fundamentals',
    teacher: 'Dr. Sara',
    progress: 43,
    tag: 'Smart Machines',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    icon: BrainCircuit,
  },
  {
    id: 'microbit',
    title: 'micro:bit',
    teacher: 'Mr. Chan',
    progress: 76,
    tag: 'Creative Coding',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    icon: Microchip,
  },
  {
    id: 'python',
    title: 'Python Coding',
    teacher: 'Ms. Nadia',
    progress: 61,
    tag: 'Problem Solving',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    icon: Code2,
  },
];

export const lessons = [
  {
    title: "Today's Lesson",
    subtitle: 'Build a line-following robot',
    time: '10:00 AM - 11:30 AM',
    icon: Bot,
    checklist: ['Calibrate IR sensors', 'Upload movement code', 'Test on track A'],
  },
  {
    title: 'Next Activity',
    subtitle: 'Drone hover challenge',
    time: 'Friday, 2:00 PM',
    icon: Plane,
    checklist: ['Safety briefing', 'Controller practice', 'Team scoring'],
  },
];

export const notes = [
  {
    title: 'Arduino LED Traffic Light',
    category: 'Arduino',
    type: 'PDF',
    size: '2.4 MB',
    updated: 'Today',
    icon: FileText,
  },
  {
    title: 'Drone Safety Checklist',
    category: 'Drone',
    type: 'PDF',
    size: '1.8 MB',
    updated: 'Yesterday',
    icon: ShieldCheck,
  },
  {
    title: 'AI Image Classifier Steps',
    category: 'AI',
    type: 'Slides',
    size: '4.1 MB',
    updated: 'May 5',
    icon: BrainCircuit,
  },
  {
    title: 'micro:bit Radio Signals',
    category: 'micro:bit',
    type: 'PDF',
    size: '3.2 MB',
    updated: 'May 2',
    icon: RadioTower,
  },
];

export const videos = [
  { title: 'Sensor Basics in 5 Minutes', duration: '05:12', module: 'Robotics', icon: PlayCircle },
  { title: 'Writing Your First Arduino Loop', duration: '07:45', module: 'Arduino', icon: Video },
  { title: 'How Drones Stay Balanced', duration: '06:20', module: 'Drone', icon: Plane },
];

export const activities = [
  { title: 'Mini Sumo Robot Test', date: 'Mon 9:30 AM', status: 'Lab' },
  { title: 'Python Puzzle Day', date: 'Wed 11:00 AM', status: 'Challenge' },
  { title: 'Parent Showcase Prep', date: 'Fri 3:00 PM', status: 'Team' },
];

export const adminActions = [
  { title: 'Upload notes', description: 'Share PDFs, worksheets, and slides.', icon: UploadCloud },
  { title: 'Upload videos', description: 'Add teacher walkthroughs and demos.', icon: Video },
  { title: 'Create lessons', description: 'Plan objectives, steps, and quizzes.', icon: CalendarClock },
  { title: 'Broadcast announcements', description: 'Send reminders to all students.', icon: Megaphone },
  { title: 'Manage students', description: 'Update classes and learning groups.', icon: Users },
  { title: 'View class activity', description: 'Track progress and participation.', icon: Gauge },
];

export const classroomFiles = [
  { name: 'Line follower wiring diagram.pdf', type: 'PDF', icon: Download },
  { name: 'starter-code.ino', type: 'Arduino', icon: Code2 },
  { name: 'track-test-score-sheet.pdf', type: 'Worksheet', icon: FileText },
];

export const notifications = [
  'Drone safety briefing starts in 15 minutes.',
  'Ms. Lim added a new Arduino note.',
  'Your robotics challenge score improved.',
];

export const recentNotes = notes.slice(0, 3);
export const categories = ['All', 'Robotics', 'Drone', 'Arduino', 'AI', 'micro:bit'];
