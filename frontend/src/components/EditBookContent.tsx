"use client";

import AuthGuard from "@/components/AuthGuard";
import BookForm, { BookFormValues } from "@/components/BookForm";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Book = {
  _id: string;
  title: string;
  author: string;
  tags: string[];
  status: BookFormValues["status"];
};

function EditBook({ id }: { id: string }) {
  const router = useRouter();
  const [values, setValues] = useState<BookFormValues | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    async function loadBook() {
      try {
        const books = await apiRequest<Book[]>("/api/books");
        const book = books.find((item) => item._id === id);

        if (!book) {
          setLoadError("Book not found.");
          return;
        }

        setValues({
          title: book.title,
          author: book.author,
          tags: book.tags.join(", "),
          status: book.status,
        });
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : "Unable to load book");
      }
    }

    loadBook();
  }, [id]);

  async function updateBook(nextValues: BookFormValues) {
    await apiRequest(`/api/books/${id}`, {
      method: "PATCH",
      body: JSON.stringify({
        title: nextValues.title,
        author: nextValues.author,
        tags: nextValues.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        status: nextValues.status,
      }),
    });
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <a className="text-sm underline" href="/dashboard">Back to dashboard</a>
      <h1 className="mt-4 text-2xl font-semibold">Edit book</h1>
      {loadError && <p className="mt-4 text-sm text-red-700">{loadError}</p>}
      {!loadError && !values && (
        <p className="mt-4 text-sm text-zinc-500">Loading book...</p>
      )}
      {values && (
        <BookForm
          initialValues={values}
          submitLabel="Save changes"
          onSubmit={updateBook}
        />
      )}
    </main>
  );
}

export default function EditBookContent({ id }: { id: string }) {
  return (
    <AuthGuard>
      <EditBook id={id} />
    </AuthGuard>
  );
}
