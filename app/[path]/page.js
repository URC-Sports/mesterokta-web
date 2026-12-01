// mesterokta.no/<sted>: aktiv (eller kommende) utgave
import { notFound } from 'next/navigation';
import MoPage from '@/components/MoPage';
import { moPage, seriesSessions, mediaUrl } from '@/lib/data';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { path } = await params;
  const d = await moPage(path);
  if (!d?.series) return {};
  const img = mediaUrl(d.content?.photo_path);
  return { title: d.series.name, description: d.content?.card_text || undefined,
    openGraph: { title: d.series.name, description: d.content?.card_text || undefined, images: img ? [img] : undefined } };
}

export default async function Page({ params }) {
  const { path } = await params;
  const data = await moPage(path);
  if (!data?.series) notFound();
  const sessions = await seriesSessions(data.series.slug);
  return <MoPage data={data} sessions={sessions} />;
}
