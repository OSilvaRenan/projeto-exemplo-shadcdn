"use client";

import * as React from "react";
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, MoreHorizontal, Pencil, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

// Dados dos autores
const autores = [
    { codAutor: 1, autor: "Machado de Assis", autorGrupo: "Romance" },
    { codAutor: 2, autor: "Clarice Lispector", autorGrupo: "Ficção" },
    { codAutor: 3, autor: "Guimarães Rosa", autorGrupo: "Regionalismo" },
    { codAutor: 4, autor: "Carlos Drummond de Andrade", autorGrupo: "Poesia" },
    { codAutor: 5, autor: "Graciliano Ramos", autorGrupo: "Regionalismo" },
    { codAutor: 6, autor: "Monteiro Lobato", autorGrupo: "Infantil" },
    { codAutor: 7, autor: "Cecília Meireles", autorGrupo: "Poesia" },
    { codAutor: 8, autor: "Jorge Amado", autorGrupo: "Romance" },
    { codAutor: 9, autor: "Lygia Fagundes Telles", autorGrupo: "Ficção" },
    { codAutor: 10, autor: "Rubem Fonseca", autorGrupo: "Policial" },
    { codAutor: 11, autor: "João Pereira", autorGrupo: "Literatura" },
    { codAutor: 12, autor: "Maria Souza", autorGrupo: "Ciência" },
    { codAutor: 13, autor: "Carlos Mendes", autorGrupo: "Ficção Policial" },
    { codAutor: 14, autor: "Fernanda Lima", autorGrupo: "Infantil" },
    { codAutor: 15, autor: "Ricardo Oliveira", autorGrupo: "Tecnologia" },
    { codAutor: 16, autor: "Ana Clara Ribeiro", autorGrupo: "Poesia Contemporânea" },
    { codAutor: 17, autor: "Gustavo Ferreira", autorGrupo: "Jornalismo Investigativo" },
    { codAutor: 18, autor: "Beatriz Martins", autorGrupo: "Quadrinhos" },
    { codAutor: 19, autor: "Eduardo Santana", autorGrupo: "Filosofia" },
    { codAutor: 20, autor: "Patrícia Almeida", autorGrupo: "Culinária" },
    { codAutor: 21, autor: "Fábio Costa", autorGrupo: "Literatura Clássica" },
    { codAutor: 22, autor: "Carolina Silva", autorGrupo: "Autoajuda" },
    { codAutor: 23, autor: "Rafael Antunes", autorGrupo: "Economia" },
    { codAutor: 24, autor: "Laura Vasconcelos", autorGrupo: "Ficção Científica" },
    { codAutor: 25, autor: "Alexandre Borges", autorGrupo: "História" },
    { codAutor: 26, autor: "Vanessa Teixeira", autorGrupo: "Moda" },
    { codAutor: 27, autor: "Felipe Rocha", autorGrupo: "Música" },
    { codAutor: 28, autor: "Júlia Nascimento", autorGrupo: "Educação" },
    { codAutor: 29, autor: "Thiago Moreira", autorGrupo: "Esportes" },
    { codAutor: 30, autor: "Camila Lopes", autorGrupo: "Fantasia" },
];

// Definição do tipo
export type Autor = {
    codAutor: number;
    autor: string;
    autorGrupo: string;
};

// Definição das colunas
export const columns: ColumnDef<Autor>[] = [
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
    {
        accessorKey: "codAutor",
        header: "Código",
        cell: ({ row }) => <div className="text-center">{row.getValue("codAutor")}</div>,
    },
    {
        accessorKey: "autor",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Autor <ArrowUpDown />
            </Button>
        ),
        cell: ({ row }) => <div>{row.getValue("autor")}</div>,
    },
    {
        accessorKey: "autorGrupo",
        header: "Grupo",
        cell: ({ row }) => <div>{row.getValue("autorGrupo")}</div>,
    },
    {
        accessorKey: "actions",
        header: "",
        cell: ({ row }) => (
            <div className="flex items-center gap-1">
                <button><Pencil className="pr-1" size={20} /></button>
                <button><Trash size={20} /></button>
            </div>
        ),
    },
];

export default function Page() {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});

    const table = useReactTable({
        data: autores,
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
        <div className="w-full">
            <div className="flex items-center py-4">
                <Input
                    placeholder="Filtrar autores..."
                    value={(table.getColumn("autor")?.getFilterValue() as string) ?? ""}
                    onChange={(event) => table.getColumn("autor")?.setFilterValue(event.target.value)}
                    className="max-w-sm"
                />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="ml-auto">
                            Colunas <ChevronDown />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {table.getAllColumns()
                            .filter((column) => column.getCanHide())
                            .map((column) => (
                                <DropdownMenuCheckboxItem
                                    key={column.id}
                                    className="capitalize"
                                    checked={column.getIsVisible()}
                                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                                >
                                    {column.id}
                                </DropdownMenuCheckboxItem>
                            ))}
                    </DropdownMenuContent>
                </DropdownMenu>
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
            <div className="flex items-center justify-center space-x-2 py-4">
                {Array.from({ length: table.getPageCount() }, (_, i) => (
                    <Button
                        key={i}
                        variant={table.getState().pagination.pageIndex === i ? "default" : "outline"}
                        size="sm"
                        onClick={() => table.setPageIndex(i)}
                    >
                        {i + 1}
                    </Button>
                ))}
            </div>
        </div>
    );
}