"use client"
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TabsContent } from "@/components/ui/tabs";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnFiltersState, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, SortingState, useReactTable, VisibilityState } from "@tanstack/react-table";
import { Folder, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const columns = [
  { accessorKey: "seq", header: "Seq." },
  { accessorKey: "DatVencto", header: "Data Vencto" },
  { accessorKey: "valor", header: "Valor" },
  { accessorKey: "agente", header: "Agente" },
  { accessorKey: "descricao", header: "Descrição" },
  { accessorKey: "pagamento", header: "Pagamento" },
  { accessorKey: "vlrModo", header: "Vlr Modo" },
];


export function GarantiaTabs() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState([
    {
      seq: 1,
      datVencto: "10/05/2025",
      valor: "R$ 1.500,00",
      agente: "Banco XPTO",
      descricao: "Parcela de garantia",
      pagamento: "Pendente",
      vlrModo: "Crédito",
    },
    {
      seq: 2,
      datVencto: "15/06/2025",
      valor: "R$ 2.000,00",
      agente: "Banco ABC",
      descricao: "Garantia inicial",
      pagamento: "Pago",
      vlrModo: "Débito",
    },
    {
      seq: 3,
      datVencto: "20/07/2025",
      valor: "R$ 750,00",
      agente: "Banco XYZ",
      descricao: "Depósito de garantia",
      pagamento: "Pendente",
      vlrModo: "Crédito",
    },
  ]);

  const table = useReactTable({
    data: data,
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

  const formSchema = z.object({
    Seq: z.string(),
    DatVencto: z.string(),
    Valor: z.coerce.number(),
    Agente: z.string(),
    Pagamento: z.string(),
    Descricao: z.string(),
    VlrModo: z.string(),
    btnSalvar: z.string(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Seq: "",
      DatVencto: "",
      Valor: 0,
      Agente: "",
      Pagamento: "",
      Descricao: "",
      VlrModo: "",
      btnSalvar: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newEntry = {
      seq: Number(values.Seq),
      datVencto: new Date().toLocaleDateString(), // Define a data atual automaticamente
      valor: `R$ ${values.Valor.toFixed(2)}`,
      agente: values.Agente,
      descricao: values.Descricao,
      pagamento: values.Pagamento,
      vlrModo: values.VlrModo,
    };
  
    setData([...data, newEntry]);
    form.reset();
    setIsOpen(false);
  
  }

  return (
    <TabsContent value="garantia">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Garantia</h2>
          <div className="flex gap-4">
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Plus size={20} />
                  Novo
                </Button>
              </DialogTrigger>
              <DialogContent className="min-w-5xl ">
                <DialogTitle>Adicionar Nova Garantia</DialogTitle>
                <DialogDescription>Preencha os detalhes abaixo para adicionar uma nova garantia.</DialogDescription>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8 @container"
                  >
                    <div className="grid grid-cols-12 gap-4">
                      <FormField
                        control={form.control}
                        name="Seq"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @5xl:col-span-4 @3xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="flex shrink-0">Seq.</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Input
                                  key="number-input-0"
                                  placeholder=""
                                  type="number"
                                  id="Seq"
                                  className=""
                                  {...field}
                                />
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="Valor"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @5xl:col-span-12 @3xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="flex shrink-0">Valor</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Input
                                  key="text-input-1"
                                  placeholder=""
                                  type="text"
                                  id="Valor"
                                  className=""
                                  {...field}
                                />
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="Agente"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @5xl:col-span-12 @3xl:col-span-5 col-start-auto @3xl:col-start-1 flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="flex shrink-0">Agente</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Select key="agente"{...field} onValueChange={field.onChange} >
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder="" className="w-full" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem key="option1" value="option1">
                                      Option 1
                                    </SelectItem>

                                    <SelectItem key="option2" value="option2">
                                      Option 2
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="Pagamento"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @5xl:col-span-6 @3xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="flex shrink-0">Pagamento</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Select onValueChange={field.onChange}
                                  key="pagamento"
                                  {...field}
                                >
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder="" className="w-full" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem key="Pendente" value="Pendente">
                                      Pendente
                                    </SelectItem>

                                    <SelectItem key="Pago" value="Pago">
                                      Pago
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="Descricao"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @5xl:col-span-6 @3xl:col-span-5 col-start-auto @3xl:col-start-1 flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="flex shrink-0">Descrição</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Input
                                  key="text-input-0"
                                  placeholder=""
                                  type="text"
                                  id="Descricao"
                                  className=""
                                  {...field}
                                />
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="VlrModo"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @3xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="flex shrink-0">Valor Modo</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Select
                                  key="VlrModo"
                                  onValueChange={field.onChange}
                                  {...field}
                                >
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder="" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem key="Crédito" value="Crédito">
                                      Crédito
                                    </SelectItem>

                                    <SelectItem key="Débito" value="Débito">
                                      Débito
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="btnSalvar"
                        render={({ field }) => (
                          <FormItem className="col-span-12 @5xl:col-span-12 @3xl:col-span-3 col-start-auto @5xl:col-start-10 @3xl:col-start-1 flex flex-col gap-2 space-y-0 items-start">
                            <FormLabel className="hidden shrink-0">Salvar</FormLabel>

                            <div className="w-full">
                              <FormControl>
                                <Button
                                  key="button-0"
                                  id="button-0"
                                  name=""
                                  className="w-full"
                                >
                                  Salvar
                                </Button>
                              </FormControl>

                              <FormMessage />
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>


            <button className="p-2 border rounded flex items-center gap-2">
              <Folder size={20} />
              Pasta
            </button>
          </div>
        </div>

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
        <div className="flex gap-4 items-center">
          <label className="font-medium">Total Adiantamento:</label>
          <input
            type="text"
            value="0,00"
            readOnly
            className="border px-2 py-1 w-24"
          />
        </div>

        <div className="flex gap-4 items-center">
          <label className="font-medium">Qtd Mínima p/Pagto:</label>
          <input
            type="text"
            value="0,00"
            readOnly
            className="border px-2 py-1 w-24"
          />
        </div>
      </div>
    </TabsContent>
  );
}