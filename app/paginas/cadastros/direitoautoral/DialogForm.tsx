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
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function DialogForm() {
    const formSchema = z.object({
        "select-1": z.string(),
        "select-0": z.string(),
        "select-2": z.string(),
        "select-3": z.string(),
        "select-4": z.string(),
        "date-0": z.string(),
        "date-1": z.string(),
        "select-5": z.string(),
        "number-input-0": z.coerce.number(),
        "date-2": z.string(),
        "btnSalvar": z.string(),
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            "select-1": "",
            "select-0": "",
            "select-2": "",
            "select-3": "",
            "select-4": "",
            "date-0": "",
            "date-1": "",
            "select-5": "",
            "number-input-0": 0,
            "date-2": "",
            "btnSalvar": ""
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button key="button-0" id="btnSalvar1" className="w-full">
                    Áreas Associadas
                </Button>
            </DialogTrigger>
            <DialogContent className="w-[90vw] max-w-none p-6">
                <DialogHeader>
                    <DialogTitle>Áreas Associadas</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-8 @container"
                    >
                        <div className="grid grid-cols-12 gap-4">
                            <FormField
                                control={form.control}
                                name="select-1"
                                render={({ field }) => (
                                    <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Editora</FormLabel>

                                        <div className="w-full">
                                            <FormControl>
                                                <Select
                                                    {...field}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="" />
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
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="" />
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
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="" />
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
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="" />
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
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="" />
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
                                                            className="justify-start text-left font-normal w-full"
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
                                                            className="justify-start text-left font-normal w-full"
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
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="" />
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
                                    <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Number</FormLabel>

                                        <div className="w-full">
                                            <FormControl>
                                                <Input
                                                    key="number-input-0"
                                                    placeholder=""
                                                    type="number"
                                                    id="number-input-0"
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
                                name="date-2"
                                render={({ field }) => (
                                    <FormItem className="col-span-12 @5xl:col-span-4 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="flex shrink-0">Date Picker</FormLabel>

                                        <div className="w-full">
                                            <FormControl>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <Button
                                                            variant={"outline"}
                                                            className="justify-start text-left font-normal w-full"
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
                            <FormField
                                control={form.control}
                                name="btnSalvar"
                                render={({ field }) => (
                                    <FormItem className="col-span-12 @5xl:col-span-12 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                                        <FormLabel className="hidden shrink-0">Submit</FormLabel>

                                        <div className="w-full">
                                            <FormControl>
                                                <Button
                                                    key="btnSalvar"
                                                    id="btnSalvar"
                                                    name=""
                                                    className="w-full"
                                                >
                                                    Submit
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

    );
}
