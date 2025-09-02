"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function GeneratedForm() {
  const formSchema = z.object({
    "text-input-0": z.string(),
    "email-input-0": z.string(),
    "select-0": z.string(),
    "button-0": z.string(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      "text-input-0": "",
      "email-input-0": "",
      "select-0": "",
      "button-0": "",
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
            name="text-input-0"
            render={({ field }) => (
              <FormItem className="col-span-6 @5xl:col-span-2 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                <FormLabel className="flex shrink-0">Código</FormLabel>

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
            name="email-input-0"
            render={({ field }) => (
              <FormItem className="col-span-6 @5xl:col-span-3 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                <FormLabel className="flex shrink-0">Nome Editora</FormLabel>

                <div className="w-full">
                  <FormControl>
                    <Input
                      key="email-input-0"
                      placeholder=""
                      type="email"
                      id="email-input-0"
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
            name="select-0"
            render={({ field }) => (
              <FormItem className="col-span-12 @5xl:col-span-5 col-start-auto flex flex-col gap-2 space-y-0 items-start">
                <FormLabel className="flex shrink-0">Grupo Editorial</FormLabel>

                <div className="w-full">
                  <FormControl>
                    <Select
                      key="select-0"
                      {...field}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma editora" className="w-full" />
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
        <div className="grid grid-cols-12 gap-4">
          <FormField
            control={form.control}
            name="button-0"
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
    </Form>
  );
}
