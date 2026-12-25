import PrizesSection from '../components/PrizesSection';

/**
 * Standalone page wrapper for `/prizes` routing.
 * Mount directly inside your main club router alongside `SchedulePage`.
 */
export default function PrizesPage() {
  return (
    <main className="bg-[#0e0b20]">
      <PrizesSection />
    </main>
  );
}
