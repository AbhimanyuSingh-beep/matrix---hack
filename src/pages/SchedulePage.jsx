import TimelineSection from '../components/TimelineSection';

/**
 * Standalone page wrapper for `/schedule` routing.
 * Mount this directly inside your main club router (e.g. React Router).
 */
export default function SchedulePage() {
  return (
    <main className="bg-[#0e0b20]">
      <TimelineSection />
    </main>
  );
}
