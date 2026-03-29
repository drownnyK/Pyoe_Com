import { DetailedGuide } from "@/components/DetailedGuide";

export default async function GuideBySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DetailedGuide slug={slug} />;
}
