import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { documents } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";
import Link from "next/link";

export function DocumentsSection() {
  return (
    <section id="documents" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Layanan Dokumen
          </h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Ajukan permohonan atau unduh formulir dan dokumen penting yang Anda butuhkan.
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
                
                <Button asChild variant="ghost" size="icon" className="mt-2 md:mt-0 md:ml-4 text-accent hover:text-accent/90 hover:bg-accent/10">
                    <Link href={doc.url}>
                        {doc.url.startsWith('/') ? <ArrowRight className="h-5 w-5" /> : <Download className="h-5 w-5" />}
                        <span className="sr-only">{doc.url.startsWith('/') ? `Ajukan ${doc.title}` : `Download ${doc.title}`}</span>
                    </Link>
                </Button>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Untuk formulir yang diunduh, silakan buat folder `public/documents` dan letakkan file PDF Anda di sana.</p>
        </div>
      </div>
    </section>
  );
}