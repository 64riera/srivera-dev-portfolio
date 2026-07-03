import { notFound } from "next/navigation";
import { getRecruiterLink } from "@/lib/db/recruiterLinks";
import { getVisitsByRecruiterCode } from "@/lib/db/visits";
import { VisitDetailList } from "@/components/dashboard/VisitDetailList/VisitDetailList";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function RecruiterLinkDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const link = await getRecruiterLink(code);
  if (!link) notFound();

  const visits = await getVisitsByRecruiterCode(code);

  return (
    <div>
      <h1 className={styles.title}>{link.label}</h1>
      <VisitDetailList visits={visits} />
    </div>
  );
}
