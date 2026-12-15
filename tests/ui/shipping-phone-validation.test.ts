import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'bun:test';
import {
  shippingInformationSchema,
  shippingPhoneSchema,
} from '@/app/components/forms/shipping-information/schema';

const validShippingPayload = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '1234567890',
  address: '123 Main St',
  city: 'New York',
  state: 'ca',
  zipCode: '10001',
  country: 'us',
  saveInfo: false,
};

describe('shippingPhoneSchema (OB-669)', () => {
  it('rejects 10+ letters', () => {
    const result = shippingPhoneSchema.safeParse('abcdefghij');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(
        'Phone number must contain at least 10 digits and no letters',
      );
    }
  });

  it('rejects mixed letters and digits', () => {
    for (const phone of ['12345abcde', '555-123-ABCD', '1234567890a']) {
      const result = shippingInformationSchema.safeParse({
        ...validShippingPayload,
        phone,
      });
      expect(result.success).toBe(false);
    }
  });

  it('rejects 10+ punctuation or separators with fewer than 10 digits', () => {
    for (const phone of ['----------', '() - + () -', '--- 123 ---']) {
      const result = shippingPhoneSchema.safeParse(phone);
      expect(result.success).toBe(false);
    }
  });

  it('rejects fewer than 10 digits', () => {
    for (const phone of ['', '123456789', '(555) 123-456']) {
      const result = shippingPhoneSchema.safeParse(phone);
      expect(result.success).toBe(false);
    }
  });

  it('accepts 10+ pure digits', () => {
    for (const phone of ['1234567890', '5491112345678']) {
      const result = shippingInformationSchema.safeParse({
        ...validShippingPayload,
        phone,
      });
      expect(result.success).toBe(true);
    }
  });

  it('accepts standard formatted phone numbers with at least 10 digits', () => {
    for (const phone of ['(555) 123-4567', '+1 555-123-4567', '+54 (11) 1234-5678']) {
      const result = shippingInformationSchema.safeParse({
        ...validShippingPayload,
        phone,
      });
      expect(result.success).toBe(true);
    }
  });
});

describe('ShippingInformationPage contract', () => {
  it('preserves all existing data-testid attributes', () => {
    const source = readFileSync(
      join(process.cwd(), 'app/components/forms/shipping-information/page.tsx'),
      'utf8',
    );

    const expectedTestIds = [
      'page-title',
      'form-instructions',
      'success-message',
      'reset-form-button',
      'shipping-form',
      'form-row',
      'first-name-input',
      'first-name-error',
      'last-name-input',
      'last-name-error',
      'email-input',
      'email-error',
      'phone-input',
      'phone-error',
      'address-input',
      'address-error',
      'city-input',
      'city-error',
      'state-select',
      'state-option',
      'state-error',
      'zip-code-input',
      'zip-code-error',
      'country-select',
      'country-option',
      'country-error',
      'save-info-checkbox',
      'submit-button',
    ];

    for (const testId of expectedTestIds) {
      expect(source).toContain(`data-testid="${testId}"`);
    }
  });
});
