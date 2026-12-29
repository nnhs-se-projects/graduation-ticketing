// EXAMPLE FEATURE: lists the signed-in user's notes.
// Delete app/dashboard/notes and app/ui/notes (and the Note parts of app/lib)
// once your first real feature follows the same pattern.
import Link from 'next/link';
import { Metadata } from 'next';
import { PlusIcon } from '@heroicons/react/24/outline';
import { auth } from '@/auth';
import { fetchNotesByEmail } from '@/app/lib/data';
import { lusitana } from '@/app/ui/fonts';

export const metadata: Metadata = {
  title: 'Notes',
};

export default async function Page() {
  const session = await auth();
  const notes = await fetchNotesByEmail(session?.user?.email ?? '');

  return (
    <main>
      <div className="mb-6 flex items-center justify-between">
        <h1 className={`${lusitana.className} text-xl md:text-2xl`}>Notes</h1>
        <Link
          href="/dashboard/notes/create"
          className="flex h-10 items-center gap-2 rounded-lg bg-blue-500 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-400"
        >
          <PlusIcon className="h-5" />
          <span>New note</span>
        </Link>
      </div>
      {notes.length === 0 ? (
        <p className="text-gray-600">No notes yet. Add one to try the example.</p>
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li key={note._id} className="rounded-md bg-gray-50 p-4">
              <p>{note.text}</p>
              <p className="mt-2 text-xs text-gray-500">
                {new Date(note.date).toLocaleString('en-US')}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
