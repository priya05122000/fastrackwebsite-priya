"use client";

import { useEffect, useRef, useState } from "react";
import type { InputHTMLAttributes, KeyboardEvent, ReactNode, TextareaHTMLAttributes } from "react";
import { Check, ChevronDown } from "lucide-react";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}

/** Underline-only control (no box), so it sits on white, grey or tinted panels. */
const control =
  "type-body w-full rounded-none border-0 border-b border-primary/30 bg-transparent px-0 py-2 text-charcoal placeholder:text-steel transition-colors focus:border-primary focus:outline-none focus-visible:shadow-none aria-invalid:border-red-600";

function FieldShell({ id, label, required, error, children, className = "" }: FieldShellProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="type-overline text-charcoal">
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="type-body-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

type Common = { id: string; label: string; error?: string; className?: string };

export function TextField({ id, label, error, className, required, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} className={className}>
      <input
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={control}
        {...rest}
      />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, error, className, required, ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} className={className}>
      <textarea
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${control} min-h-16 resize-y`}
        {...rest}
      />
    </FieldShell>
  );
}

interface SelectFieldProps extends Common {
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
}

/** Themed dropdown (a native <select> list can't be styled). Keyboard: arrows, Home/End, Enter, Esc. */
export function SelectField({ id, label, error, className, required, options, placeholder = "Select", value, onChange }: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.children[highlight]?.scrollIntoView({ block: "nearest" });
  }, [open, highlight]);

  const openList = () => {
    setHighlight(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };
  const choose = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") return setOpen(false);
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setHighlight((h) => Math.min(h + 1, options.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); }
    else if (e.key === "Home") { e.preventDefault(); setHighlight(0); }
    else if (e.key === "End") { e.preventDefault(); setHighlight(options.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(highlight); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <FieldShell id={id} label={label} required={required} error={error} className={className}>
      <div ref={rootRef} className="relative">
        <button
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onKeyDown}
          className={`${control} flex cursor-pointer items-center justify-between gap-3 text-left`}
        >
          <span className={selected ? "" : "text-steel"}>{selected ? selected.label : placeholder}</span>
          <ChevronDown size={16} aria-hidden className={`shrink-0 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        <input type="hidden" name={id} value={value} />

        {open && (
          <ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            data-lenis-prevent
            aria-label={label}
            className="mt-1 max-h-56 overflow-y-auto overscroll-contain border border-line bg-white py-1"
          >
            {options.map((o, i) => {
              const active = i === highlight;
              const isSelected = o.value === value;
              return (
                <li
                  key={o.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlight(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                  className={`type-body-sm flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 transition-colors ${
                    active ? "bg-primary text-white" : isSelected ? "text-primary" : "text-gray"
                  }`}
                >
                  {o.label}
                  {isSelected && <Check size={14} aria-hidden className="shrink-0" />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </FieldShell>
  );
}
