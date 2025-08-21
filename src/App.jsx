import React, { useState } from "react";
import Field from "./components/Field";
import contractTypes from "./contractTypes";

export default function App() {
  const [contractType, setContractType] = useState("");
  const [state, setState] = useState({});
  const [contractText, setContractText] = useState("");

  const currentType = contractTypes[contractType];

  const missing = currentType
    ? currentType.fields.filter(
        (f) => !state[f.name] && !f.label.toLowerCase().includes("opcional")
      )
    : [];

  const generate = () => {
    if (!currentType) return;
    setContractText(currentType.generator(state));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractText);
    alert("Contrato copiado para a área de transferência!");
  };

  const download = () => {
    const blob = new Blob([contractText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${contractType}.txt`;
    a.click();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Gerador de Contratos</h1>

      <select
        className="border p-2 rounded mb-4"
        value={contractType}
        onChange={(e) => {
          setContractType(e.target.value);
          setState({});
          setContractText("");
        }}
      >
        <option value="">-- Escolha o tipo de contrato --</option>
        {Object.entries(contractTypes).map(([k, v]) => (
          <option key={k} value={k}>
            {v.name}
          </option>
        ))}
      </select>

      {currentType && (
        <>
          <h2 className="text-xl font-semibold mb-2">Preencha os dados:</h2>
          {currentType.fields.map((f) => (
            <Field key={f.name} def={f} state={state} setState={setState} />
          ))}

          <button
            onClick={generate}
            className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
          >
            Gerar
          </button>
        </>
      )}

      {contractText && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Contrato Gerado:</h2>
          <pre className="whitespace-pre-wrap border p-4 rounded bg-gray-50">
            {contractText}
          </pre>

          <div className="mt-4">
            <button
              onClick={copyToClipboard}
              className="bg-green-600 text-white px-4 py-2 rounded mr-2"
            >
              Copiar
            </button>
            <button
              onClick={download}
              className="bg-gray-600 text-white px-4 py-2 rounded"
              disabled={missing.length > 0}
            >
              Descarregar
            </button>
          </div>
        </div>
      )}

      {missing.length > 0 && (
        <p className="text-red-600 mt-4">
          ⚠️ Faltam preencher: {missing.map((m) => m.label).join(", ")}
        </p>
      )}
    </div>
  );
}
