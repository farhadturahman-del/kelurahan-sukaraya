'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { submitImbApplication, type FormState } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Home, Loader2, Send } from 'lucide-react';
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

export default function PengajuanImbPage() {
  const [state, formAction] = useActionState(submitImbApplication, initialState);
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
                <Home className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Formulir Izin Mendirikan Bangunan (IMB)
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Lengkapi data di bawah ini untuk mengajukan permohonan Izin Mendirikan Bangunan.
            </p>
        </div>
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle>Data Pengajuan IMB</CardTitle>
          <CardDescription>Pastikan semua data diisi dengan benar dan lengkap.</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="namaPemohon">Nama Pemohon</Label>
                <Input id="namaPemohon" name="namaPemohon" placeholder="Contoh: Ahmad Subagja" required />
                {state.errors?.namaPemohon && <p className="text-sm font-medium text-destructive">{state.errors.namaPemohon}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="nikPemohon">NIK Pemohon</Label>
                <Input id="nikPemohon" name="nikPemohon" placeholder="16 digit NIK" required />
                {state.errors?.nikPemohon && <p className="text-sm font-medium text-destructive">{state.errors.nikPemohon}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="alamatBangunan">Alamat Lokasi Bangunan</Label>
              <Textarea id="alamatBangunan" name="alamatBangunan" placeholder="Contoh: Jl. Cendrawasih Blok C2 No. 15, Kel. Sukaraya" required />
              {state.errors?.alamatBangunan && <p className="text-sm font-medium text-destructive">{state.errors.alamatBangunan}</p>}
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="luasTanah">Luas Tanah (m²)</Label>
                    <Input id="luasTanah" name="luasTanah" type="number" placeholder="Contoh: 120" required />
                    {state.errors?.luasTanah && <p className="text-sm font-medium text-destructive">{state.errors.luasTanah}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="luasBangunan">Luas Bangunan (m²)</Label>
                    <Input id="luasBangunan" name="luasBangunan" type="number" placeholder="Contoh: 80" required />
                    {state.errors?.luasBangunan && <p className="text-sm font-medium text-destructive">{state.errors.luasBangunan}</p>}
                </div>
            </div>
            <div className="space-y-2">
              <Label>Jenis Bangunan</Label>
              <RadioGroup name="jenisBangunan" defaultValue="rumah-tinggal" className="flex flex-col sm:flex-row gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="rumah-tinggal" id="r-rumah" />
                  <Label htmlFor="r-rumah">Rumah Tinggal</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="tempat-usaha" id="r-usaha" />
                  <Label htmlFor="r-usaha">Tempat Usaha</Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <RadioGroupItem value="lainnya" id="r-lainnya" />
                  <Label htmlFor="r-lainnya">Lainnya</Label>
                </div>
              </RadioGroup>
              {state.errors?.jenisBangunan && <p className="text-sm font-medium text-destructive">{state.errors.jenisBangunan}</p>}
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