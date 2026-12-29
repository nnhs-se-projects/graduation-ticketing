import { auth } from '@/auth';
import { lusitana } from '@/app/ui/fonts';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
};

export default async function Page() {
  const session = await auth();

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Welcome, {session?.user?.name ?? 'there'}
      </h1>
      <p className="text-gray-700">
        This is the signed-in home page for Graduation Ticketing. Replace it with the
        first thing your product owner wants to see.
      </p>
    </main>
  );
}
