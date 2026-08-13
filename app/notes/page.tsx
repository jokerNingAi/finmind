"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { FileText, Save, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

const ProjectWorkspace = dynamic(
  () =>
    import("@/components/project/ProjectWorkspace").then(
      (mod) => mod.ProjectWorkspace,
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="min-h-[320px] w-full" />,
  },
);

interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("finmind-notes");
    if (stored) setNotes(JSON.parse(stored) as NoteItem[]);
  }, []);

  const active = notes.find((note) => note.id === activeId);

  const createNote = () => {
    const note: NoteItem = {
      id: crypto.randomUUID(),
      title: "未命名笔记",
      content: "",
      updatedAt: new Date().toISOString(),
    };
    const next = [note, ...notes];
    setNotes(next);
    setActiveId(note.id);
  };

  const updateActive = (patch: Partial<NoteItem>) => {
    if (!activeId) return;
    setNotes((current) =>
      current.map((note) =>
        note.id === activeId
          ? { ...note, ...patch, updatedAt: new Date().toISOString() }
          : note,
      ),
    );
  };

  const save = () => {
    localStorage.setItem("finmind-notes", JSON.stringify(notes));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };

  const filtered = notes.filter((note) =>
    note.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="h-4 w-4" />
            Tiptap 块编辑器
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">笔记本</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            支持标题、列表、高亮、引用与富文本，也可以写下费曼式笔记。
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={createNote}>新建笔记</Button>
          <Button variant="outline" onClick={save}>
            <Save className="mr-2 h-4 w-4" />
            {saved ? "已保存" : "保存到本地"}
          </Button>
        </div>
      </section>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索笔记"
          className="pl-9"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
        <div className="space-y-2">
          {filtered.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setActiveId(note.id)}
              className={`block w-full rounded-control border p-3 text-left transition-colors ${
                activeId === note.id
                  ? "border-fin-accent bg-fin-accent/5"
                  : "hover:bg-muted"
              }`}
            >
              <div className="truncate text-sm font-medium">{note.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {new Date(note.updatedAt).toLocaleDateString()}
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {active ? (
            <>
              <Input
                value={active.title}
                onChange={(event) => updateActive({ title: event.target.value })}
                className="text-lg font-medium"
              />
              <ProjectWorkspace
                value={active.content}
                onChange={(content) => updateActive({ content })}
              />
            </>
          ) : (
            <div className="flex min-h-80 flex-col items-center justify-center rounded-card border border-dashed p-10 text-center">
              <FileText className="h-10 w-10 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                新建或选择一篇笔记开始写作。
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
