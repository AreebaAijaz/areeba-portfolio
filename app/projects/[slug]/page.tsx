import { permanentRedirect } from "next/navigation";

/** Old URL — project pages now live under /work. */
export default async function OldProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`/work/${slug}`);
}
