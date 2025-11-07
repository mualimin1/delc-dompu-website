import Link from 'next/link';
import { getAllCourses } from '../../lib/courses';

export default async function CoursesPage() {
  const courses = await getAllCourses();

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold">Kursus</h1>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c) => (
          <article key={c.slug} className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{c.description}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-sm">{c.length}</span>
              <Link href={`/courses/${c.slug}`} className="px-3 py-2 bg-sky-600 text-white rounded">Lihat</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
