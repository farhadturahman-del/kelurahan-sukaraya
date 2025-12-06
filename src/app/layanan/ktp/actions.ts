'use server';

import { z } from 'zod';

const FormSchema = z.object({
  namaLengkap: z.string().min(2, "Nama lengkap harus diisi."),
  nomorKK: z.string().min(16, "Nomor KK harus 16 digit.").max(16, "Nomor KK harus 16 digit."),
  nik: z.string().min(16, "NIK harus 16 digit.").max(16, "NIK harus 16 digit."),
  alamat: z.string().min(10, "Alamat harus diisi."),
  jenisPermohonan: z.enum(['baru', 'perpanjangan', 'penggantian']),
});

export type FormState = {
  message: string;
  errors?: {
    namaLengkap?: string[];
    nomorKK?: string[];
    nik?: string[];
    alamat?: string[];
    jenisPermohonan?: string[];
  };
};

export async function submitKtpApplication(prevState: FormState, formData: FormData): Promise<FormState> {
  
  const validatedFields = FormSchema.safeParse({
    namaLengkap: formData.get('namaLengkap'),
    nomorKK: formData.get('nomorKK'),
    nik: formData.get('nik'),
    alamat: formData.get('alamat'),
    jenisPermohonan: formData.get('jenisPermohonan'),
  });
  
  if (!validatedFields.success) {
    return {
      message: 'Gagal mengirimkan formulir. Silakan periksa kembali data yang Anda masukkan.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // TODO: Simpan data ke database (misalnya Firestore)
  console.log('Data aplikasi KTP diterima:', validatedFields.data);


  return { message: `Terima kasih, ${validatedFields.data.namaLengkap}. Pengajuan KTP Anda telah berhasil dikirim.` };
}