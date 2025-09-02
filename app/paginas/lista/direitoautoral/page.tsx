"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CirclePlus, EllipsisVertical, FileDown, Link, Pencil, Search, SlidersVertical, Trash } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, getFilteredRowModel, useReactTable, ColumnDef, SortingState, ColumnFiltersState, VisibilityState } from "@tanstack/react-table";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import React from "react";
import { z } from "zod";

const direitoAutoral: DireitoAutoral[] = [
  {
    codigo: "001",
    titulo: "Contrato A",
    situacao: "Ativo",
    inicio: "01/01/2024",
    fim: "01/01/2025",
    numero: "12345",
    edicao: "1ª Edição",
    editoraOriginal: "Editora X",
    produto: "Produto A",
    usuario: "Usuário 1",
    alteradoEm: "01/01/2024",
    vencUltPagto: "01/01/2024",
    ativoInativo: "Ativo",
  },
  {
    codigo: "002",
    titulo: "Contrato B",
    situacao: "Inativo",
    inicio: "01/02/2024",
    fim: "01/02/2025",
    numero: "67890",
    edicao: "2ª Edição",
    editoraOriginal: "Editora Y",
    produto: "Produto B",
    usuario: "Usuário 2",
    alteradoEm: "01/02/2024",
    vencUltPagto: "01/02/2024",
    ativoInativo: "Inativo",
  },
  {
    codigo: "003",
    titulo: "Contrato C",
    situacao: "Ativo",
    inicio: "01/03/2024",
    fim: "01/03/2025",
    numero: "11111",
    edicao: "3ª Edição",
    editoraOriginal: "Editora Z",
    produto: "Produto C",
    usuario: "Usuário 3",
    alteradoEm: "01/03/2024",
    vencUltPagto: "01/03/2024",
    ativoInativo: "Ativo",
  },
  {
    codigo: "004",
    titulo: "Contrato D",
    situacao: "Inativo",
    inicio: "01/04/2024",
    fim: "01/04/2025",
    numero: "22222",
    edicao: "4ª Edição",
    editoraOriginal: "Editora W",
    produto: "Produto D",
    usuario: "Usuário 4",
    alteradoEm: "01/04/2024",
    vencUltPagto: "01/04/2024",
    ativoInativo: "Inativo",
  },
  {
    codigo: "005",
    titulo: "Contrato E",
    situacao: "Ativo",
    inicio: "01/05/2024",
    fim: "01/05/2025",
    numero: "33333",
    edicao: "5ª Edição",
    editoraOriginal: "Editora V",
    produto: "Produto E",
    usuario: "Usuário 5",
    alteradoEm: "01/05/2024",
    vencUltPagto: "01/05/2024",
    ativoInativo: "Ativo",
  },
  {
    codigo: "006",
    titulo: "Contrato F",
    situacao: "Inativo",
    inicio: "01/06/2024",
    fim: "01/06/2025",
    numero: "44444",
    edicao: "6ª Edição",
    editoraOriginal: "Editora U",
    produto: "Produto F",
    usuario: "Usuário 6",
    alteradoEm: "01/06/2024",
    vencUltPagto: "01/06/2024",
    ativoInativo: "Inativo",
  },
  {
    codigo: "007",
    titulo: "Contrato G",
    situacao: "Ativo",
    inicio: "01/07/2024",
    fim: "01/07/2025",
    numero: "55555",
    edicao: "7ª Edição",
    editoraOriginal: "Editora T",
    produto: "Produto G",
    usuario: "Usuário 7",
    alteradoEm: "01/07/2024",
    vencUltPagto: "01/07/2024",
    ativoInativo: "Ativo",
  },
  {
    codigo: "008",
    titulo: "Contrato H",
    situacao: "Inativo",
    inicio: "01/08/2024",
    fim: "01/08/2025",
    numero: "66666",
    edicao: "8ª Edição",
    editoraOriginal: "Editora S",
    produto: "Produto H",
    usuario: "Usuário 8",
    alteradoEm: "01/08/2024",
    vencUltPagto: "01/08/2024",
    ativoInativo: "Inativo",
  },
  {
    codigo: "009",
    titulo: "Contrato I",
    situacao: "Ativo",
    inicio: "01/09/2024",
    fim: "01/09/2025",
    numero: "77777",
    edicao: "9ª Edição",
    editoraOriginal: "Editora R",
    produto: "Produto I",
    usuario: "Usuário 9",
    alteradoEm: "01/09/2024",
    vencUltPagto: "01/09/2024",
    ativoInativo: "Ativo",
  },
  {
    codigo: "010",
    titulo: "Contrato J",
    situacao: "Inativo",
    inicio: "01/10/2024",
    fim: "01/10/2025",
    numero: "88888",
    edicao: "10ª Edição",
    editoraOriginal: "Editora Q",
    produto: "Produto J",
    usuario: "Usuário 10",
    alteradoEm: "01/10/2024",
    vencUltPagto: "01/10/2024",
    ativoInativo: "Inativo",
  },
  { codigo: "011", titulo: "Contrato K", situacao: "Ativo", inicio: "01/11/2024", fim: "01/11/2025", numero: "99999", edicao: "11ª Edição", editoraOriginal: "Editora P", produto: "Produto K", usuario: "Usuário 11", alteradoEm: "01/11/2024", vencUltPagto: "01/11/2024", ativoInativo: "Ativo" },
  { codigo: "012", titulo: "Contrato L", situacao: "Inativo", inicio: "01/12/2024", fim: "01/12/2025", numero: "101010", edicao: "12ª Edição", editoraOriginal: "Editora O", produto: "Produto L", usuario: "Usuário 12", alteradoEm: "01/12/2024", vencUltPagto: "01/12/2024", ativoInativo: "Inativo" },
  { codigo: "013", titulo: "Contrato M", situacao: "Ativo", inicio: "01/01/2025", fim: "01/01/2026", numero: "111111", edicao: "13ª Edição", editoraOriginal: "Editora N", produto: "Produto M", usuario: "Usuário 13", alteradoEm: "01/01/2025", vencUltPagto: "01/01/2025", ativoInativo: "Ativo" },
  { codigo: "014", titulo: "Contrato N", situacao: "Inativo", inicio: "01/02/2025", fim: "01/02/2026", numero: "121212", edicao: "14ª Edição", editoraOriginal: "Editora M", produto: "Produto N", usuario: "Usuário 14", alteradoEm: "01/02/2025", vencUltPagto: "01/02/2025", ativoInativo: "Inativo" },
  { codigo: "015", titulo: "Contrato O", situacao: "Ativo", inicio: "01/03/2025", fim: "01/03/2026", numero: "131313", edicao: "15ª Edição", editoraOriginal: "Editora L", produto: "Produto O", usuario: "Usuário 15", alteradoEm: "01/03/2025", vencUltPagto: "01/03/2025", ativoInativo: "Ativo" },
  { codigo: "016", titulo: "Contrato P", situacao: "Inativo", inicio: "01/04/2025", fim: "01/04/2026", numero: "141414", edicao: "16ª Edição", editoraOriginal: "Editora K", produto: "Produto P", usuario: "Usuário 16", alteradoEm: "01/04/2025", vencUltPagto: "01/04/2025", ativoInativo: "Inativo" },
  { codigo: "017", titulo: "Contrato Q", situacao: "Ativo", inicio: "01/05/2025", fim: "01/05/2026", numero: "151515", edicao: "17ª Edição", editoraOriginal: "Editora J", produto: "Produto Q", usuario: "Usuário 17", alteradoEm: "01/05/2025", vencUltPagto: "01/05/2025", ativoInativo: "Ativo" },
  { codigo: "018", titulo: "Contrato R", situacao: "Inativo", inicio: "01/06/2025", fim: "01/06/2026", numero: "161616", edicao: "18ª Edição", editoraOriginal: "Editora I", produto: "Produto R", usuario: "Usuário 18", alteradoEm: "01/06/2025", vencUltPagto: "01/06/2025", ativoInativo: "Inativo" },
  { codigo: "019", titulo: "Contrato S", situacao: "Ativo", inicio: "01/07/2025", fim: "01/07/2026", numero: "171717", edicao: "19ª Edição", editoraOriginal: "Editora H", produto: "Produto S", usuario: "Usuário 19", alteradoEm: "01/07/2025", vencUltPagto: "01/07/2025", ativoInativo: "Ativo" },
  { codigo: "020", titulo: "Contrato T", situacao: "Inativo", inicio: "01/08/2025", fim: "01/08/2026", numero: "181818", edicao: "20ª Edição", editoraOriginal: "Editora G", produto: "Produto T", usuario: "Usuário 20", alteradoEm: "01/08/2025", vencUltPagto: "01/08/2025", ativoInativo: "Inativo" },
  { codigo: "021", titulo: "Contrato U", situacao: "Ativo", inicio: "01/09/2025", fim: "01/09/2026", numero: "191919", edicao: "21ª Edição", editoraOriginal: "Editora F", produto: "Produto U", usuario: "Usuário 21", alteradoEm: "01/09/2025", vencUltPagto: "01/09/2025", ativoInativo: "Ativo" },
  { codigo: "022", titulo: "Contrato V", situacao: "Inativo", inicio: "01/10/2025", fim: "01/10/2026", numero: "202020", edicao: "22ª Edição", editoraOriginal: "Editora E", produto: "Produto V", usuario: "Usuário 22", alteradoEm: "01/10/2025", vencUltPagto: "01/10/2025", ativoInativo: "Inativo" },
  { codigo: "023", titulo: "Contrato W", situacao: "Ativo", inicio: "01/11/2025", fim: "01/11/2026", numero: "212121", edicao: "23ª Edição", editoraOriginal: "Editora D", produto: "Produto W", usuario: "Usuário 23", alteradoEm: "01/11/2025", vencUltPagto: "01/11/2025", ativoInativo: "Ativo" },
  { codigo: "024", titulo: "Contrato X", situacao: "Inativo", inicio: "01/12/2025", fim: "01/12/2026", numero: "222222", edicao: "24ª Edição", editoraOriginal: "Editora C", produto: "Produto X", usuario: "Usuário 24", alteradoEm: "01/12/2025", vencUltPagto: "01/12/2025", ativoInativo: "Inativo" },
  { codigo: "025", titulo: "Contrato Y", situacao: "Ativo", inicio: "01/01/2026", fim: "01/01/2027", numero: "232323", edicao: "25ª Edição", editoraOriginal: "Editora B", produto: "Produto Y", usuario: "Usuário 25", alteradoEm: "01/01/2026", vencUltPagto: "01/01/2026", ativoInativo: "Ativo" },
  { codigo: "026", titulo: "Contrato Z", situacao: "Inativo", inicio: "01/02/2026", fim: "01/02/2027", numero: "242424", edicao: "26ª Edição", editoraOriginal: "Editora A", produto: "Produto Z", usuario: "Usuário 26", alteradoEm: "01/02/2026", vencUltPagto: "01/02/2026", ativoInativo: "Inativo" },
  { codigo: "027", titulo: "Contrato AA", situacao: "Ativo", inicio: "01/03/2026", fim: "01/03/2027", numero: "252525", edicao: "27ª Edição", editoraOriginal: "Editora Z", produto: "Produto AA", usuario: "Usuário 27", alteradoEm: "01/03/2026", vencUltPagto: "01/03/2026", ativoInativo: "Ativo" },
  { codigo: "028", titulo: "Contrato BB", situacao: "Inativo", inicio: "01/04/2026", fim: "01/04/2027", numero: "262626", edicao: "28ª Edição", editoraOriginal: "Editora Y", produto: "Produto BB", usuario: "Usuário 28", alteradoEm: "01/04/2026", vencUltPagto: "01/04/2026", ativoInativo: "Inativo" },
  { codigo: "029", titulo: "Contrato CC", situacao: "Ativo", inicio: "01/05/2026", fim: "01/05/2027", numero: "272727", edicao: "29ª Edição", editoraOriginal: "Editora X", produto: "Produto CC", usuario: "Usuário 29", alteradoEm: "01/05/2026", vencUltPagto: "01/05/2026", ativoInativo: "Ativo" },
  { codigo: "030", titulo: "Contrato DD", situacao: "Inativo", inicio: "01/06/2026", fim: "01/06/2027", numero: "282828", edicao: "30ª Edição", editoraOriginal: "Editora W", produto: "Produto DD", usuario: "Usuário 30", alteradoEm: "01/06/2026", vencUltPagto: "01/06/2026", ativoInativo: "Inativo" },

];

