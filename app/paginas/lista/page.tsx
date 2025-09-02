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

// Dados das editoras
const editoras = [
    { codEditora: 1, editora: "Editora Alpha", editoraGrupo: "Grupo A" },
    { codEditora: 2, editora: "Editora Beta", editoraGrupo: "Grupo B" },
    { codEditora: 3, editora: "Editora Gamma", editoraGrupo: "Grupo A" },
    { codEditora: 4, editora: "Editora Delta", editoraGrupo: "Grupo C" },
    { codEditora: 5, editora: "Editora Épsilon", editoraGrupo: "Grupo B" },
    { codEditora: 6, editora: "Editora Zeta", editoraGrupo: "Grupo A" },
    { codEditora: 7, editora: "Editora Theta", editoraGrupo: "Grupo C" },
    { codEditora: 8, editora: "Editora Iota", editoraGrupo: "Grupo B" },
    { codEditora: 9, editora: "Editora Kappa", editoraGrupo: "Grupo A" },
    { codEditora: 10, editora: "Editora Lambda", editoraGrupo: "Grupo C" },
    { codEditora: 11, editora: "Editora Alpha", editoraGrupo: "Grupo A" },
    { codEditora: 12, editora: "Editora Beta", editoraGrupo: "Grupo B" },
    { codEditora: 13, editora: "Editora Gamma", editoraGrupo: "Grupo A" },
    { codEditora: 14, editora: "Editora Delta", editoraGrupo: "Grupo C" },
    { codEditora: 15, editora: "Editora Épsilon", editoraGrupo: "Grupo B" },
    { codEditora: 16, editora: "Editora Zeta", editoraGrupo: "Grupo A" },
    { codEditora: 17, editora: "Editora Theta", editoraGrupo: "Grupo C" },
    { codEditora: 18, editora: "Editora Iota", editoraGrupo: "Grupo B" },
    { codEditora: 19, editora: "Editora Kappa", editoraGrupo: "Grupo A" },
    { codEditora: 20, editora: "Editora Lambda", editoraGrupo: "Grupo C" },
];

// Definição do tipo
export type Editora = {
    codEditora: number;
    editora: string;
    editoraGrupo: string;
};

// Definição das colunas
export const columns: ColumnDef<Editora>[] = [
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
        accessorKey: "codEditora",
        header: "Código",
        cell: ({ row }) => <div className="text-center">{row.getValue("codEditora")}</div>,
    },
    {
        accessorKey: "editora",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Editora <ArrowUpDown />
            </Button>
        ),
        cell: ({ row }) => <div>{row.getValue("editora")}</div>,
    },
    {
        accessorKey: "editoraGrupo",
        header: "Grupo",
        cell: ({ row }) => <div >{row.getValue("editoraGrupo")}</div>,
    },
    {
        accessorKey: "actions",
        header: "",
        cell: ({ row }) => <div className="flex items-center gap-1"><button><Pencil className="pr-1" size={20}/></button><button> <Trash size={20}/></button></div>,
    }
];

export default function Page() {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});

    const table = useReactTable({
        data: editoras,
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
                    placeholder="Filtrar editoras..."
                    value={(table.getColumn("editora")?.getFilterValue() as string) ?? ""}
                    onChange={(event) => table.getColumn("editora")?.setFilterValue(event.target.value)}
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
            <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
        </div>
    );
}