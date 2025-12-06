'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { submitKtpApplication, type FormState } from './actions';
import { useToast } from '@/hooks/use-toast';
import { FilePenLine, Loader2, Send } from 'lucide-react';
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

export default function PengajuanKtpPage() {
  const [state, formAction] = useActionState(submitKtpApplication, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Pengajuan Terkirim!",
        description: state.message,
      });
      // Consider resetting the form or redirecting the user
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
                <FilePenLine className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Formulir Pengajuan KTP
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Lengkapi data di bawah ini untuk mengajukan permohonan Kartu Tanda Penduduk (KTP) secara online.
            </p>
        </div>
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle>Data Pemohon</CardTitle>
          <CardDescription>Pastikan semua data diisi dengan benar sesuai dengan dokumen yang berlaku.</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="namaLengkap">Nama Lengkap (sesuai KK)</Label>
              <Input id="namaLengkap" name="namaLengkap" placeholder="Contoh: Budi Santoso" required />
              {state.errors?.namaLengkap && <p className="text-sm font-medium text-destructive">{state.errors.namaLengkap}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="nomorKK">Nomor Kartu Keluarga (KK)</Label>
                    <Input id="nomorKK" name="nomorKK" placeholder="16 digit nomor KK" required />
                    {state.errors?.nomorKK && <p className="text-sm font-medium text-destructive">{state.errors.nomorKK}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="nik">Nomor Induk Kependudukan (NIK)</Label>
                    <Input id="nik" name="nik" placeholder="16 digit NIK" required />
                    {state.errors?.nik && <p className="text-sm font-medium text-destructive">{state.errors.nik}</p>}
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="alamat">Alamat Lengkap (sesuai KK)</Label>
              <Textarea id="alamat" name="alamat" placeholder="Contoh: Jl. Merdeka No. 10, RT 01/RW 02, Kel. Sukaraya" required />
              {state.errors?.alamat && <p className="text-sm font-medium text-destructive">{state.errors.alamat}</p>}
            </div>
            <div className="space-y-2">
              <Label>Jenis Permohonan</Label>
              <RadioGroup name="jenisPermohonan" defaultValue="baru" className="flex flex-col sm:flex-row gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="baru" id="r-baru" />
                  <Label htmlFor="r-baru">Pengajuan Baru</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="perpanjangan" id="r-perpanjangan" />
                  <Label htmlFor="r-perpanjangan">Perpanjangan</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="penggantian" id="r-penggantian" />
                  <Label htmlFor="r-penggantian">Penggantian (Rusak/Hilang)</Label>
                </div>
              </RadioGroup>
              {state.errors?.jenisPermohonan && <p className="text-sm font-medium text-destructive">{state.errors.jenisPermohonan}</p>}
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
