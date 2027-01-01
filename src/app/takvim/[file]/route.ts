import { buildExamCalendar, exams } from '@/data/exams';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return exams.map((exam) => ({ file: `${exam.id}-2027.ics` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const exam = exams.find((e) => `${e.id}-2027.ics` === file);
  if (!exam) return new Response('Takvim bulunamadı', { status: 404 });

  return new Response(buildExamCalendar(exam), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `inline; filename="${file}"`,
      'X-Robots-Tag': 'noindex'
    }
  });
}
