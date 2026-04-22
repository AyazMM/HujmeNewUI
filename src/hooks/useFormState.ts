import { useState, useCallback } from "react";

/**
 * Manages a form state object and returns a setter factory.
 *
 * Usage:
 *   const [form, setField, setForm] = useFormState({ name: "", email: "" });
 *   <input value={form.name} onChange={setField("name")} />
 */
export function useFormState(initial) {
  const [form, setForm] = useState(initial);

  const setField = useCallback(
    (key) => (e) => {
      const value = e?.target ? e.target.value : e;
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  return [form, setField, setForm];
}
