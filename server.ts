import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface InquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  destination?: string;
  type?: string;
  details?: Record<string, unknown>;
}

const recentInquiries: Array<InquiryPayload & { referenceId: string; submittedAt: string }> = [];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'asap-holidays' });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = (req.body || {}) as InquiryPayload;
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const email = String(body.email || '').trim();

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      res.status(400).json({ error: 'Please enter a valid contact phone or WhatsApp number.' });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const referenceId = `ASAP-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      referenceId,
      submittedAt: new Date().toISOString(),
      name,
      phone,
      email,
      destination: body.destination || 'Custom Holiday',
      type: body.type || 'holiday',
      details: body.details || {},
    };

    recentInquiries.unshift(record);
    if (recentInquiries.length > 50) {
      recentInquiries.pop();
    }

    res.status(201).json({
      ok: true,
      referenceId,
      message: 'Your travel request has been assigned to a senior ASAP Holidays specialist.',
      submittedAt: record.submittedAt,
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');

    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );

    // SPA fallback for direct URL access and browser refresh on all non-API routes
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (fs.existsSync(indexPath)) {
        res.status(200).sendFile(indexPath);
      } else {
        res.status(500).send('Production build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ASAP Holidays server listening on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
