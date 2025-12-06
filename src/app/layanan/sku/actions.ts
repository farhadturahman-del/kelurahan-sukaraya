'use server';

import { z } from 'zod';

const FormSchema = z.object({
  namaPemohon: z.string().min(2, "Nama pemohon harus diisi."),
  nikPemohon: z.string().length(16, "NIK pemohon harus 16 digit."),
  alamatPemohon: z.string().min(10, "Alamat pemohon harus diisi."),
  namaUsaha: z.string().min(2, "Nama usaha harus diisi."),
  jenisUsaha: z.string().min(3, "Jenis usaha harus diisi."),
  alamatUsaha: z.string().min(10, "Alamat usaha harus diisi."),
});

export type FormState = {
  message: string;
  errors?: {
    namaPemohon?: string[];
    nikPemohon?: string[];
    alamatPemohon?: string[];
    namaUsaha?: string[];
    jenisUsaha?: string[];
    alamatUsaha?: string[];
  };
};

export async function submitSkuApplication(prevState: FormState, formData: FormData): Promise<FormState> {
  
  const validatedFields = FormSchema.safeParse({
    namaPemohon: formData.get('namaPemohon'),
    nikPemohon: formData.get('nikPemohon'),
    alamatPemohon: formData.get('alamatPemohon'),
    namaUsaha: formData.get('namaUsaha'),
    jenisUsaha: formData.get('jenisUsaha'),
    alamatUsaha: formData.get('alamatUsaha'),
  });
  
  if (!validatedFields.success) {
    return {
      message: 'Gagal mengirimkan formulir. Silakan periksa kembali data yang Anda masukkan.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // TODO: Simpan data ke database (misalnya Firestore)
  console.log('Data aplikasi SKU diterima:', validatedFields.data);

  return { message: `Terima kasih, ${validatedFields.data.namaPemohon}. Pengajuan SKU untuk usaha "${validatedFields.data.namaUsaha}" telah berhasil dikirim.` };
}