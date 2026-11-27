export type DemoProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  relatedTerms: string[];
  checks: string[];
};

export const demoProducts: DemoProduct[] = [
  {
    id: "kit-transmissao",
    name: "Kit de transmissão",
    category: "Transmissão",
    description: "Exemplo de item para demonstrar a navegação do catálogo; não representa uma oferta cadastrada.",
    relatedTerms: ["relação", "corrente", "coroa", "pinhão", "transmissão"],
    checks: [
      "Código do fabricante ou referência OEM do conjunto.",
      "Medidas e composição indicadas pelo fabricante.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
  {
    id: "pastilha-freio",
    name: "Pastilha de freio",
    category: "Freios",
    description: "Exemplo de nomenclatura para testar busca e filtros; não confirma posição ou aplicação.",
    relatedTerms: ["pastilha", "freio", "freio dianteiro", "freio traseiro"],
    checks: [
      "Posição e formato conforme catálogo do fabricante.",
      "Medidas e referência do componente instalado.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
  {
    id: "disco-freio",
    name: "Disco de freio",
    category: "Freios",
    description: "Exemplo demonstrativo para mostrar como os detalhes de um nome serão organizados.",
    relatedTerms: ["disco", "freio", "rotor", "freio a disco"],
    checks: [
      "Diâmetro, espessura e padrão de fixação no catálogo oficial.",
      "Posição dianteira ou traseira indicada pelo fabricante.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
  {
    id: "filtro-oleo",
    name: "Filtro de óleo",
    category: "Motor",
    description: "Exemplo de item de motor; especificações reais dependem do catálogo e do veículo.",
    relatedTerms: ["filtro", "óleo", "oleo", "lubrificação", "motor"],
    checks: [
      "Referência e especificação do filtro indicadas pelo fabricante.",
      "Dimensões e tipo de encaixe confirmados no catálogo.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
  {
    id: "filtro-ar",
    name: "Filtro de ar",
    category: "Motor",
    description: "Exemplo demonstrativo para explorar a busca por nome, categoria e termos relacionados.",
    relatedTerms: ["filtro", "ar", "admissão", "motor"],
    checks: [
      "Formato e especificação conforme catálogo do fabricante.",
      "Dimensões e encaixe do conjunto de admissão.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
  {
    id: "bateria",
    name: "Bateria para motocicleta",
    category: "Elétrica",
    description: "Exemplo de categoria elétrica; nenhuma tensão ou especificação é afirmada aqui.",
    relatedTerms: ["bateria", "elétrica", "eletrica", "partida", "sistema elétrico"],
    checks: [
      "Tensão, capacidade e dimensões no manual do veículo.",
      "Polaridade, terminais e requisitos do fabricante.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
  {
    id: "manete-embreagem",
    name: "Manete de embreagem",
    category: "Comandos",
    description: "Exemplo demonstrativo de comando; não confirma formato ou compatibilidade.",
    relatedTerms: ["manete", "embreagem", "alavanca", "comando"],
    checks: [
      "Formato de fixação e dimensões do conjunto de comando.",
      "Material e acabamento conforme necessidade do veículo.",
      "Aplicação para marca, modelo e ano exatos da motocicleta.",
    ],
  },
];
