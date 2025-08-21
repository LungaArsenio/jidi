import React from "react";

export default function Field({ def, state, setState }) {
  const handleChange = (e) => {
    let value = e.target.value;

    // Cast numbers properly
    if (def.type === "number") {
      value = value === "" ? "" : Number(value);
    }

    setState((prev) => ({ ...prev, [def.name]: value }));
  };

  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1" htmlFor={def.name}>
        {def.label}
      </label>

      {def.type === "textarea" ? (
        <textarea
          id={def.name}
          className="w-full border p-2 rounded"
          value={state[def.name]}
          onChange={handleChange}
        />
      ) : def.type === "select" ? (
        <select
          id={def.name}
          className="w-full border p-2 rounded"
          value={state[def.name]}
          onChange={handleChange}
        >
          <option value="">-- Selecione --</option>
          {def.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={def.name}
          type={def.type}
          className="w-full border p-2 rounded"
          value={state[def.name]}
          onChange={handleChange}
        />
      )}
    </div>
  );
}
