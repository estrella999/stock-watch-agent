"use client";

import { useState } from "react";

interface SearchInputProps {
  onSubmit: (value: string) => void;
  placeholder?: string;
  large?: boolean;
}

export default function SearchInput({
  onSubmit,
  placeholder = "Search ticker or company name...",
  large,
}: SearchInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim().toUpperCase();
    if (trimmed) {
      onSubmit(trimmed);
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={`flex-1 rounded-lg bg-surface-raised border border-surface-border text-slate-200 placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200 ${
          large ? "px-5 py-3 text-base" : "px-3 py-2 text-sm"
        }`}
      />
      <button
        type="submit"
        className={`rounded-lg bg-accent hover:bg-accent-hover active:scale-[0.97] text-white font-medium transition-all duration-150 ${
          large ? "px-6 py-3 text-base" : "px-4 py-2 text-sm"
        }`}
      >
        Search
      </button>
    </form>
  );
}
