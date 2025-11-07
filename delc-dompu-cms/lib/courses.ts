import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDir = path.join(process.cwd(), 'content', 'courses');

export function getAllCourses() {
  if (!fs.existsSync(contentDir)) return [];
  const files = fs.readdirSync(contentDir);
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(contentDir, file), 'utf-8');
    const { data } = matter(raw);
    return {
      title: data.title,
      slug: file.replace(/\.mdx?$/, ''),
      level: data.level,
      length: data.length,
      price: data.price,
      description: data.description,
      thumbnail: data.thumbnail || '/uploads/default-course.jpg',
    };
  });
}

export function getCourseBySlug(slug: string) {
  const p = path.join(contentDir, `${slug}.md`);
  if (!fs.existsSync(p)) return null;
  const raw = fs.readFileSync(p, 'utf-8');
  const { data } = matter(raw);
  return {
    title: data.title,
    slug,
    level: data.level,
    length: data.length,
    price: data.price,
    description: data.description,
    thumbnail: data.thumbnail,
  };
}
