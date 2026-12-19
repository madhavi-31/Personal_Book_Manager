import EditBookContent from "@/components/EditBookContent";

export const instant = false;

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <EditBookContent id={id} />;
}
