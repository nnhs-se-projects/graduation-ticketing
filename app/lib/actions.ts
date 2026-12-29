'use server';

// All database WRITES live in this file, as Server Actions.
// Each action: check who's signed in, validate the form with Zod,
// write to MongoDB, then revalidatePath for the pages that show the data.
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth, signIn } from '@/auth';
import client from '@/app/lib/mongodb';
import type { State } from '@/app/lib/definitions';

export async function authenticate(formData: FormData) {
  const redirectTo = (formData.get('redirectTo') as string) || '/dashboard';
  // signIn with an OAuth provider redirects the browser to Google's consent
  // screen; the thrown redirect is expected and must not be caught.
  await signIn('google', { redirectTo });
}

// EXAMPLE FEATURE: create a note for the signed-in user.
const NoteSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, { message: 'Please write something.' })
    .max(500, { message: 'Keep notes under 500 characters.' }),
});

export async function createNote(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return { message: 'You need to sign in first.' };
  }

  const validatedFields = NoteSchema.safeParse({
    text: formData.get('text'),
  });
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Fix the highlighted field and try again.',
    };
  }

  try {
    await client.connect();
    await client.db().collection('notes').insertOne({
      email,
      text: validatedFields.data.text,
      date: new Date(),
    });
  } catch (error) {
    console.error('Database Error:', error);
    return { message: 'Database Error: Failed to create the note.' };
  }

  // redirect() works by throwing, so it stays outside the try/catch.
  revalidatePath('/dashboard/notes');
  redirect('/dashboard/notes');
}
