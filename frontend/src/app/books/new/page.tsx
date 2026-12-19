"use client";

import AuthGuard from "@/components/AuthGuard";
import BookForm, { BookFormValues } from "@/components/BookForm";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";

function NewBookContent() {
  const router = useRouter();

  async function createBook(values: BookFormValues) {
    await apiRequest("/api/books", {
      method: "POST",
      body: JSON.stringify({
        title: values.title,
        author: values.author,
        tags: values.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        status: values.status,
      }),
    });
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <a className="text-sm underline" href="/dashboard">Back to dashboard</a>
      <h1 className="mt-4 text-2xl font-semibold">Add book</h1>
      <BookForm submitLabel="Add book" onSubmit={createBook} />
    </main>
  );
}

export default function NewBookPage() {
  return (
    <AuthGuard>
      <NewBookContent />
    </AuthGuard>
  );
}
