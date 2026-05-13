import CourseCard from '../components/CourseCard.jsx';
import PageTransition from '../components/PageTransition.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { courses } from '../data/portalData.js';

export default function CoursesPage() {
  return (
    <PageTransition>
      <SectionHeader eyebrow="STEM Courses" title="Choose Your Learning Track" />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </PageTransition>
  );
}
