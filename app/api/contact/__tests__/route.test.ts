// TDD: RED — tests written before implementation
// Tests for POST /api/contact route handler

interface MockResponse {
  body: unknown;
  status: number;
}

// Mock next/server
const mockJson = jest.fn();
jest.mock('next/server', () => ({
  NextResponse: {
    json: (body: unknown, init?: { status?: number }): MockResponse => {
      mockJson(body, init);
      return { body, status: init?.status ?? 200 };
    },
  },
}));

// Mock resend
const mockSend = jest.fn();
jest.mock('resend', () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: mockSend,
    },
  })),
}));

import { POST } from '../route';

function makeRequest(body: Record<string, unknown>) {
  return {
    json: () => Promise.resolve(body),
  } as unknown as Request;
}

function asResponse(val: unknown): MockResponse {
  return val as unknown as MockResponse;
}

beforeEach(() => {
  jest.clearAllMocks();
  mockSend.mockResolvedValue({ data: { id: 'test-id' }, error: null });
});

describe('POST /api/contact', () => {
  describe('honeypot', () => {
    it('returns 200 silently when website field is truthy', async () => {
      const req = makeRequest({
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Spam',
        message: 'Buy now',
        website: 'http://spam.com',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ ok: true });
      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  describe('validation', () => {
    it('returns 400 when name is missing', async () => {
      const req = makeRequest({
        email: 'user@example.com',
        subject: 'Hello',
        message: 'Test message',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(400);
      expect(res.body as Record<string, unknown>).toHaveProperty('error');
      expect(mockSend).not.toHaveBeenCalled();
    });

    it('returns 400 when email is missing', async () => {
      const req = makeRequest({
        name: 'John',
        subject: 'Hello',
        message: 'Test message',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });

    it('returns 400 when subject is missing', async () => {
      const req = makeRequest({
        name: 'John',
        email: 'user@example.com',
        message: 'Test message',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });

    it('returns 400 when message is missing', async () => {
      const req = makeRequest({
        name: 'John',
        email: 'user@example.com',
        subject: 'Hello',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });

    it('returns 400 when email format is invalid', async () => {
      const req = makeRequest({
        name: 'John',
        email: 'not-an-email',
        subject: 'Hello',
        message: 'Test message',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });

    it('returns 400 when email has no domain', async () => {
      const req = makeRequest({
        name: 'John',
        email: 'user@',
        subject: 'Hello',
        message: 'Test message',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  describe('success', () => {
    it('returns 200 {ok: true} for valid submission', async () => {
      const req = makeRequest({
        name: 'John Smith',
        email: 'john@example.com',
        subject: 'Job opportunity',
        message: 'I would like to discuss...',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ ok: true });
      expect(mockSend).toHaveBeenCalledTimes(1);
    });

    it('calls resend with correct to, replyTo, and subject format', async () => {
      const req = makeRequest({
        name: 'John Smith',
        email: 'john@example.com',
        subject: 'Job opportunity',
        message: 'I would like to discuss...',
      });

      await POST(req);

      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          to: 'mail@m-bastos.com',
          replyTo: 'john@example.com',
          subject: '[Folio] Job opportunity — from John Smith',
        })
      );
    });

    it('does not call send when website honeypot is truthy', async () => {
      const req = makeRequest({
        name: 'John',
        email: 'john@example.com',
        subject: 'Test',
        message: 'Test',
        website: 'filled',
      });

      await POST(req);

      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  describe('send error handling', () => {
    it('returns 500 with generic message when resend returns an error', async () => {
      mockSend.mockResolvedValue({ data: null, error: { message: 'API rate limit' } });

      const req = makeRequest({
        name: 'John',
        email: 'john@example.com',
        subject: 'Hello',
        message: 'Test message',
      });

      const res = asResponse(await POST(req));

      expect(res.status).toBe(500);
      const body = res.body as { error: string };
      expect(body).toHaveProperty('error');
      // Must NOT leak internal error details or recipient address
      expect(body.error).not.toContain('mail@m-bastos.com');
      expect(body.error).not.toContain('API rate limit');
    });
  });
});
