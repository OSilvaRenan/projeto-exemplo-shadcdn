"use client";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

export default function GeneratedForm() {
    const formSchema = z.object({
        Cod: z.string(),
        Nome: z.string().min(1, { message: "This field is required" }),
        Email: z.string(),
        DatNascimento: z.string(),
        CPF: z.string(),
        Telefone: z.string(),
        Estado: z.string(),
        Municipio: z.string(),
        Salvar: z.string(),

    });
    const [tab, setTab] = useState("personal");
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            Cod: "",
            Nome: "",
            CPF: "",
            DatNascimento: "",
            Email: "",
            Telefone: "",
            Estado: "",
            Municipio: "",
            Salvar: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8 @container"
            >
                <div className="grid grid-cols-12 gap-4">
                    <FormField
                        control={form.control}
                        name="Cod"
                        render={({ field }) => (
                            <FormItem className="col-span-3 @5xl:col-span-1 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                <FormLabel className="flex shrink-0">Cod</FormLabel>

                                <div className="w-full">
                                    <FormControl>
                                        <Input
                                            key="text-input-0"
                                            placeholder=""
                                            type="text"
                                            id="text-input-0"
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
                        name="Nome"
                        render={({ field }) => (
                            <FormItem className="col-span-3 @5xl:col-span-2 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                <FormLabel className="flex shrink-0">Nome</FormLabel>

                                <div className="w-full">
                                    <FormControl>
                                        <Input
                                            key="email-input-0"
                                            placeholder=""
                                            type="email"
                                            id="Nome"
                                            className=""
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </div>
                            </FormItem>
                        )}
                    />
                </div>
                <div className="grid grid-cols-12 gap-4">
                    <FormField
                        control={form.control}
                        name="CPF"
                        render={({ field }) => (
                            <FormItem className="col-span-3 @5xl:col-span-1 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                <FormLabel className="flex shrink-0">CPF</FormLabel>

                                <div className="w-full">
                                    <FormControl>
                                        <Input
                                            key="text-input-0"
                                            placeholder=""
                                            type="text"
                                            id="text-input-0"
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
                        name="DatNascimento"
                        render={({ field }) => (
                            <FormItem className="col-span-3 @5xl:col-span-2 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                <FormLabel className="flex shrink-0">Data Nascimento</FormLabel>

                                <div className="w-full">
                                    <FormControl>
                                        <Input
                                            key="email-input-0"
                                            placeholder=""
                                            type="email"
                                            id="Nome"
                                            className=""
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </div>
                            </FormItem>
                        )}
                    />
                </div>
                <Tabs value={tab} onValueChange={setTab} className="w-full">
                    <TabsList className="mb-4">
                        <TabsTrigger value="endereco">Endereço</TabsTrigger>
                        <TabsTrigger value="contato">Contato</TabsTrigger>
                    </TabsList>

                    {/* Aba - Endereço */}
                    <TabsContent value="endereco">
                        <div className="grid grid-cols-12 gap-4">
                            <FormField
                                control={form.control}
                                name="Cod"
                                render={({ field }) => (
                                    <FormItem className="col-span-3 @5xl:col-span-1 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Estado</FormLabel>
                                        <div className="w-full">
                                            <FormControl>
                                                <Input
                                                    key="text-input-0"
                                                    placeholder=""
                                                    type="text"
                                                    id="text-input-0"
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
                                name="Nome"
                                render={({ field }) => (
                                    <FormItem className="col-span-3 @5xl:col-span-2 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Município</FormLabel>
                                        <div className="w-full">
                                            <FormControl>
                                                <Input
                                                    key="email-input-0"
                                                    placeholder=""
                                                    type="email"
                                                    id="Nome"
                                                    className=""
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </div>
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="mt-6 flex justify-between">
                            <Button type="button" onClick={() => setTab("contato")}>Próximo</Button>
                        </div>
                    </TabsContent>

                    {/* Aba - Contato */}
                    <TabsContent value="contato">
                        <div className="grid grid-cols-12 gap-4">
                            <FormField
                                control={form.control}
                                name="Cod"
                                render={({ field }) => (
                                    <FormItem className="col-span-3 @5xl:col-span-1 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Telefone</FormLabel>
                                        <div className="w-full">
                                            <FormControl>
                                                <Input
                                                    key="text-input-0"
                                                    placeholder=""
                                                    type="text"
                                                    id="text-input-0"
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
                                name="Nome"
                                render={({ field }) => (
                                    <FormItem className="col-span-3 @5xl:col-span-2 col-start-auto @5xl:col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Celular</FormLabel>
                                        <div className="w-full">
                                            <FormControl>
                                                <Input
                                                    key="email-input-0"
                                                    placeholder=""
                                                    type="email"
                                                    id="Nome"
                                                    className=""
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </div>
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Botões "Voltar" e "Enviar" alinhados */}
                        <div className="grid grid-cols-12 gap-4 mt-5">
                            <Button type="button" onClick={() => setTab("endereco")}>Voltar</Button>
                        </div>
                    </TabsContent>
                </Tabs>
                <div className="grid grid-cols-12 gap-4">
                    <FormField
                        control={form.control}
                        name="Salvar"
                        render={({ field }) => (
                            <FormItem className="col-span-12 @5xl:col-span-2 col-start-auto @5xl:col-start-4 @5xl:flex flex flex-col gap-2 space-y-0 items-start">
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
        </Form >
    );
}