export type Categoria = keyof typeof itensPorCategoria;

export type ItemMenu = {
  id: number;
  nome: Categoria;
  descricao: string;
  grupo: string;
};

export type DadosCadastro = {
  cod: number;
  name: string;
  grupo: string;
};

export const dadosMock: ItemMenu[] = [
  { id: 1, nome: "Budismo", descricao: "Categoria de espiritualidade oriental", grupo: "Produtos" },
  { id: 2, nome: "Direito Digital", descricao: "Assuntos jurídicos da internet", grupo: "Produtos" },
  { id: 3, nome: "Atendimento", descricao: "Canal de suporte ao cliente", grupo: "Clientes" },
  { id: 4, nome: "WhatsApp", descricao: "Canal de mensagens", grupo: "Geral" },
  { id: 5, nome: "Suporte", descricao: "Canal de suporte", grupo: "Geral" },
  { id: 6, nome: "Prioridades", descricao: "Canal de prioridades DEV", grupo: "Geral" },
];

export const itensPorCategoria: Record<string, DadosCadastro[]> = {
  Budismo: [
    { cod: 1, name: "Meditação", grupo: "Zen" },
    { cod: 2, name: "Zen", grupo: "Zen" },
    { cod: 3, name: "Tibetano", grupo: "Tibetano" },
    { cod: 14, name: "Sutra do Coração", grupo: "Mahayana" },
    // ...
  ],
  "Direito Digital": [
    { cod: 4, name: "LGPD", grupo: "Legal" },
    { cod: 5, name: "Contratos", grupo: "Legal" },
  ],
  Atendimento: [
    { cod: 6, name: "Suporte Técnico", grupo: "Suporte" },
    { cod: 7, name: "Financeiro", grupo: "Financeiro" },
  ],
  WhatsApp: [
    { cod: 8, name: "Grupos", grupo: "Comunicacao" },
    { cod: 9, name: "API", grupo: "Comunicacao" },
  ],
  Suporte: [
    { cod: 10, name: "Chamados", grupo: "Ajuda" },
    { cod: 11, name: "FAQ", grupo: "Ajuda" },
  ],
  Prioridades: [
    { cod: 12, name: "Alta Prioridade", grupo: "Urgente" },
    { cod: 13, name: "Média Prioridade", grupo: "Normal" },
  ],
};
