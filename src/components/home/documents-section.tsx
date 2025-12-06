import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { documents } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Link from "next/link";

export function DocumentsSection() {
  return (
    <section id="documents" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Unduh Dokumen
          </h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Dapatkan formulir dan dokumen penting yang Anda butuhkan di sini.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {documents.map((doc, index) => (
            <Card key={index} className="flex flex-col md:flex-row items-start md:items-center p-4 transition-shadow duration-300 hover:shadow-md">
                <div className="bg-secondary p-3 rounded-md mr-4 mb-3 md:mb-0">
                    <doc.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold font-headline">{doc.title}</h3>
                    <p className="text-sm text-muted-foreground">{doc.description}</p>
                </div>
                {/* 
                  TODO: Untuk mengaktifkan tombol unduh:
                  1. Buat folder `public/documents` di root proyek Anda.
                  2. Tempatkan file-file PDF (misal: 'form-ktp.pdf') di dalam folder `public/documents`.
                  3. Hapus 'disabled' dari komponen Button di bawah dan pastikan 'href' sesuai nama file.
                */}
                <Button asChild variant="ghost" size="icon" className="mt-2 md:mt-0 md:ml-4 text-accent hover:text-accent/90 hover:bg-accent/10" disabled>
                    <Link href={doc.url} target="_blank" download>
                        <Download className="h-5 w-5" />
                        <span className="sr-only">Download {doc.title}</span>
                    </Link>
                </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
