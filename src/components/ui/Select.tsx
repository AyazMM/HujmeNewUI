import { useState, useRef, useEffect, useCallback } from "react";
import { Icons } from "../../lib/icons";
import { useClickOutside } from "../../hooks/useClickOutside";

interface SelectProps {
  value: string;
  onChange: (val: string) => void;
  options?: ({ value: string; label: string } | string)[];
  placeholder?: string;
  icon?: React.ReactNode;
  className?: string;
}

export default function Select({ value, onChange, options = [], placeholder, icon, className = "" }: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const items = options.map(o => typeof o === "string" ? { value: o, label: o } : o);
  const selected = items.find(i => i.value === value);
  const label = selected?.label || placeholder || "Select";

  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`csel ${className} ${open ? "csel--open" : ""}`} ref={ref}>
      <button type="button" className="csel-trigger" onClick={() => setOpen(v => !v)}>
        {icon && <span className="csel-icon">{icon}</span>}
        <span className={`csel-label ${!selected ? "csel-placeholder" : ""}`}>{label}</span>
        <Icons.ChevronDown size={14} className="csel-arrow" />
      </button>
      {open && (
        <div className="csel-dropdown">
          {items.map(item => (
            <button
              type="button"
              key={item.value}
              className={`csel-option ${item.value === value ? "csel-option--active" : ""}`}
              onClick={() => { onChange(item.value); setOpen(false); }}
            >
              {item.label}
              {item.value === value && <Icons.Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
