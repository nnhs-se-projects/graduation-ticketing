// All database READS live in this file. Components and pages call these
// functions; they never talk to MongoDB directly.
import client from '@/app/lib/mongodb';
import type { Note } from '@/app/lib/definitions';

// EXAMPLE FEATURE: the signed-in user's notes, newest first.
// The pattern to copy: connect, query, convert each document to a plain object
// (ObjectId and Date become strings), and return a typed array.
export async function fetchNotesByEmail(email: string): Promise<Note[]> {
  try {
    await client.connect();
    const docs = await client
      .db()
      .collection('notes')
      .find({ email })
      .sort({ date: -1 })
      .limit(50)
      .toArray();

    return docs.map((doc) => ({
      _id: doc._id.toString(),
      email: doc.email,
      text: doc.text,
      date: new Date(doc.date).toISOString(),
    }));
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch notes.');
  }
}
