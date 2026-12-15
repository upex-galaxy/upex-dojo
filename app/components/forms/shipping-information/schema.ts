import { z } from 'zod';

const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;
const PHONE_ERROR_MESSAGE = 'Phone number must contain at least 10 digits and no letters';

export const shippingPhoneSchema = z
  .string()
  .refine(
    (value) => PHONE_ALLOWED_CHARS_REGEX.test(value) && value.replace(/\D/g, '').length >= 10,
    { message: PHONE_ERROR_MESSAGE },
  );

export const shippingInformationSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  phone: shippingPhoneSchema,
  address: z.string().min(5, { message: 'Address must be at least 5 characters' }),
  city: z.string().min(2, { message: 'City must be at least 2 characters' }),
  state: z.string().min(2, { message: 'Please select a state' }),
  zipCode: z.string().min(5, { message: 'Zip code must be at least 5 characters' }),
  country: z.string().min(2, { message: 'Please select a country' }),
  saveInfo: z.boolean(),
});

export type ShippingInformationFormValues = z.infer<typeof shippingInformationSchema>;
