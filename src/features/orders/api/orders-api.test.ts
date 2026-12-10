import { expect, it, vi } from 'vitest';
import { fetchOrderPdf } from '@/features/orders/api/api';
import { client } from '@/integrations/axios';

it('prints View Orders through the Gambia report template', async () => {
  const pdf = new Blob([], { type: 'application/pdf' });
  const get = vi.spyOn(client, 'get').mockResolvedValueOnce({ data: pdf });

  await expect(fetchOrderPdf('order-id')).resolves.toBe(pdf);
  expect(get).toHaveBeenCalledWith(
    '/reports/templates/common/51df1e63-cc34-4f7f-a58c-d0443c47bda3/pdf',
    { params: { order: 'order-id' }, responseType: 'blob' },
  );
});
