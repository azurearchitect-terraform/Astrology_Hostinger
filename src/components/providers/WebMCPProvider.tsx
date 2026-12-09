'use client';

import { useEffect } from 'react';

declare global {
  interface Navigator {
    modelContext?: {
      registerTool?: (tool: {
        name: string;
        description: string;
        inputSchema: object;
        execute: (args: any) => Promise<any> | any;
      }) => void;
    };
  }
}

export function WebMCPProvider() {
  useEffect(() => {
    if (typeof window !== 'undefined' && navigator.modelContext?.registerTool) {
      try {
        // Register agent tool for asking free spiritual guidance questions
        navigator.modelContext.registerTool({
          name: 'askQuestion',
          description: 'Submit a spiritual guidance question to Tattva Sangam',
          inputSchema: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'Seeker name' },
              email: { type: 'string', description: 'Seeker email address' },
              phone: { type: 'string', description: 'Seeker mobile number' },
              question: { type: 'string', description: 'The spiritual question or inquiry' },
              section: { type: 'string', description: 'Category of inquiry (astrology, tarot, vastu, tantra, hoodoo, demonology)' }
            },
            required: ['name', 'email', 'question', 'section']
          },
          execute: async (args) => {
            // Map tool args to API expected fields
            const apiArgs = {
              name: args.name,
              phone: args.phone || '',
              email: args.email,
              problem: args.question,
              section: args.section
            };
            const res = await fetch('/api/leads', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(apiArgs)
            });
            return await res.json();
          }
        });

        // Register agent tool for checking product catalog / sacred objects
        navigator.modelContext.registerTool({
          name: 'searchSacredObjects',
          description: 'Browse sacred objects including yantras, gemstones, and malas available at Tattva Sangam',
          inputSchema: {
            type: 'object',
            properties: {
              category: { type: 'string', description: 'Optional category filter (Yantra, Gemstone, Rudraksha, Oil)' }
            }
          },
          execute: async (args) => {
            const url = new URL('/api/products', window.location.origin);
            if (args.category) {
              url.searchParams.set('category', args.category);
            }
            const res = await fetch(url);
            return await res.json();
          }
        });
      } catch (err) {
        console.error('WebMCP tool registration error:', err);
      }
    }
  }, []);

  return null;
}