export type DireitoAutoral = {
  codigo: string;
  titulo: string;
  situacao: string;
  inicio: string;
  fim: string;
  numero: string;
  edicao: string;
  editoraOriginal: string;
  produto: string;
  usuario: string;
  alteradoEm: string;
  vencUltPagto: string;
  ativoInativo: string;
};

export const columns: ColumnDef<DireitoAutoral>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  { accessorKey: "codigo", header: "Código", cell: ({ row }) => <div className="text-center">{row.getValue("codigo")}</div> },
  {
    accessorKey: "titulo",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Titulo <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => <div>{row.getValue("titulo")}</div>,
  },
  { accessorKey: "situacao", header: "Situação", cell: ({ row }) => <div>{row.getValue("situacao")}</div> },
  { accessorKey: "inicio", header: "Início Contrato", cell: ({ row }) => <div>{row.getValue("inicio")}</div> },
  { accessorKey: "fim", header: "Fim Contrato", cell: ({ row }) => <div>{row.getValue("fim")}</div> },
  { accessorKey: "numero", header: "Número", cell: ({ row }) => <div>{row.getValue("numero")}</div> },
  { accessorKey: "edicao", header: "Edição Original", cell: ({ row }) => <div>{row.getValue("edicao")}</div> },

  // Campos adicionados conforme solicitado
  { accessorKey: "editoraOriginal", header: "Editora Original", cell: ({ row }) => <div>{row.getValue("editoraOriginal")}</div> },
  { accessorKey: "produto", header: "Produto", cell: ({ row }) => <div>{row.getValue("produto")}</div> },
  { accessorKey: "usuario", header: "Usuário", cell: ({ row }) => <div>{row.getValue("usuario")}</div> },
  { accessorKey: "alteradoEm", header: "Alterado em", cell: ({ row }) => <div>{row.getValue("alteradoEm")}</div> },
  { accessorKey: "vencUltPagto", header: "Venc. Último Pagamento", cell: ({ row }) => <div>{row.getValue("vencUltPagto")}</div> },
  { accessorKey: "ativoInativo", header: "Ativo/Inativo", cell: ({ row }) => <div>{row.getValue("ativoInativo")}</div> },

  {
    accessorKey: "actions",
    header: "",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <EllipsisVertical className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => console.log("Editar")}>
            <Pencil className="h-4 w-4 mr-2" />
            Editar
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => console.log("Excluir")} className="text-red-500">
            <Trash className="h-4 w-4 mr-2" />
            Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
