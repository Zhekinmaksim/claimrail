"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  disabled?: boolean;
  compact?: boolean;
  wrapperClassName?: string;
  triggerClassName?: string;
  triggerStyle?: CSSProperties;
  menuClassName?: string;
  ariaLabel?: string;
};

export default function SelectField({
  value,
  onChange,
  options,
  disabled = false,
  compact = false,
  wrapperClassName = "",
  triggerClassName = "",
  triggerStyle,
  menuClassName = "",
  ariaLabel,
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = useId();

  const selected = useMemo(
    () => options.find(option => option.value === value) ?? options[0],
    [options, value],
  );

  useEffect(() => {
    const nextIndex = Math.max(0, options.findIndex(option => option.value === value));
    setActiveIndex(nextIndex);
  }, [options, value]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function commit(nextValue: string) {
    onChange(nextValue);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function move(delta: number) {
    setActiveIndex(current => {
      const total = options.length;
      return (current + delta + total) % total;
    });
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      move(event.key === "ArrowDown" ? 1 : -1);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(current => !current);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(options.length - 1);
      return;
    }
  }

  function onOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, optionValue: string, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      commit(optionValue);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(options.length - 1);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    setActiveIndex(index);
  }

  return (
    <div ref={rootRef} className={`select-wrap ${wrapperClassName}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => !disabled && setOpen(current => !current)}
        onKeyDown={onTriggerKeyDown}
        className={`inp select-trigger ${compact ? "select-trigger-compact" : ""} ${triggerClassName}`.trim()}
        style={triggerStyle}
      >
        <span className="select-trigger-label">{selected?.label ?? ""}</span>
        <ChevronDown className={`select-chevron ${open ? "select-chevron-open" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <div id={listboxId} role="listbox" className={`select-menu ${compact ? "select-menu-compact" : ""} ${menuClassName}`.trim()}>
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`select-option ${isSelected ? "select-option-selected" : ""} ${isActive ? "select-option-active" : ""}`.trim()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => commit(option.value)}
                onKeyDown={event => onOptionKeyDown(event, option.value, index)}
              >
                <span className="select-option-label">{option.label}</span>
                {isSelected && <Check className="select-option-check" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
