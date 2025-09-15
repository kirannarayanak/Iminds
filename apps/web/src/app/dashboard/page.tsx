import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Welcome to Iminds Dashboard
          </h1>
          <p className="text-muted-foreground">
            Hello {user.firstName || user.emailAddresses[0]?.emailAddress}!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground">
              My Courses
            </h3>
            <p className="text-sm text-muted-foreground">
              View and manage your enrolled courses
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground">
              Assignments
            </h3>
            <p className="text-sm text-muted-foreground">
              Check your pending assignments
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground">
              Progress
            </h3>
            <p className="text-sm text-muted-foreground">
              Track your learning progress
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border bg-card p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">
            Account Information
          </h3>
          <div className="space-y-2 text-sm">
            <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
            <p><strong>Email:</strong> {user.emailAddresses[0]?.emailAddress}</p>
            <p><strong>Phone:</strong> {user.phoneNumbers[0]?.phoneNumber || 'Not provided'}</p>
            <p><strong>User ID:</strong> {user.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}




