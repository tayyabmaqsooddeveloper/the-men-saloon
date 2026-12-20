import { describe, expect, it } from 'vitest';
import { whatsappAppointmentUrl } from '../lib/appointment';
describe('WhatsApp appointment', () => {
  it('uses the salon number and encodes all submitted details', () => {
    const url = whatsappAppointmentUrl({ name: 'Ali & Ahmed', phone: '03001234567', service: 'Premium Haircut', date: '2026-12-25', time: '14:30', message: 'Scissors, please!' });
    expect(url.startsWith('https://wa.me/923333582960?text=')).toBe(true);
    const text = new URL(url).searchParams.get('text');
    for (const value of ['Ali & Ahmed', '03001234567', 'Premium Haircut', '2026-12-25', '14:30', 'Scissors, please!', 'Please confirm my appointment.']) expect(text).toContain(value);
    expect(url).toContain('%26');
  });
  it('marks an optional empty message as None', () => {
    expect(new URL(whatsappAppointmentUrl({ name: 'Ali', phone: '03001234567', service: 'Haircut', date: '2026-12-25', time: '14:30', message: '' })).searchParams.get('text')).toContain('Additional Message: None');
  });
});
