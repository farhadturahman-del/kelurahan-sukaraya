'use server';

import { z } from 'zod';

const FormSchema = z.object({
  namaPemohon: z.string().min(2, "Nama pemohon harus diisi."),
  nikPemohon: z.string().length(16, "NIK pemohon harus 16 digit."),
  alamatBangunan: z.string().min(10, "Alamat bangunan harus diisi."),
  luasTanah: z.coerce.number().min(1, "Luas tanah harus diisi."),
  luasBangunan: z.coerce.number().min(1, "Luas bangunan harus diisi."),
  jenisBangunan: z.enum(['rumah-tinggal', 'tempat-usaha', 'lainnya']),
});

export type FormState = {
  message: string;
  errors?: {
    namaPemohon?: string[];
    nikPemohon?: string[];
    alamatBangunan?: string[];
    luasTanah?: string[];
    luasBangunan?: string[];
    jenisBangunan?: string[];
  };
};

export async function submitImbApplication(prevState: FormState, formData: FormData): Promise<FormState> {
  
  const validatedFields = FormSchema.safeParse({
    namaPemohon: formData.get('namaPemohon'),
    nikPemohon: formData.get('nikPemohon'),
    alamatBangunan: formData.get('alamatBangunan'),
    luasTanah: formData.get('luasTanah'),
    luasBangunan: formData.get('luasBangunan'),
    jenisBangunan: formData.get('jenisBangunan'),
  });
  
  if (!validatedFields.success) {
    return {
      message: 'Gagal mengirimkan formulir. Silakan periksa kembali data yang Anda masukkan.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // TODO: Simpan data ke database (misalnya Firestore)
  console.log('Data aplikasi IMB diterima:', validatedFields.data);

  return { message: `Terima kasih, ${validatedFields.data.namaPemohon}. Pengajuan IMB Anda telah berhasil dikirim.` };
}