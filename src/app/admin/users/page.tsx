import { UsersTable } from '@/components/admin/users-table';
import { users } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Manage Users</CardTitle>
                    <CardDescription>A list of all users in your system.</CardDescription>
                </div>
                <Button asChild>
                    <Link href="/admin/users/new">Add User</Link>
                </Button>
            </div>
        </CardHeader>
        <CardContent>
          <UsersTable users={users} />
        </CardContent>
      </Card>
    </div>
  );
}
