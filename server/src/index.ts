import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  loginInputSchema, 
  createUserInputSchema,
  createStudentInputSchema,
  updateStudentInputSchema,
  studentFilterSchema,
  bulkImportInputSchema,
  studentLookupInputSchema,
  generateCertificateInputSchema,
  graduationStatusSchema
} from './schema';

// Import handlers
import { loginUser, createUser, getAllUsers } from './handlers/auth';
import { 
  createStudent, 
  updateStudent, 
  deleteStudent, 
  getStudent, 
  getAllStudents,
  bulkImportStudents,
  getStudentsByClass,
  updateGraduationStatus
} from './handlers/students';
import { 
  lookupStudentResult,
  getStudentResultByNISN,
  getStudentResultByNIS
} from './handlers/student_portal';
import {
  generateGraduationCertificate,
  getCertificateData,
  validateCertificateEligibility
} from './handlers/certificates';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check endpoint
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Authentication endpoints
  auth: router({
    login: publicProcedure
      .input(loginInputSchema)
      .mutation(({ input }) => loginUser(input)),
    
    createUser: publicProcedure
      .input(createUserInputSchema)
      .mutation(({ input }) => createUser(input)),
    
    getAllUsers: publicProcedure
      .query(() => getAllUsers()),
  }),

  // Student management endpoints (staff access)
  students: router({
    create: publicProcedure
      .input(createStudentInputSchema)
      .mutation(({ input }) => createStudent(input)),
    
    update: publicProcedure
      .input(updateStudentInputSchema)
      .mutation(({ input }) => updateStudent(input)),
    
    delete: publicProcedure
      .input(z.object({ studentId: z.number() }))
      .mutation(({ input }) => deleteStudent(input.studentId)),
    
    getById: publicProcedure
      .input(z.object({ studentId: z.number() }))
      .query(({ input }) => getStudent(input.studentId)),
    
    getAll: publicProcedure
      .input(studentFilterSchema.optional())
      .query(({ input }) => getAllStudents(input)),
    
    getByClass: publicProcedure
      .input(z.object({ kelas: z.string() }))
      .query(({ input }) => getStudentsByClass(input.kelas)),
    
    bulkImport: publicProcedure
      .input(bulkImportInputSchema)
      .mutation(({ input }) => bulkImportStudents(input)),
    
    updateGraduationStatus: publicProcedure
      .input(z.object({
        studentId: z.number(),
        status: graduationStatusSchema
      }))
      .mutation(({ input }) => updateGraduationStatus(input.studentId, input.status)),
  }),

  // Student portal endpoints (public access)
  portal: router({
    lookupResult: publicProcedure
      .input(studentLookupInputSchema)
      .query(({ input }) => lookupStudentResult(input)),
    
    getResultByNISN: publicProcedure
      .input(z.object({ nisn: z.string() }))
      .query(({ input }) => getStudentResultByNISN(input.nisn)),
    
    getResultByNIS: publicProcedure
      .input(z.object({ nis: z.string() }))
      .query(({ input }) => getStudentResultByNIS(input.nis)),
  }),

  // Certificate generation endpoints
  certificates: router({
    generate: publicProcedure
      .input(generateCertificateInputSchema)
      .mutation(({ input }) => generateGraduationCertificate(input)),
    
    getCertificateData: publicProcedure
      .input(z.object({
        studentId: z.number(),
        principalName: z.string()
      }))
      .query(({ input }) => getCertificateData(input.studentId, input.principalName)),
    
    validateEligibility: publicProcedure
      .input(z.object({ studentId: z.number() }))
      .query(({ input }) => validateCertificateEligibility(input.studentId)),
  }),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`🎓 School Graduation System TRPC Server listening at port: ${port}`);
  console.log(`📚 Features available:`);
  console.log(`  - Student Management (Create, Update, Delete)`);
  console.log(`  - Excel Import for Student Data`);
  console.log(`  - Graduation Status Management`);
  console.log(`  - Student Portal for Result Checking`);
  console.log(`  - PDF Certificate Generation`);
  console.log(`  - Multi-user Authentication (Staff/Student)`);
}

start();