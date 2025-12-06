'use server';

import { z } from 'zod';

const FormSchema = z.object({
  jenisPermohonan: z.enum(['baru', 'perubahan']),
  nomorKkLama: z.string().optional(),
  kepalaKeluarga: z.string().min(2, "Nama kepala keluarga harus diisi."),
  alamat: z.string().min(10, "Alamat harus diisi."),
  alasan: z.string().min(10, "Alasan permohonan harus diisi."),
});

export type FormState = {
  message: string;
  errors?: {
    jenisPermohonan?: string[];
    nomorKkLama?: string[];
    kepalaKeluarga?: string[];
    alamat?: string[];
    alasan?: string[];
  };
};

export async function submitKkApplication(prevState: FormState, formData: FormData): Promise<FormState> {
  
  const validatedFields = FormSchema.safeParse({
    jenisPermohonan: formData.get('jenisPermohonan'),
    nomorKkLama: formData.get('nomorKkLama'),
    kepalaKeluarga: formData.get('kepalaKeluarga'),
    alamat: formData.get('alamat'),
    alasan: formData.get('alasan'),
  });
  
  if (!validatedFields.success) {
    return {
      message: 'Gagal mengirimkan formulir. Silakan periksa kembali data yang Anda masukkan.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // TODO: Simpan data ke database (misalnya Firestore)
  console.log('Data aplikasi KK diterima:', validatedFields.data);

  return { message: `Terima kasih, pengajuan Kartu Keluarga untuk ${validatedFields.data.kepalaKeluarga} telah berhasil dikirim.` };
}