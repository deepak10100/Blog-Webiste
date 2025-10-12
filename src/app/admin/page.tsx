import { AnalyticsOverview } from '@/components/admin/analytics-overview';
import { UsersTable } from '@/components/admin/users-table';
import { users } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminDashboardPage() {
  const recentUsers = users.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your site.</p>
      </div>

      <AnalyticsOverview />
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
          <CardDescription>A list of the most recent users who signed up.</CardDescription>
        </CardHeader>
        <CardContent>
          <UsersTable users={recentUsers} />
        </CardContent>
      </Card>
    </div>
  );
}
