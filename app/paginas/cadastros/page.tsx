"use client";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export default function CadastroDireitoAutoral() {
  const formSchema = z.object({
    txtTitulo: z.string(),
    txtNContrato: z.string(),
    txtCodigo: z.string(),
    txtAlteradoPorEm: z.string(),
    "date-0": z.string(),
    "date-1": z.string(),
    datLimitePublicacao: z.string(),
    datPrazoRetirada: z.string(),
    datUltimoAcerto: z.string(),
    "select-0": z.string(),
    "text-input-4": z.string(),
    "checkbox-0": z.string(),
    "text-input-5": z.string(),
    "select-1": z.string(),
    "select-2": z.string(),
    "text-input-7": z.string(),
    "text-input-8": z.string(),
    "text-input-6": z.string(),
    "select-3": z.string(),
    "select-4": z.string(),
    "select-5": z.string(),
    txtTitulo1: z.string(),
    txtNContrato1: z.string(),
    "select-21": z.string(),
    "select-01": z.string(),
    "text-input-41": z.string(),
    "date-01": z.string(),
    "select-31": z.string(),
    "text-input-51": z.string(),
    "text-input-71": z.string(),
    "checkbox-01": z.string(),
    "checkbox-21": z.string(),
    "checkbox-1": z.string(),
    "checkbox-3": z.string(),
    btnVoltar: z.string(),
    btnSalvar: z.string(),
    "select-11": z.string(),
    "select-011": z.string(),
    "select-211": z.string(),
    "select-311": z.string(),
    "select-411": z.string(),
    "date-011": z.string(),
    "date-11": z.string(),
    "select-51": z.string(),
    "number-input-0": z.coerce.number(),
    "btnSalvar1": z.string(),
    "date-2": z.string(),
    "button-1": z.string(),
    "button-2": z.string(),
    "button-3": z.string(),
    "button-4": z.string(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      txtTitulo: "",
      txtNContrato: "",
      txtCodigo: "",
      txtAlteradoPorEm: "SUPORTE 02/05/2025",
      "date-0": "",
      "date-1": "",
      datLimitePublicacao: "",
      datPrazoRetirada: "",
      datUltimoAcerto: "",
      "select-0": "",
      "text-input-4": "",
      "checkbox-0": "",
      "text-input-5": "",
      "select-1": "",
      "select-2": "",
      "text-input-7": "",
      "text-input-8": "",
      "text-input-6": "",
      "select-3": "",
      "select-4": "",
      "select-5": "",
      "txtTitulo1": "",
      "txtNContrato1": "",
      "select-21": "",
      "select-01": "",
      "text-input-41": "",
      "date-01": "",
      "select-31": "",
      "text-input-51": "",
      "text-input-71": "",
      "checkbox-01": "",
      "checkbox-21": "",
      "checkbox-1": "",
      "checkbox-3": "",
      btnVoltar: "",
      btnSalvar: "",
      "select-11": "",
      "select-011": "",
      "select-211": "",
      "select-311": "",
      "select-411": "",
      "date-011": "",
      "date-11": "",
      "select-51": "",
      "number-input-0": 0,
      "btnSalvar1": "",
      "date-2": "",
      "button-1": "",
      "button-2": "",
      "button-3": "",
      "button-4": "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  const [activeIndex, setActiveIndex] = useState(0);
  const tabNames = [
    "adicional",
    "colecao",
    "garantia",
    "faixa",
    "favorecido",
    "obs_master",
    "produto",
    "autor",
    "historico",
    "contatos",
  ];

  const nextTab = () => {
    setActiveIndex((prev: number) => (prev < tabNames.length - 1 ? prev + 1 : prev));
  };

  const prevTab = () => {
    setActiveIndex((prev: number) => (prev > 0 ? prev - 1 : prev));
  };


  return (
    <div className="p-4 space-y-4">
      {/* Título do formulário e botões alinhados à direita */}
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold">Cadastro de Direito Autoral</h1>
        <div className="flex gap-2">
          <Button variant="outline">Cancelar</Button>
          <Button>Salvar</Button>
        </div>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 @container"
        >
          <div className="grid grid-cols-12 gap-4">
            <FormField
              control={form.control}
              name="txtTitulo"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Titulo</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-0"
                        placeholder=""
                        type="text"
                        id="txtTitulo"
                        className="h-8"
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
              name="txtNContrato"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex @5xl:flex shrink-0">
                    Nº Contrato
                  </FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-1"
                        placeholder=""
                        type="text"
                        id="txtNContrato"
                        className="h-8"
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
              name="txtCodigo"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Código</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-2"
                        placeholder=""
                        type="text"
                        id="txtCodigo"
                        className="h-8"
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
              name="txtAlteradoPorEm"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">
                    Alterado por. em:
                  </FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-3"
                        placeholder=""
                        type="text"
                        id="txtAlteradoPorEm"
                        className="h-8"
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
              name="date-0"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Início Contrato</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className="justify-start text-left font-normal w-full h-8"
                            id="date-0"
                            name=""
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            <span className="text-muted-foreground">
                              Escolha a data
                            </span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" initialFocus />
                        </PopoverContent>
                      </Popover>
                    </FormControl>

                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="date-1"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Fim Contrato</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className="justify-start text-left font-normal w-full h-8"
                            id="date-1"
                            name=""
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            <span className="text-muted-foreground">
                              Escolha a data
                            </span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" initialFocus />
                        </PopoverContent>
                      </Popover>
                    </FormControl>

                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="datLimitePublicacao"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">
                    Limite Publicação
                  </FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className="justify-start text-left font-normal w-full h-8"
                            id="datLimitePublicacao"
                            name=""
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            <span className="text-muted-foreground">
                              Escolha a data
                            </span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" initialFocus />
                        </PopoverContent>
                      </Popover>
                    </FormControl>

                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="datPrazoRetirada"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Prazo Retirada</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className="justify-start text-left font-normal w-full h-8"
                            id="datPrazoRetirada"
                            name=""
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            <span className="text-muted-foreground">
                              Escolha a data
                            </span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" initialFocus />
                        </PopoverContent>
                      </Popover>
                    </FormControl>

                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="datUltimoAcerto"
              render={({ field }) => (
                <FormItem className="h-8 col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Último Acerto</FormLabel>

                  <div className="w-full h-8">
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className="justify-start text-left font-normal w-full h-8"
                            id="datUltimoAcerto"
                            name=""
                          >
                            <CalendarIcon className="mr-2 h-4 w-4 " />
                            <span className="text-muted-foreground">
                              Escolha a data
                            </span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" initialFocus />
                        </PopoverContent>
                      </Popover>
                    </FormControl>

                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="select-0"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start @5xl:items-start">
                  <FormLabel className="flex shrink-0">Situação</FormLabel>

                  <div className="w-full">
                    <FormControl className="h-8 w-full">
                      <Select
                        key="select-0"
                        {...field}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue placeholder="Selecione uma opção" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem key="1" value="1">
                            Ativo
                          </SelectItem>

                          <SelectItem key="2" value="2">
                            Inativo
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
              name="text-input-4"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Edição</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-4"
                        placeholder=""
                        type="text"
                        id="text-input-4"
                        className="h-8"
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
              name="checkbox-0"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 items-center h-8 pt-7">
                  <FormLabel className="hidden shrink-0">Ativo?</FormLabel>

                  <div className="w-full flex items-center ">
                    <FormControl>
                      <div
                        key="checkbox-0"
                        className="border-0 p-0 flex items-center space-x-2 "
                      >
                        <Checkbox id="checkbox-0" {...field} />
                        <div className="grid gap-1.5 leading-none pt-2">
                          <Label htmlFor="checkbox-0">Ativo?</Label>
                          <p className="text-sm text-muted-foreground"></p>
                        </div>
                      </div>
                    </FormControl>

                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="text-input-5"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Copyright</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-5"
                        placeholder=""
                        type="text"
                        id="text-input-5"
                        className="h-8"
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
              name="select-1"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">
                    Tipo de Controle de Saldo
                  </FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Select
                        key="select-1"
                        {...field}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue placeholder="Selecione uma opção" />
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
              name="select-2"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Moeda</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Select
                        key="select-2"

                        {...field}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue placeholder="Selecione uma opção" />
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
              name="text-input-7"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">
                    Saldo do Adiantamento
                  </FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-7"
                        placeholder=""
                        type="text"
                        id="text-input-7"
                        className="h-8"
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
              name="text-input-8"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Qtde Vendida</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-8"
                        placeholder=""
                        type="text"
                        id="text-input-8"
                        className="h-8"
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
              name="text-input-6"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Qtde Saldo</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Input
                        key="text-input-6"
                        placeholder=""
                        type="text"
                        id="text-input-6"
                        className="h-8"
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
              name="select-3"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Moeda Pago</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Select
                        key="select-3"
                        {...field}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue placeholder="Selecione uma opção" />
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
              name="select-4"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">Empresa</FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Select
                        key="select-4"
                        {...field}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue placeholder="Selecione uma opção" />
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
              name="select-5"
              render={({ field }) => (
                <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                  <FormLabel className="flex shrink-0">
                    Empresa Pagadora
                  </FormLabel>

                  <div className="w-full">
                    <FormControl>
                      <Select
                        key="select-5"
                        {...field}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma opção" />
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

          </div>

          <Tabs defaultValue="adicional" value={tabNames[activeIndex]} className="w-full ">
            <TabsList >
              <TabsTrigger value="adicional">Adicional</TabsTrigger>
              <TabsTrigger value="colecao">Coleção</TabsTrigger>
              <TabsTrigger value="garantia">Garantia</TabsTrigger>
              <TabsTrigger value="faixa">Faixa</TabsTrigger>
              <TabsTrigger value="favorecido">Favorecido</TabsTrigger>
              <TabsTrigger value="obs_master">Obs / Master</TabsTrigger>
              <TabsTrigger value="produto">Produto</TabsTrigger>
              <TabsTrigger value="autor">Autor</TabsTrigger>
              <TabsTrigger value="historico">Histórico</TabsTrigger>
              <TabsTrigger value="contatos">Contatos</TabsTrigger>
            </TabsList>
            <TabsContent value="adicional" className="pt-3">
              <div className="grid grid-cols-12 gap-4 pt-3">
                <FormField
                  control={form.control}
                  name="txtTitulo"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">
                        Titulo Original:
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Input
                            key="text-input-0"
                            placeholder=""
                            type="text"
                            id="txtTitulo"
                            className="h-8"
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
                  name="txtNContrato"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex @5xl:flex shrink-0">
                        Idioma Original
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Input
                            key="text-input-1"
                            placeholder=""
                            type="text"
                            id="txtNContrato"
                            className="h-8"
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
                  name="select-2"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">
                        Editora Original:
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Select
                            key="select-2"
                            {...field}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue placeholder="Selecione uma opção" />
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
                  name="select-0"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start @5xl:items-start">
                      <FormLabel className="flex shrink-0">País Orignal</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Select
                            key="select-0"
                            {...field}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue placeholder="Selecione uma opção" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem key="1" value="1">
                                Ativo
                              </SelectItem>

                              <SelectItem key="2" value="2">
                                Inativo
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
                  name="text-input-4"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">Autor</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Input
                            key="text-input-4"
                            placeholder=""
                            type="text"
                            id="text-input-4"
                            className="h-8"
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
                  name="date-0"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">Data Publicação</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant={"outline"}
                                className="justify-start text-left font-normal w-full h-8"
                                id="date-0"
                                name=""
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                <span className="text-muted-foreground">
                                  Pick a date
                                </span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar mode="single" initialFocus />
                            </PopoverContent>
                          </Popover>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="select-3"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">
                        Idioma Relatório
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Select
                            key="select-3"
                            {...field}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue placeholder="Selecione uma opção" />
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
                  name="text-input-5"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">Contato</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Input
                            key="text-input-5"
                            placeholder=""
                            type="text"
                            id="text-input-5"
                            className="h-8"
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
                  name="text-input-7"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="flex shrink-0">E-mail</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Input
                            key="text-input-7"
                            placeholder=""
                            type="text"
                            id="text-input-7"
                            className="h-8"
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
                  name="checkbox-0"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">
                        Apuração do Valor pelo Pago
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <div
                            key="checkbox-0"
                            className="border-0 p-0 flex items-start space-x-2"
                          >
                            <Checkbox id="checkbox-0" {...field} />
                            <div className="grid gap-1.5 leading-none">
                              <Label htmlFor="checkbox-0">
                                Apuração do Valor pelo Pago
                              </Label>
                              <p className="text-sm text-muted-foreground"></p>
                            </div>
                          </div>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  name="checkbox-1"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">
                        Apresenta Composição do Valor Médio
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <div
                            key="checkbox-2"
                            className="border-0 p-0 flex items-start space-x-2"
                          >
                            <Checkbox id="checkbox-2" {...field} />
                            <div className="grid gap-1.5 leading-none">
                              <Label htmlFor="checkbox-2">
                                Apresenta Composição do Valor Médio
                              </Label>
                              <p className="text-sm text-muted-foreground"></p>
                            </div>
                          </div>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="checkbox-1"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">
                        Resumir por tipo de Operação
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <div
                            key="checkbox-1"
                            className="border-0 p-0 flex items-start space-x-2"
                          >
                            <Checkbox id="checkbox-1" {...field} />
                            <div className="grid gap-1.5 leading-none">
                              <Label htmlFor="checkbox-1">
                                Resumir por tipo de Operação
                              </Label>
                              <p className="text-sm text-muted-foreground"></p>
                            </div>
                          </div>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="checkbox-3"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-6 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">
                        Apresenta a Qtde Faturada
                      </FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <div
                            key="checkbox-3"
                            className="border-0 p-0 flex items-start space-x-2"
                          >
                            <Checkbox id="checkbox-3" {...field} />
                            <div className="grid gap-1.5 leading-none">
                              <Label htmlFor="checkbox-3">
                                Apresenta a Qtde Faturada
                              </Label>
                              <p className="text-sm text-muted-foreground"></p>
                            </div>
                          </div>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            </TabsContent>
            <TabsContent value="colecao"> <div className="grid grid-cols-12 gap-4">
              <FormField
                control={form.control}
                name="select-1"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">Editora</FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Select
                          key="select-1"
                          {...field}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="Selecione uma opção" />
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
                name="select-0"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start @5xl:items-start">
                    <FormLabel className="flex shrink-0">Coleção</FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Select
                          key="select-0"
                          {...field}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="Selecione uma opção" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem key="1" value="1">
                              Ativo
                            </SelectItem>

                            <SelectItem key="2" value="2">
                              Inativo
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
                name="select-2"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">Sub Coleção</FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Select
                          key="select-2"
                          {...field}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="Selecione uma opção" />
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
                name="select-3"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto @5xl:col-start-1 flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">Grupo</FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Select
                          key="select-3"
                          {...field}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="Selecione uma opção" />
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
                name="select-4"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">Grupo Item</FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Select
                          key="select-4"
                          {...field}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="Selecione uma opção" />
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
                name="date-0"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">
                      Previsão de Publicação
                    </FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className="justify-start text-left font-normal w-full h-8"
                              id="date-0"
                              name=""
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              <span className="text-muted-foreground">
                                Pick a date
                              </span>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" initialFocus />
                          </PopoverContent>
                        </Popover>
                      </FormControl>

                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date-1"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">
                      Compra do Contrato
                    </FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className="justify-start text-left font-normal w-full h-8"
                              id="date-1"
                              name=""
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              <span className="text-muted-foreground">
                                Pick a date
                              </span>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" initialFocus />
                          </PopoverContent>
                        </Popover>
                      </FormControl>

                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="select-5"
                render={({ field }) => (
                  <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto @5xl:col-start-1 flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">Condição Pagto</FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Select
                          key="select-5"
                          {...field}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="Selecione uma opção" />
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
                name="number-input-0"
                render={({ field }) => (
                  <FormItem className="col-span-2 @5xl:col-span-1 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 @5xl:flex-row @5xl:gap-2 @5xl:space-y-0 items-end">
                    <FormLabel className="flex @5xl:hidden shrink-0"></FormLabel>

                    <div className="w-full ">
                      <FormControl>
                        <Input
                          key="number-input-0"
                          placeholder=""
                          type="number"
                          id="number-input-0"
                          className="h-8"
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
                name="btnSalvar"
                render={({ field }) => (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button key="button-0" id="btnSalvar" className="w-full h-8 flex items-end mt-6">
                        Países Licenciados
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="w-[90vw] max-w-none p-6">
                      <DialogHeader>
                        <DialogTitle>Países Licenciados</DialogTitle>
                      </DialogHeader>

                      {/* Seção de input */}
                      <div className="flex gap-4 items-center w-full mb-4">
                        <label htmlFor="pais" className="font-medium">País:</label>
                        <Input id="pais" placeholder="Digite um país" className="flex-1" />
                        <Button className="h-8">Adicionar</Button>
                      </div>

                      {/* Tabela de países */}
                      <Table className="w-full">
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-20 text-left">Código</TableHead>
                            <TableHead className="text-left">Nome do País</TableHead>
                            <TableHead className="w-32 text-left">Código Postal</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>001</TableCell>
                            <TableCell>Brasil</TableCell>
                            <TableCell>BR-100</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>002</TableCell>
                            <TableCell>Estados Unidos</TableCell>
                            <TableCell>US-200</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>003</TableCell>
                            <TableCell>Japão</TableCell>
                            <TableCell>JP-300</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </DialogContent>
                  </Dialog>
                )}
              />


              <FormField
                control={form.control}
                name="date-2"
                render={({ field }) => (
                  <FormItem className="ccol-span-2 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                    <FormLabel className="flex shrink-0">
                      Limite de impressão
                    </FormLabel>

                    <div className="w-full">
                      <FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className="justify-start text-left font-normal w-full h-8"
                              id="date-2"
                              name=""
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              <span className="text-muted-foreground">
                                Pick a date
                              </span>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" initialFocus />
                          </PopoverContent>
                        </Popover>
                      </FormControl>

                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-12 col-span-12 gap-2">
                <FormField
                  control={form.control}
                  name="button-1"
                  render={({ field }) => (
                    <FormItem className="col-span-2 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">Áreas Associadas</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Button
                            key="button-1"
                            id="button-1"
                            name=""
                            className="w-full"
                          >
                            Áreas Associadas
                          </Button>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="button-2"
                  render={({ field }) => (
                    <FormItem className="col-span-2 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">Assuntos Associadas</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Button
                            key="button-2"
                            id="button-2"
                            name=""
                            className="w-full"
                          >
                            Assuntos Associadas
                          </Button>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="button-3"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">Autores Associados</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Button
                            key="button-3"
                            id="button-3"
                            name=""
                            className="w-full"
                          >
                            Autores Associados
                          </Button>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="button-4"
                  render={({ field }) => (
                    <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                      <FormLabel className="hidden shrink-0">Campos Adicionais</FormLabel>

                      <div className="w-full">
                        <FormControl>
                          <Button
                            key="button-4"
                            id="button-4"
                            name=""
                            className="w-full"
                          >
                            Campos Adicionais
                          </Button>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-12 col-span-12 gap-2">

              </div>
            </div>
            </TabsContent>
            <TabsContent value="garantia">Conteúdo da aba Garantia</TabsContent>
            <TabsContent value="faixa">Conteúdo da aba Faixa</TabsContent>
            <TabsContent value="favorecido">Conteúdo da aba Favorecido</TabsContent>
            <TabsContent value="obs_master">Conteúdo da aba Obs / Master</TabsContent>
            <TabsContent value="produto">Conteúdo da aba Produto</TabsContent>
            <TabsContent value="autor">Conteúdo da aba Autor</TabsContent>
            <TabsContent value="historico">Conteúdo da aba Histórico</TabsContent>
            <TabsContent value="contatos">Conteúdo da aba Contatos</TabsContent>
            <div className="gap-2 flex justify-start">
              <FormField
                name="prevButton"
                render={() => (
                  <FormItem>
                    <FormControl>
                      <Button
                        onClick={prevTab}
                        className="px-4 py-2 rounded-md"
                      >
                        Voltar
                      </Button>
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                name="nextButton"
                render={() => (
                  <FormItem>
                    <FormControl>
                      <Button
                        onClick={nextTab}
                        className="px-4 py-2 rounded-md"
                      >
                        Avançar
                      </Button>
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                name="saveModule"
                render={() => (
                  <FormItem >
                    <div >
                      <FormControl>
                        <Button className="px-4 py-2 rounded-md">
                          Salvar Módulo
                        </Button>
                      </FormControl>
                    </div>
                  </FormItem>
                )}
              />
            </div>
          </Tabs>


        </form>
        <div className="flex justify-end items-center">
          <div className="flex gap-2">
            <Button variant="outline">Cancelar</Button>
            <Button>Salvar</Button>
          </div>
        </div>
      </Form>
    </div>
  );
}