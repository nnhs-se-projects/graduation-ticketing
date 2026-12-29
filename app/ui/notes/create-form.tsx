'use client';

// EXAMPLE FEATURE: a form wired to a Server Action with useActionState.
// The pattern to copy: every input has a <label>, and errors appear in an
// aria-live region linked to the input with aria-describedby.
import { useActionState } from 'react';
import Link from 'next/link';
import { createNote } from '@/app/lib/actions';
import type { State } from '@/app/lib/definitions';
import { Button } from '@/app/ui/button';

export default function CreateNoteForm() {
  const initialState: State = { message: null, errors: {} };
  const [state, formAction] = useActionState(createNote, initialState);

  return (
    <form action={formAction}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        <label htmlFor="text" className="mb-2 block text-sm font-medium">
          Note
        </label>
        <textarea
          id="text"
          name="text"
          rows={4}
          className="block w-full rounded-md border border-gray-200 p-2 text-sm"
          aria-describedby="text-error"
        />
        <div id="text-error" aria-live="polite" aria-atomic="true">
          {state.errors?.text?.map((error) => (
            <p key={error} className="mt-2 text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>
        {state.message && (
          <p className="mt-2 text-sm text-red-500">{state.message}</p>
        )}
      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/notes"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
        <Button type="submit">Save note</Button>
      </div>
    </form>
  );
}
