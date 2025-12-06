'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { submitKkApplication, type FormState } from './actions';
import { useToast } from '@/hooks/use-toast';
import { FileText, Loader2, Send } from 'lucide-react';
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

export default function PengajuanKkPage() {
  const [state, formAction] = useActionState(submitKkApplication, initialState);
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
                <FileText className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Formulir Pengajuan Kartu Keluarga (KK)
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Lengkapi data di bawah ini untuk mengajukan permohonan Kartu Keluarga (KK) baru atau perubahan data.
            </p>
        </div>
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle>Data Pengajuan</CardTitle>
          <CardDescription>Pastikan semua data diisi dengan benar sesuai dengan dokumen yang berlaku.</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-6">
             <div className="space-y-2">
              <Label>Jenis Permohonan</Label>
              <RadioGroup name="jenisPermohonan" defaultValue="baru" className="flex flex-col sm:flex-row gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="baru" id="r-baru" />
                  <Label htmlFor="r-baru">Penerbitan KK Baru</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="perubahan" id="r-perubahan" />
                  <Label htmlFor="r-perubahan">Perubahan Data</Label>
                </div>
              </RadioGroup>
              {state.errors?.jenisPermohonan && <p className="text-sm font-medium text-destructive">{state.errors.jenisPermohonan}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="nomorKkLama">Nomor KK Lama (jika ada)</Label>
              <Input id="nomorKkLama" name="nomorKkLama" placeholder="16 digit nomor KK" />
               {state.errors?.nomorKkLama && <p className="text-sm font-medium text-destructive">{state.errors.nomorKkLama}</p>}
            </div>
             <div className="space-y-2">
              <Label htmlFor="kepalaKeluarga">Nama Kepala Keluarga</Label>
              <Input id="kepalaKeluarga" name="kepalaKeluarga" placeholder="Contoh: Budi Santoso" required />
              {state.errors?.kepalaKeluarga && <p className="text-sm font-medium text-destructive">{state.errors.kepalaKeluarga}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="alamat">Alamat Lengkap</Label>
              <Textarea id="alamat" name="alamat" placeholder="Contoh: Jl. Merdeka No. 10, RT 01/RW 02, Kel. Sukaraya" required />
              {state.errors?.alamat && <p className="text-sm font-medium text-destructive">{state.errors.alamat}</p>}
            </div>
             <div className="space-y-2">
              <Label htmlFor="alasan">Alasan Permohonan</Label>
              <Textarea id="alasan" name="alasan" placeholder="Contoh: Penambahan anggota keluarga baru, pindah alamat, dll." required />
              {state.errors?.alasan && <p className="text-sm font-medium text-destructive">{state.errors.alasan}</p>}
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