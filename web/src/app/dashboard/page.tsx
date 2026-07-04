import { getVisitSummary, getBreakdown } from "@/lib/db/visits";
import { listRecruiterLinksWithStats } from "@/lib/db/recruiterLinks";
import { StatsCards } from "@/components/dashboard/StatsCards/StatsCards";
import { BreakdownList } from "@/components/dashboard/BreakdownList/BreakdownList";
import { CreateLinkForm } from "@/components/dashboard/CreateLinkForm/CreateLinkForm";
import { RecruiterLinksTable } from "@/components/dashboard/RecruiterLinksTable/RecruiterLinksTable";
import { RefreshContentButton } from "@/components/dashboard/RefreshContentButton/RefreshContentButton";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [summary, devices, browsers, countries, links] = await Promise.all([
    getVisitSummary(),
    getBreakdown("device_type"),
    getBreakdown("browser"),
    getBreakdown("ip_country"),
    listRecruiterLinksWithStats(),
  ]);

  return (
    <div>
      <StatsCards summary={summary} />
      <section className={styles.breakdowns}>
        <BreakdownList title="Dispositivo" rows={devices} />
        <BreakdownList title="Navegador" rows={browsers} />
        <BreakdownList title="País" rows={countries} />
      </section>
      <section>
        <h2 className={styles.sectionTitle}>Links de reclutador</h2>
        <CreateLinkForm />
        <RecruiterLinksTable links={links} />
      </section>
      <section>
        <h2 className={styles.sectionTitle}>Contenido (Notion)</h2>
        <RefreshContentButton />
      </section>
    </div>
  );
}
