import { describe, expect, it } from 'vitest';
import { enquirySchema, filterResidences } from './harborlux';
describe('Residence browsing', () => {
  it('filters by location', () => { const results = filterResidences('Victoria Harbour', 'All residences', 'featured'); expect(results.map(r => r.id)).toEqual(['summit', 'pearl']); });
  it('filters by property type', () => { expect(filterResidences('All locations', 'Villa', 'featured').map(r => r.id)).toEqual(['azure']); });
  it('sorts prices ascending and descending', () => { expect(filterResidences('All locations', 'All residences', 'low').map(r => r.price)).toEqual([4900000, 6400000, 9600000, 12800000]); expect(filterResidences('All locations', 'All residences', 'high').map(r => r.price)).toEqual([12800000, 9600000, 6400000, 4900000]); });
});
const valid = { name: 'Alex Smith', email: 'alex@example.com', phone: '', interest: 'General enquiry', message: 'I am interested in a harbour penthouse.', consent: true };
describe('Demo enquiry validation', () => {
  it('accepts an optional empty phone', () => { expect(enquirySchema.safeParse(valid).success).toBe(true); });
  it('requires consent', () => { expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false); });
  it('rejects an invalid email', () => { expect(enquirySchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false); });
  it('requires name and message', () => { expect(enquirySchema.safeParse({ ...valid, name: '', message: '' }).success).toBe(false); });
  it('rejects an unknown property interest', () => { expect(enquirySchema.safeParse({ ...valid, interest: 'Unknown property' }).success).toBe(false); });
});