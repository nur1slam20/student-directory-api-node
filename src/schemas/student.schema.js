const { z } = require('zod');

const base = {
  name: z.string().min(2).max(255),
  age: z.number().int().min(16).max(100),
  group: z.string().min(1).max(64).transform((s) => s.trim()),
  email: z.string().email(),
  avatar_url: z.string().url().optional().nullable(),
};

const createStudentSchema = z.object(base);

const updateStudentSchema = z.object({
  name: base.name.optional(),
  age: base.age.optional(),
  group: base.group.optional(),
  email: base.email.optional(),
  avatar_url: base.avatar_url,
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided',
});

module.exports = { createStudentSchema, updateStudentSchema };


