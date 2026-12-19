"use client";

import { FormEvent, useState } from "react";

export type BookFormValues = {
  title: string;
  author: string;
  tags: string;
  status: "Want to Read" | "Reading" | "Completed";
};

type Props = {
  initialValues?: BookFormValues;
  submitLabel: string;
  onSubmit: (values: BookFormValues) => Promise<void>;
};

export default function BookForm({
  initialValues = {
    title: "",
    author: "",
    tags: "",
    status: "Want to Read",
  },
  submitLabel,
  onSubmit,
}: Props) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await onSubmit(values);
      setSuccess("Saved successfully.");
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Unable to save"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="mt-6 max-w-xl space-y-4" onSubmit={handleSubmit}>
      {error && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="rounded bg-green-50 p-3 text-sm text-green-700">
          {success}
        </p>
      )}

      <label className="block text-sm font-medium">
        Title
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          required
          value={values.title}
          onChange={(event) => setValues({ ...values, title: event.target.value })}
        />
      </label>

      <label className="block text-sm font-medium">
        Author
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          required
          value={values.author}
          onChange={(event) => setValues({ ...values, author: event.target.value })}
        />
      </label>

      <label className="block text-sm font-medium">
        Tags <span className="font-normal text-zinc-500">(comma-separated)</span>
        <input
          className="mt-1 w-full rounded border px-3 py-2"
          value={values.tags}
          onChange={(event) => setValues({ ...values, tags: event.target.value })}
        />
      </label>

      <label className="block text-sm font-medium">
        Reading status
        <select
          className="mt-1 w-full rounded border px-3 py-2"
          value={values.status}
          onChange={(event) =>
            setValues({
              ...values,
              status: event.target.value as BookFormValues["status"],
            })
          }
        >
          <option>Want to Read</option>
          <option>Reading</option>
          <option>Completed</option>
        </select>
      </label>

      <button
        className="rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-60"
        disabled={loading}
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
