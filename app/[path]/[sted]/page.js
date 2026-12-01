// mesterokta.no/mo26/<sted>: arkivert utgave
import { notFound } from 'next/navigation';
import MoPage from '@/components/MoPage';
import { moPage, parseArchive } from '@/lib/data';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { path, sted } = await params;
  const year = parseArchive(path);
  const d = year && await moPage(sted, year);
  return d?.series ? { title: `${d.series.name} ${year}` } : {};
}

export default async function Page({ params }) {
  const { path, sted } = await params;
  const year = parseArchive(path);
  if (!year) notFound();
  const data = await moPage(sted, year);
  if (!data?.series) notFound();
  return <MoPage data={{ ...data, series: { ...data.series, archive: true } }} />;
}
