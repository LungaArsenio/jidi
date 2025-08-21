const contractTypes = {
  arrendamento: {
    name: "Arrendamento",
    fields: [
      { name: "senhorio_nome", label: "Nome do Senhorio", type: "text" },
      { name: "senhorio_bi", label: "BI do Senhorio", type: "text" },
      { name: "inquilino_nome", label: "Nome do Inquilino", type: "text" },
      { name: "inquilino_bi", label: "BI do Inquilino", type: "text" },
      { name: "imovel_local", label: "Localização do Imóvel", type: "text" },
      { name: "imovel_registo", label: "N.º Registo do Imóvel (opcional)", type: "text" },
      { name: "inicio", label: "Data de Início", type: "date" },
      { name: "fim", label: "Data de Fim", type: "date" },
      { name: "valor", label: "Valor da Renda (AKZ)", type: "number" },
      { name: "clausulas_extra", label: "Cláusulas Extra", type: "textarea" },
    ],
    generator: (s) => `
CONTRATO DE ARRENDAMENTO

Entre:
1.º - ${s.senhorio_nome}, portador do BI n.º ${s.senhorio_bi}
2.º - ${s.inquilino_nome}, portador do BI n.º ${s.inquilino_bi}

CLÁUSULA 1.ª – Objeto
 O SENHORIO dá de arrendamento ao INQUILINO o imóvel ${s.imovel}${s.imovel_registo ? `, inscrito sob o n.º ${s.imovel_registo}` : ""}.

 CLÁUSULA 2.ª – Prazo
 O arrendamento tem a duração de ${s.prazo} meses, com início em ${s.inicio ? new Date(s.inicio).toLocaleDateString("pt-PT") : ""}.

 CLÁUSULA 3.ª – Renda
 O INQUILINO pagará ao SENHORIO a quantia mensal de ${s.renda} KZ.

 ${s.clausulas_extra ? `CLÁUSULA 4.ª – Disposições Adicionais
 ${s.clausulas_extra}` : ""}
 

Objeto:
Arrendamento do imóvel sito em ${s.imovel_local}${
      s.imovel_registo ? `, inscrito sob o n.º ${s.imovel_registo}` : ""
    }.

Duração:
De ${s.inicio ? new Date(s.inicio).toLocaleDateString("pt-PT") : ""}
a ${s.fim ? new Date(s.fim).toLocaleDateString("pt-PT") : ""}.

Renda:
${s.valor} AKZ mensais.

${s.clausulas_extra ? `CLÁUSULA 6.ª – Disposições Adicionais
${s.clausulas_extra}` : ""}
    `,
  },

  compra_venda: {
    name: "Compra e Venda",
    fields: [
      { name: "vendedor_nome", label: "Nome do Vendedor", type: "text" },
      { name: "vendedor_bi", label: "BI do Vendedor", type: "text" },
      { name: "comprador_nome", label: "Nome do Comprador", type: "text" },
      { name: "comprador_bi", label: "BI do Comprador", type: "text" },
      { name: "imovel_local", label: "Localização do Imóvel", type: "text" },
      { name: "imovel_registo", label: "N.º Registo do Imóvel (opcional)", type: "text" },
      { name: "valor", label: "Preço de Venda (AKZ)", type: "number" },
      { name: "data", label: "Data da Escritura", type: "date" },
      { name: "clausulas_extra", label: "Cláusulas Extra", type: "textarea" },
    ],
    generator: (s) => `
CONTRATO DE COMPRA E VENDA

Entre:
1.º - ${s.vendedor_nome}, portador do BI n.º ${s.vendedor_bi}
2.º - ${s.comprador_nome}, portador do BI n.º ${s.comprador_bi}

Objeto:
Compra e venda do imóvel sito em ${s.imovel_local}${
      s.imovel_registo ? `, registo n.º ${s.imovel_registo}` : ""
    }.

Preço:
${s.valor} AKZ.

Escritura:
A realizar-se em ${s.data ? new Date(s.data).toLocaleDateString("pt-PT") : ""}.

${s.clausulas_extra ? `CLÁUSULA EXTRA
${s.clausulas_extra}` : ""}
    `,
  },

  mutuo: {
    name: "Mútuo (Empréstimo)",
    fields: [
      { name: "mutuante_nome", label: "Nome do Mutuante", type: "text" },
      { name: "mutuante_bi", label: "BI do Mutuante", type: "text" },
      { name: "mutuario_nome", label: "Nome do Mutuário", type: "text" },
      { name: "mutuario_bi", label: "BI do Mutuário", type: "text" },
      { name: "valor", label: "Montante (AKZ)", type: "number" },
      { name: "juros", label: "Juros (%)", type: "number" },
      { name: "prazo", label: "Prazo (meses)", type: "number" },
      { name: "data", label: "Data de Início", type: "date" },
      { name: "clausulas_extra", label: "Cláusulas Extra", type: "textarea" },
    ],
    generator: (s) => `
CONTRATO DE MÚTUO

Entre:
1.º - ${s.mutuante_nome}, portador do BI n.º ${s.mutuante_bi}
2.º - ${s.mutuario_nome}, portador do BI n.º ${s.mutuario_bi}

Objeto:
Empréstimo no valor de ${s.valor} AKZ.

Condições:
Juros: ${s.juros}${s.juros ? `%` : ""}.
Prazo: ${s.prazo} meses.

Início:
${s.data ? new Date(s.data).toLocaleDateString("pt-PT") : ""}.

${s.clausulas_extra ? `CLÁUSULA EXTRA
${s.clausulas_extra}` : ""}
    `,
  },
};

