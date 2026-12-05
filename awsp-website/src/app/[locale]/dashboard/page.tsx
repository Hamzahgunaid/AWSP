import DashboardView from '@/components/Dashboard/DashboardView';
import { donorCount } from '@/lib/figures';

// The donor count is calculated here, on the server, so the project data is not
// sent to the browser with the client-side dashboard.
export default function DashboardPage() {
  return <DashboardView donors={donorCount()} />;
}