export default function Page() {
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data: direitoAutoral,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });


  return (
    <div className="p-2 space-y-6">
      {/* Título e Botões principais */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-xl font-bold">Consulta de Direito Autoral</h1>
        <div className="flex gap-2">
          <Button variant="default"><Search />Pesquisar </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="default">
                Assistente <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => console.log("Fechamento")}>Fechamento</DropdownMenuItem>
              <DropdownMenuItem onClick={() => console.log("Relatório")}>Relatório</DropdownMenuItem>
              <DropdownMenuItem onClick={() => console.log("Cancelamento")}>Cancelamento</DropdownMenuItem>
              <DropdownMenuItem onClick={() => console.log("Provisionamento Financeiro")}>Provisionamento Financeiro</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="default"><FileDown />Exportar Lista</Button>
          <Button variant="default" className="flex items-center gap-2">
            <CirclePlus />
            <a href="/paginas/cadastros">Adicionar Direito Autoral</a>
          </Button>        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Filtros principais */}
        <div className="flex justify-between items-center">
          <div className="flex gap-2 w-full">
            <Input placeholder="Nome / Número do contrato ou Código" className="w-40 h-8" />
            <Select>
              <SelectTrigger className="w-40 h-8">
                <SelectValue placeholder="Contrato Master" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="op1">Opção 1</SelectItem>
                <SelectItem value="op2">Opção 2</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40 h-8">
                <SelectValue placeholder="Favorecido/Agente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="op1">Opção 1</SelectItem>
                <SelectItem value="op2">Opção 2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Indicadores estilizados */}
          <div className="flex items-center justify-between gap-4 whitespace-nowrap">
            <div className="flex text-sm">
              <span className="px-3 h-[36px] flex items-center rounded-l-lg border border-gray-400 border-r-0">
                Contratos a vencer: <strong className=" mx-1 px-1">0</strong>
              </span>
              <span className="px-3 h-[36px] flex items-center rounded-r-lg border border-gray-400">
                Contratos vencidos: <strong className="mx-1 px-1 ">30</strong>
              </span>
            </div>
            <Button onClick={() => setShowMoreFilters(!showMoreFilters)} variant="outline">
              <SlidersVertical /> Filtros
            </Button>
          </div>
        </div>

        {/* Filtros adicionais alinhados exatamente abaixo dos principais */}
        {showMoreFilters && (
          <>
            <div className="flex gap-2 w-full">
              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Situação" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="inativo">Inativo</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Produto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="livro">Livro</SelectItem>
                  <SelectItem value="revista">Revista</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Editora" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="editora1">Editora 1</SelectItem>
                  <SelectItem value="editora2">Editora 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 w-full">

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Área" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="area1">Área 1</SelectItem>
                  <SelectItem value="area2">Área 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Grupo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grupo1">Grupo 1</SelectItem>
                  <SelectItem value="grupo2">Grupo 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Sub Grupo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="subgrupo1">Sub Grupo 1</SelectItem>
                  <SelectItem value="subgrupo2">Sub Grupo 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 w-full">

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Coleção" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="colecao1">Coleção 1</SelectItem>
                  <SelectItem value="colecao2">Coleção 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Assunto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="assunto1">Assunto 1</SelectItem>
                  <SelectItem value="assunto2">Assunto 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Editora Original" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="editoraoriginal1">Editora Original 1</SelectItem>
                  <SelectItem value="editoraoriginal2">Editora Original 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 w-full">

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Periodicidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="periodicidade1">Periodicidade 1</SelectItem>
                  <SelectItem value="periodicidade2">Periodicidade 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Tipo do Contrato" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bruto">Bruto</SelectItem>
                  <SelectItem value="liquido">Líquido</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Autor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="autor1">Autor 1</SelectItem>
                  <SelectItem value="autor2">Autor 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 w-full">

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Ativo/Inativo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="inativo">Inativo</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="Somente Bloqueados" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sim">Sim</SelectItem>
                  <SelectItem value="nao">Não</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-40 h-8">
                  <SelectValue placeholder="País" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brasil">Brasil</SelectItem>
                  <SelectItem value="portugal">Portugal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Nenhum resultado encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

      </div>
      <div className="flex items-center justify-between px-2">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} de{" "}
          {table.getFilteredRowModel().rows.length} linha(s) selecionadas.
        </div>
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">Itens por página</p>
            <Select
              value={`${table.getState().pagination.pageSize}`}
              onValueChange={(value) => {
                table.setPageSize(Number(value))
              }}
            >
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue placeholder={table.getState().pagination.pageSize} />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 40, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex w-[100px] items-center justify-center text-sm font-medium">
            Página {table.getState().pagination.pageIndex + 1} de{" "}
            {table.getPageCount()}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Go to first page</span>
              <ChevronsLeft />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Go to previous page</span>
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Go to next page</span>
              <ChevronRight />
            </Button>
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Go to last page</span>
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}