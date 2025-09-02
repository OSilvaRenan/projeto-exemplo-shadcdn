"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function GenericForm() {
  const formSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório"),
    email: z.string().email("E-mail inválido"),
    telefone: z.string(),
    endereco: z.string(),
    cidade: z.string(),
    estado: z.string(),
    cep: z.string(),
    dataNascimento: z.string(),
    cpf: z.string(),
    genero: z.string(),
    profissao: z.string(),
    empresa: z.string(),
    site: z.string().optional(),
    linkedin: z.string().optional(),
    observacoes: z.string().optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      endereco: "",
      cidade: "",
      estado: "",
      cep: "",
      dataNascimento: "",
      cpf: "",
      genero: "",
      profissao: "",
      empresa: "",
      site: "",
      linkedin: "",
      observacoes: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-12 gap-4">
          <FormField control={form.control} name="nome" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Nome</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>E-mail</FormLabel>
              <FormControl><Input {...field} type="email" className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="telefone" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Telefone</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>

        <div className="grid grid-cols-12 gap-4">
          <FormField control={form.control} name="endereco" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Endereço</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="cidade" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Cidade</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="estado" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Estado</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>

        <div className="grid grid-cols-12 gap-4">
          <FormField control={form.control} name="cep" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>CEP</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="dataNascimento" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Data de Nascimento</FormLabel>
              <FormControl><Input {...field} type="date" className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="cpf" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>CPF</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>

        <div className="grid grid-cols-12 gap-4 items-end">
          <FormField control={form.control} name="profissao" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Profissão</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="empresa" render={({ field }) => (
            <FormItem className="col-span-3 flex flex-col gap-2">
              <FormLabel>Empresa</FormLabel>
              <FormControl><Input {...field} className="text-sm p-2" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="col-span-3 flex justify-end">
            <Button type="submit" className="text-sm px-4 py-2">
              Salvar
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}