export default contractTypes;
// src/contracts.js
// export const contractTypes = {
//   arrendamento: {
//     label: "Arrendamento",
//     fields: [
//       { name: "senhorio_nome", label: "Nome do Senhorio", type: "text", required: true },
//       { name: "senhorio_doc", label: "Documento do Senhorio", type: "text", required: true },
//       { name: "inquilino_nome", label: "Nome do Inquilino", type: "text", required: true },
//       { name: "inquilino_doc", label: "Documento do Inquilino", type: "text", required: true },
//       { name: "imovel", label: "Descrição do Imóvel", type: "text", required: true },
//       { name: "imovel_registo", label: "Nº de Registo do Imóvel", type: "text" },
//       { name: "prazo", label: "Prazo (meses)", type: "number", required: true },
//       { name: "inicio", label: "Data de Início", type: "date", required: true },
//       { name: "renda", label: "Valor da Renda (KZ)", type: "number", required: true },
//       { name: "clausulas_extra", label: "Cláusulas Extra", type: "textarea" }
//     ],
//     generator: (s) => `CONTRATO DE ARRENDAMENTO

// Entre:
// 1.º - ${s.senhorio_nome}, portador do documento ${s.senhorio_doc}, adiante designado SENHORIO;
// 2.º - ${s.inquilino_nome}, portador do documento ${s.inquilino_doc}, adiante designado INQUILINO;

// CLÁUSULA 1.ª – Objeto
// O SENHORIO dá de arrendamento ao INQUILINO o imóvel ${s.imovel}${s.imovel_registo ? `, inscrito sob o n.º ${s.imovel_registo}` : ""}.

// CLÁUSULA 2.ª – Prazo
// O arrendamento tem a duração de ${s.prazo} meses, com início em ${s.inicio ? new Date(s.inicio).toLocaleDateString("pt-PT") : ""}.

// CLÁUSULA 3.ª – Renda
// O INQUILINO pagará ao SENHORIO a quantia mensal de ${s.renda} KZ.

// ${s.clausulas_extra ? `CLÁUSULA 4.ª – Disposições Adicionais
// ${s.clausulas_extra}` : ""}
// `
//   },

//   compra_venda: {
//     label: "Compra e Venda",
//     fields: [
//       { name: "vendedor_nome", label: "Nome do Vendedor", type: "text", required: true },
//       { name: "vendedor_doc", label: "Documento do Vendedor", type: "text", required: true },
//       { name: "comprador_nome", label: "Nome do Comprador", type: "text", required: true },
//       { name: "comprador_doc", label: "Documento do Comprador", type: "text", required: true },
//       { name: "imovel", label: "Descrição do Imóvel", type: "text", required: true },
//       { name: "imovel_registo", label: "Nº de Registo do Imóvel", type: "text" },
//       { name: "valor", label: "Valor da Transação (KZ)", type: "number", required: true },
//       { name: "clausulas_extra", label: "Cláusulas Extra", type: "textarea" }
//     ],
//     generator: (s) => `CONTRATO DE COMPRA E VENDA

// Entre:
// 1.º - ${s.vendedor_nome}, portador do documento ${s.vendedor_doc}, adiante designado VENDEDOR;
// 2.º - ${s.comprador_nome}, portador do documento ${s.comprador_doc}, adiante designado COMPRADOR;

// CLÁUSULA 1.ª – Objeto
// O VENDEDOR declara vender ao COMPRADOR o imóvel ${s.imovel}${s.imovel_registo ? `, registo n.º ${s.imovel_registo}` : ""}.

// CLÁUSULA 2.ª – Valor
// O preço acordado é de ${s.valor} KZ.

// ${s.clausulas_extra ? `CLÁUSULA 3.ª – Disposições Adicionais
// ${s.clausulas_extra}` : ""}
// `
//   },

//   mutuo: {
//     label: "Mútuo",
//     fields: [
//       { name: "mutuante_nome", label: "Nome do Mutuante", type: "text", required: true },
//       { name: "mutuante_doc", label: "Documento do Mutuante", type: "text", required: true },
//       { name: "mutuario_nome", label: "Nome do Mutuário", type: "text", required: true },
//       { name: "mutuario_doc", label: "Documento do Mutuário", type: "text", required: true },
//       { name: "valor", label: "Valor do Empréstimo (KZ)", type: "number", required: true },
//       { name: "juros", label: "Taxa de Juros", type: "select", options: ["Com juros", "Sem juros"], required: true },
//       { name: "taxa", label: "Taxa de Juros (%)", type: "number" },
//       { name: "prazo", label: "Prazo (meses)", type: "number", required: true },
//       { name: "clausulas_extra", label: "Cláusulas Extra", type: "textarea" }
//     ],
//     generator: (s) => `CONTRATO DE MÚTUO

// Entre:
// 1.º - ${s.mutuante_nome}, portador do documento ${s.mutuante_doc}, adiante designado MUTUANTE;
// 2.º - ${s.mutuario_nome}, portador do documento ${s.mutuario_doc}, adiante designado MUTUÁRIO;

// CLÁUSULA 1.ª – Objeto
// O MUTUANTE concede ao MUTUÁRIO um empréstimo no valor de ${s.valor} KZ.

// CLÁUSULA 2.ª – Juros
// ${s.juros}${s.taxa ? ` (${s.taxa}% a.a.)` : ""}

// CLÁUSULA 3.ª – Prazo
// O empréstimo deverá ser restituído no prazo de ${s.prazo} meses.

// ${s.clausulas_extra ? `CLÁUSULA 4.ª – Disposições Adicionais
// ${s.clausulas_extra}` : ""}
// `
//   }
// };
