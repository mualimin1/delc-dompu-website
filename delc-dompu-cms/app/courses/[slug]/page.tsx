import { getCourseBySlug } from '../../../lib/courses';

export default async function CourseDetail({ params }: { params: { slug: string } }) {
  const course = await getCourseBySlug(params.slug);

  if (!course) return <div className="container mx-auto px-6 py-12">Course not found</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold">{course.title}</h1>
      <p className="text-slate-600 mt-2">{course.description}</p>
      <div className="mt-6">Durasi: {course.length} • Harga: {course.price}</div>
    </div>
  );
}
