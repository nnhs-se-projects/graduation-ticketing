// EXAMPLE FEATURE: the page that holds the create-note form.
import { Metadata } from 'next';
import CreateNoteForm from '@/app/ui/notes/create-form';
import { lusitana } from '@/app/ui/fonts';

export const metadata: Metadata = {
  title: 'New Note',
};

export default function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-6 text-xl md:text-2xl`}>
        New note
      </h1>
      <CreateNoteForm />
    </main>
  );
}
