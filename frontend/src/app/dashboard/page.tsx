"use client";

import AuthGuard from "@/components/AuthGuard";
import { apiRequest, ApiError } from "@/lib/api";
import { clearToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import BrandLogo from "@/components/BrandLogo";

type Book = {
  _id: string;
  title: string;
  author: string;
  tags: string[];
  status: "Want to Read" | "Reading" | "Completed";
};

type DashboardSummary = {
  total: number;
  wantToRead: number;
  reading: number;
  completed: number;
};

type Profile = {
  id: string;
  name: string;
  email: string;
};

const statuses = ["Want to Read", "Reading", "Completed"] as const;

function DashboardContent() {
  const router = useRouter();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("");
  const [availableTags, setAvailableTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set("status", statusFilter);
      if (tagFilter) params.set("tag", tagFilter);
      if (search.trim()) params.set("search", search.trim());

      const query = params.toString();
      const [summaryData, allBooks, filteredBooks, profileData] = await Promise.all([
        apiRequest<DashboardSummary>("/api/books/dashboard"),
        apiRequest<Book[]>("/api/books"),
        apiRequest<Book[]>(`/api/books${query ? `?${query}` : ""}`),
        apiRequest<Profile>("/api/auth/me"),
      ]);
      setSummary(summaryData);
      setProfile(profileData);
      setBooks(filteredBooks);
      setAvailableTags(
        [...new Set(allBooks.flatMap((book) => book.tags))]
          .filter(Boolean)
          .sort((a, b) => a.localeCompare(b))
      );
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Unable to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, tagFilter]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [load]);

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return books;

    return books.filter(
      (book) =>
        (book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query))
    );
  }, [books, search]);

  async function changeStatus(bookId: string, status: Book["status"]) {
    try {
      await apiRequest(`/api/books/${bookId}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load();
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Unable to update status"
      );
    }
  }

  async function deleteBook(bookId: string) {
    if (!window.confirm("Delete this book?")) return;

    try {
      await apiRequest(`/api/books/${bookId}`, { method: "DELETE" });
      await load();
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Unable to delete book"
      );
    }
  }

  function logout() {
    clearToken();
    router.push("/login");
  }

  const cards = [
    ["Total books", summary?.total ?? 0],
    ["Reading", summary?.reading ?? 0],
    ["Completed", summary?.completed ?? 0],
    ["Want to Read", summary?.wantToRead ?? 0],
  ];

  return (
    <main className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-slate-200 bg-white p-5 lg:border-r lg:border-b-0">
        <BrandLogo />
        <nav className="mt-6 flex gap-4 text-sm lg:flex-col">
          <a className="rounded-lg bg-indigo-50 px-3 py-2 font-medium text-indigo-700" href="/dashboard">Dashboard</a>
          <a className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-50" href="/books/new">Add book</a>
          <button className="rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50" onClick={logout}>Logout</button>
        </nav>
      </aside>

      <section className="p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <h1 className="text-2xl font-semibold text-slate-950">My dashboard</h1>
          </div>
          {profile && (
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                {profile.name.trim().charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="max-w-40 truncate text-sm font-semibold text-slate-900">{profile.name}</p>
                <p className="max-w-40 truncate text-xs text-slate-500">{profile.email}</p>
              </div>
            </div>
          )}
          <a className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm" href="/books/new">
            Add book
          </a>
        </div>

        {error && (
          <p role="alert" className="mt-5 rounded bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map(([label, value]) => (
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" key={String(label)}>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            className="rounded border bg-white px-3 py-2 sm:flex-1"
            placeholder="Search title or author"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className="rounded border bg-white px-3 py-2"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="">All statuses</option>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
          <select
            className="rounded border bg-white px-3 py-2"
            value={tagFilter}
            onChange={(event) => setTagFilter(event.target.value)}
          >
            <option value="">All tags</option>
            {availableTags.map((tag) => (
              <option key={tag}>{tag}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-zinc-500">Loading books...</p>
        ) : visibleBooks.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed p-8 text-center">
            <p className="font-medium">No books found</p>
            <a className="mt-2 inline-block text-sm underline" href="/books/new">
              Add your first book
            </a>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleBooks.map((book) => (
              <article className="rounded-lg border bg-white p-5" key={book._id}>
                <h2 className="font-semibold">{book.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">by {book.author}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {book.tags.map((tag) => (
                    <span className="rounded bg-zinc-100 px-2 py-1 text-xs" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <select
                  className="mt-4 w-full rounded border px-2 py-2 text-sm"
                  value={book.status}
                  onChange={(event) =>
                    changeStatus(book._id, event.target.value as Book["status"])
                  }
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
                <div className="mt-3 flex gap-3 text-sm">
                  <a className="underline" href={`/books/${book._id}/edit`}>Edit</a>
                  <button className="text-red-700" onClick={() => deleteBook(book._id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
