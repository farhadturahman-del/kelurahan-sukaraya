'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { serviceTypes } from "@/lib/data";
import { Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Nama harus diisi, minimal 2 karakter."),
  address: z.string().min(10, "Alamat harus diisi, minimal 10 karakter."),
  serviceType: z.string({ required_error: "Silakan pilih jenis layanan." }),
  description: z.string().min(10, "Deskripsi harus diisi, minimal 10 karakter.").max(500, "Deskripsi maksimal 500 karakter."),
});

export function ServicesSection() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            address: "",
            description: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "Permintaan Terkirim!",
            description: `Terima kasih, ${values.name}. Permintaan Anda untuk ${values.serviceType} telah kami terima.`,
        });
        form.reset();
    }

  return (
    <section id="services" className="py-12 md:py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Layanan Warga
          </h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Ajukan permintaan layanan secara online. Cepat, mudah, dan transparan.
          </p>
        </div>
        <Card className="max-w-2xl mx-auto shadow-lg">
            <CardContent className="p-6 md:p-8">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Nama Lengkap</FormLabel>
                                    <FormControl>
                                        <Input placeholder="John Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Alamat</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Jl. Sukarajaya No. 1" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="serviceType"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Jenis Layanan</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih jenis layanan yang dibutuhkan" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {serviceTypes.map(service => (
                                            <SelectItem key={service.value} value={service.value}>
                                                <div className="flex items-center">
                                                    <service.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                                                    {service.label}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Deskripsi Permintaan</FormLabel>
                                <FormControl>
                                    <Textarea
                                    placeholder="Jelaskan detail permintaan Anda di sini..."
                                    className="resize-none"
                                    {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full md:w-auto" size="lg">
                            <Send className="mr-2 h-4 w-4" />
                            Kirim Permintaan
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
