'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { Button } from "@/components/ui/button";
import { submitSkuApplication, type FormState } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Briefcase, Loader2, Send } from 'lucide-react';
import Link from 'next/link';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
      Kirim Pengajuan
    </Button>
  );
}

export default function PengajuanSkuPage() {
  const [state, formAction] = useActionState(submitSkuApplication, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Pengajuan Terkirim!",
        description: state.message,
      });
    } else if (state.message && state.errors) {
        toast({
            variant: "destructive",
            title: "Oops! Ada yang salah.",
            description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col items-center">
       <div className="text-center mb-8 max-w-2xl">
            <div className="inline-flex items-center justify-center bg-primary text-primary-foreground p-3 rounded-full mb-4">
                <Briefcase className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Formulir Surat Keterangan Usaha (SKU)
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Lengkapi data di bawah ini untuk mengajukan permohonan Surat Keterangan Usaha (SKU).
            </p>
        </div>
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle>Data Pemohon & Usaha</CardTitle>
          <CardDescription>Pastikan semua data diisi dengan benar sesuai dengan kondisi usaha Anda.</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="namaPemohon">Nama Pemohon</Label>
                    <Input id="namaPemohon" name="namaPemohon" placeholder="Contoh: Siti Aminah" required />
                    {state.errors?.namaPemohon && <p className="text-sm font-medium text-destructive">{state.errors.namaPemohon}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="nikPemohon">NIK Pemohon</Label>
                    <Input id="nikPemohon" name="nikPemohon" placeholder="16 digit NIK" required />
                    {state.errors?.nikPemohon && <p className="text-sm font-medium text-destructive">{state.errors.nikPemohon}</p>}
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="alamatPemohon">Alamat Pemohon (sesuai KTP)</Label>
              <Textarea id="alamatPemohon" name="alamatPemohon" placeholder="Contoh: Jl. Melati No. 5, RT 03/RW 01, Kel. Sukaraya" required />
              {state.errors?.alamatPemohon && <p className="text-sm font-medium text-destructive">{state.errors.alamatPemohon}</p>}
            </div>
             <div className="border-t pt-6 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="namaUsaha">Nama Usaha</Label>
                        <Input id="namaUsaha" name="namaUsaha" placeholder="Contoh: Warung Makan Barokah" required />
                        {state.errors?.namaUsaha && <p className="text-sm font-medium text-destructive">{state.errors.namaUsaha}</p>}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="jenisUsaha">Jenis Usaha</Label>
                        <Input id="jenisUsaha" name="jenisUsaha" placeholder="Contoh: Kuliner, Toko Kelontong" required />
                        {state.errors?.jenisUsaha && <p className="text-sm font-medium text-destructive">{state.errors.jenisUsaha}</p>}
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="alamatUsaha">Alamat Tempat Usaha</Label>
                    <Textarea id="alamatUsaha" name="alamatUsaha" placeholder="Contoh: Jl. Raya Sukaraya No. 20" required />
                    {state.errors?.alamatUsaha && <p className="text-sm font-medium text-destructive">{state.errors.alamatUsaha}</p>}
                </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row-reverse gap-4">
            <SubmitButton />
            <Button variant="outline" asChild className="w-full sm:w-auto">
                <Link href="/#documents">Batal</Link>
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}