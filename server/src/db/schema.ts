import { serial, text, pgTable, timestamp, integer, pgEnum, varchar } from 'drizzle-orm/pg-core';

// Enum definitions for PostgreSQL
export const userRoleEnum = pgEnum('user_role', ['STAFF', 'STUDENT']);
export const graduationStatusEnum = pgEnum('graduation_status', ['LULUS', 'TIDAK_LULUS', 'BELUM_DINILAI']);

// Users table for authentication and role management
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  password: text('password').notNull(), // Should store hashed passwords
  role: userRoleEnum('role').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Students table with all required fields for graduation management
export const studentsTable = pgTable('students', {
  id: serial('id').primaryKey(),
  nama: varchar('nama', { length: 100 }).notNull(),
  nisn: varchar('nisn', { length: 20 }).notNull().unique(), // Nomor Induk Siswa Nasional
  nis: varchar('nis', { length: 20 }).notNull().unique(), // Nomor Induk Siswa
  kelas: varchar('kelas', { length: 20 }).notNull(),
  tempat_lahir: varchar('tempat_lahir', { length: 50 }).notNull(),
  tanggal_lahir: timestamp('tanggal_lahir').notNull(),
  nilai_agama: integer('nilai_agama').notNull(), // Religious studies grade (0-100)
  nilai_matematika: integer('nilai_matematika').notNull(), // Mathematics grade (0-100)
  status_kelulusan: graduationStatusEnum('status_kelulusan').notNull().default('BELUM_DINILAI'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// TypeScript types for the table schemas
export type User = typeof usersTable.$inferSelect; // For SELECT operations
export type NewUser = typeof usersTable.$inferInsert; // For INSERT operations

export type Student = typeof studentsTable.$inferSelect; // For SELECT operations
export type NewStudent = typeof studentsTable.$inferInsert; // For INSERT operations

// Export all tables and relations for proper query building
export const tables = { 
  users: usersTable, 
  students: studentsTable 
};