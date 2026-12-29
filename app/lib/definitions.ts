// Shared types. Every collection the app reads or writes gets a type here.

// EXAMPLE FEATURE: a note belongs to the signed-in user who wrote it.
// Remove Note when you remove the example feature.
export type Note = {
  _id: string;
  email: string;
  text: string;
  date: string;
};

// What a form's Server Action sends back to the form: field errors and a message.
export type State = {
  errors?: Record<string, string[] | undefined>;
  message?: string | null;
};
