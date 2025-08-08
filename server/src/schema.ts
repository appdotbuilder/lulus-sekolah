import { z } from 'zod';

// User role enum for multi-user access control
export const userRoleSchema = z.enum(['STAFF', 'STUDENT']);
export type UserRole = z.infer<typeof userRoleSchema>;

// User authentication and management
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  password: z.string(), // Should be hashed in real implementation
  role: userRoleSchema,
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Input schema for user login
export const loginInputSchema = z.object({
  username: z.string(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Input schema for creating users (staff only)
export const createUserInputSchema = z.object({
  username: z.string(),
  password: z.string(),
  role: userRoleSchema
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

// Student graduation status enum
export const graduationStatusSchema = z.enum(['LULUS', 'TIDAK_LULUS', 'BELUM_DINILAI']);
export type GraduationStatus = z.infer<typeof graduationStatusSchema>;

// Student schema with all required fields
export const studentSchema = z.object({
  id: z.number(),
  nama: z.string(),
  nisn: z.string(), // Nomor Induk Siswa Nasional
  nis: z.string(), // Nomor Induk Siswa
  kelas: z.string(),
  tempat_lahir: z.string(),
  tanggal_lahir: z.coerce.date(),
  nilai_agama: z.number(), // Religious studies grade
  nilai_matematika: z.number(), // Mathematics grade
  status_kelulusan: graduationStatusSchema,
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Student = z.infer<typeof studentSchema>;

// Input schema for creating students
export const createStudentInputSchema = z.object({
  nama: z.string().min(1, 'Nama siswa harus diisi'),
  nisn: z.string().min(1, 'NISN harus diisi'),
  nis: z.string().min(1, 'NIS harus diisi'),
  kelas: z.string().min(1, 'Kelas harus diisi'),
  tempat_lahir: z.string().min(1, 'Tempat lahir harus diisi'),
  tanggal_lahir: z.coerce.date(),
  nilai_agama: z.number().min(0).max(100, 'Nilai agama harus antara 0-100'),
  nilai_matematika: z.number().min(0).max(100, 'Nilai matematika harus antara 0-100'),
  status_kelulusan: graduationStatusSchema.default('BELUM_DINILAI')
});

export type CreateStudentInput = z.infer<typeof createStudentInputSchema>;

// Input schema for updating students
export const updateStudentInputSchema = z.object({
  id: z.number(),
  nama: z.string().min(1).optional(),
  nisn: z.string().min(1).optional(),
  nis: z.string().min(1).optional(),
  kelas: z.string().min(1).optional(),
  tempat_lahir: z.string().min(1).optional(),
  tanggal_lahir: z.coerce.date().optional(),
  nilai_agama: z.number().min(0).max(100).optional(),
  nilai_matematika: z.number().min(0).max(100).optional(),
  status_kelulusan: graduationStatusSchema.optional()
});

export type UpdateStudentInput = z.infer<typeof updateStudentInputSchema>;

// Schema for Excel import data
export const excelImportRowSchema = z.object({
  nama: z.string().min(1, 'Nama siswa harus diisi'),
  nisn: z.string().min(1, 'NISN harus diisi'),
  nis: z.string().min(1, 'NIS harus diisi'),
  kelas: z.string().min(1, 'Kelas harus diisi'),
  tempat_lahir: z.string().min(1, 'Tempat lahir harus diisi'),
  tanggal_lahir: z.string().min(1, 'Tanggal lahir harus diisi'), // Will be parsed to date
  nilai_agama: z.number().min(0).max(100, 'Nilai agama harus antara 0-100'),
  nilai_matematika: z.number().min(0).max(100, 'Nilai matematika harus antara 0-100')
});

export type ExcelImportRow = z.infer<typeof excelImportRowSchema>;

// Input schema for bulk student import from Excel
export const bulkImportInputSchema = z.object({
  students: z.array(excelImportRowSchema).min(1, 'Minimal 1 siswa harus diimpor')
});

export type BulkImportInput = z.infer<typeof bulkImportInputSchema>;

// Schema for student search/filter
export const studentFilterSchema = z.object({
  nama: z.string().optional(),
  kelas: z.string().optional(),
  status_kelulusan: graduationStatusSchema.optional(),
  nisn: z.string().optional(),
  nis: z.string().optional()
});

export type StudentFilter = z.infer<typeof studentFilterSchema>;

// Schema for graduation certificate data
export const graduationCertificateSchema = z.object({
  student_id: z.number(),
  nama_siswa: z.string(),
  nisn: z.string(),
  nis: z.string(),
  tempat_lahir: z.string(),
  tanggal_lahir: z.coerce.date(),
  nilai_agama: z.number(),
  nilai_matematika: z.number(),
  status_kelulusan: graduationStatusSchema,
  nama_kepala_sekolah: z.string(),
  tanggal_terbit: z.coerce.date()
});

export type GraduationCertificate = z.infer<typeof graduationCertificateSchema>;

// Input schema for generating graduation certificate
export const generateCertificateInputSchema = z.object({
  student_id: z.number(),
  nama_kepala_sekolah: z.string().min(1, 'Nama kepala sekolah harus diisi')
});

export type GenerateCertificateInput = z.infer<typeof generateCertificateInputSchema>;

// Response schema for student lookup by NISN/NIS (for student portal)
export const studentLookupInputSchema = z.object({
  identifier: z.string().min(1, 'NISN atau NIS harus diisi'), // Can be NISN or NIS
  identifier_type: z.enum(['NISN', 'NIS'])
});

export type StudentLookupInput = z.infer<typeof studentLookupInputSchema>;

// Public student result schema (limited info for student portal)
export const publicStudentResultSchema = z.object({
  nama: z.string(),
  nisn: z.string(),
  nis: z.string(),
  kelas: z.string(),
  status_kelulusan: graduationStatusSchema,
  nilai_agama: z.number(),
  nilai_matematika: z.number()
});

export type PublicStudentResult = z.infer<typeof publicStudentResultSchema>;