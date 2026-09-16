import Joi, { ObjectSchema } from 'joi';

interface IENV {
  VITE_BASE_URL: string;
}

const envSchema: ObjectSchema = Joi.object({
  VITE_BASE_URL: Joi.string().uri().required(),
}).unknown(true);

const { error, value: envVars } = envSchema.validate(import.meta.env);

if (error) {
  throw new Error(`Validation error: ${error.message}`);
}

export const ENV: IENV = envVars;
