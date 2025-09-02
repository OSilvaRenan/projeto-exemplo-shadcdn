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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function GenericForm() {
  const formSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório"),
    email: z.string().email("E-mail inválido"),
    telefone: z.string(),
    endereco: z.string(),
    estado: z.string(),
    cep: z.string(),
    dataNascimento: z.string(),
    cpf: z.string(),
    genero: z.string(),
    profissao: z.string(),
    observacoes: z.string().optional(),
    termosAceitos: z.boolean(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      endereco: "",
      estado: "",
      cep: "",
      dataNascimento: "",
      cpf: "",
      genero: "",
      profissao: "",
      observacoes: "",
      termosAceitos: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField control={form.control} name="nome" render={({ field }) => (
          <FormItem>
            <FormLabel className="">Nome</FormLabel>
            <FormControl><Input {...field} className="p-1 w-32" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="genero" render={({ field }) => (
          <FormItem>
            <FormLabel className="">Gênero</FormLabel>
            <Select onValueChange={field.onChange}>
              <SelectTrigger className=" p-1 w-32"><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Masculino">Masculino</SelectItem>
                <SelectItem value="Feminino">Feminino</SelectItem>
                <SelectItem value="Outro">Outro</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="observacoes" render={({ field }) => (
          <FormItem>
            <FormLabel className="">Observações</FormLabel>
            <FormControl><Textarea {...field} className=" p-1 w-45" placeholder="Digite aqui..." /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="termosAceitos" render={({ field }) => (
          <FormItem className="flex flex-row items-center gap-2">
            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
            <FormLabel className="">Aceito os termos</FormLabel>
          </FormItem>
        )} />

        <Button type="submit" className=" px-2 py-1">Salvar</Button>
      </form>
    </Form>
  );
}