import { expect, test, vi } from 'vitest';
import { TouchvasSmsProvider } from './touchvas.provider';

test(`should handle custom Touchvas JSON structures for sending and dynamic DLR processing`, async () => {
  const provider = new TouchvasSmsProvider({
    apiKey: 'touchvas_secret_api_key_string_hash',
    channelId: 'safari',
    from: 'TOUCHVAS',
    baseUrl: 'https://mock-api.touchvas.dev',
  });

  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
    return {
      ok: true,
      status: 200,
      json: async () => ({
        transaction_id: 550124,
        status: 200,
        message: "queued for sending"
      }),
    } as Response;
  });

  const transmissionResult = await provider.sendMessage({
    to: '+254712345678',
    content: 'Hello Player! Your balance notification is processed.',
  });

  expect(fetchSpy).toHaveBeenCalled();
  expect(transmissionResult.id).toBe('550124');

  const mockDlrIncomingRequest = {
    body: {
      transaction_id: 550124,
      status: 'DELIVERED'
    },
    query: {},
    headers: {},
  };

  const dlrResult = provider.getChannelWebhookStatus(mockDlrIncomingRequest);

  expect(dlrResult.id).toBe('550124');
  expect(dlrResult.status).toBe('delivered'); // 🌟 Asserting directly against the expected string layout
});
