import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { handleChatRequest } from './server/chatHandler.ts';
import dotenv from 'dotenv';

dotenv.config();

function apiServerPlugin(): Plugin {
  return {
    name: 'campusconnect-api-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Handle CORS preflight
        if (req.method === 'OPTIONS') {
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
          res.statusCode = 204;
          res.end();
          return;
        }

        // Endpoint: /api/status
        if (req.url === '/api/status' && req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          const hasEnv = !!(process.env.LOVABLE_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);
          const activeProvider = process.env.LOVABLE_API_KEY
            ? 'Lovable AI Cloud'
            : process.env.OPENAI_API_KEY
            ? 'OpenAI'
            : process.env.GEMINI_API_KEY
            ? 'Google Gemini'
            : 'Lovable AI Engine (JECRC University Knowledge Base)';

          res.end(JSON.stringify({
            status: 'online',
            assistant: 'CampusConnect AI',
            institution: 'JECRC University, Jaipur',
            hasEnvKey: hasEnv,
            activeProvider: activeProvider
          }));
          return;
        }

        // Endpoint: /api/chat
        if (req.url === '/api/chat' && req.method === 'POST') {
          let bodyStr = '';
          req.on('data', chunk => {
            bodyStr += chunk;
          });

          req.on('end', async () => {
            try {
              const body = JSON.parse(bodyStr || '{}');
              if (!body.messages || !Array.isArray(body.messages)) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid messages array provided' }));
                return;
              }

              const result = await handleChatRequest(body);
              res.setHeader('Content-Type', 'application/json');
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.end(JSON.stringify(result));
            } catch (err: any) {
              console.error('Error handling /api/chat:', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                error: 'An error occurred while generating the AI response. Please try again or contact admissions@jecrcu.edu.in or call 1800-120-5616.',
                details: err.message
              }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiServerPlugin()],
  server: {
    port: 5173,
    host: true
  }
});
