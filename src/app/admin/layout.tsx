'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  React.useEffect(() => {
    if (!loading && isClient && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, loading, router, isClient]);

  if (loading || !isClient || !user || user.role !== 'admin') {
    return (
        <div className="flex h-screen w-full pt-16">
            <Skeleton className="hidden md:block w-[16rem] h-full" />
            <div className="flex-1 p-8">
                <Skeleton className="w-1/4 h-8 mb-8" />
                <Skeleton className="w-full h-3/4" />
            </div>
        </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen pt-16">
        <AdminSidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-muted/40">{children}</main>
      </div>
    </SidebarProvider>
  );
}
