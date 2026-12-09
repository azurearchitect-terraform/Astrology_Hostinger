'use client';

import { useEffect } from 'react';

type AskQuestionInput = {
  name: string;
  email: string;
  phone: string;
  question: string;
  section?: string;
};

type ModelContext = {
  registerTool: (
    tool: Record<string, unknown>,
    options?: { signal?: AbortSignal }
  ) => void | Promise<void>;
};

type WebMCPTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: AskQuestionInput) => Promise<unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    idempotentHint?: boolean;
  };
};

declare global {
  interface Document {
    modelContext?: ModelContext;
  }

  interface Navigator {
    modelContext?: ModelContext;
  }
}

const VALID_SECTIONS = [
  'astrology',
  'tarot',
  'vastu',
  'tantra',
  'hoodoo',
  'demonology',
  'general',
] as const;

function validateInput(input: AskQuestionInput) {
  const name = input.name?.trim();
  const email = input.email?.trim();
  const phone = input.phone?.trim();
  const question = input.question?.trim();
  const section = input.section?.trim().toLowerCase() || 'general';

  if (!name) {
    throw new Error('Please provide the seeker’s name.');
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please provide a valid email address.');
  }

  if (!phone) {
    throw new Error('Please provide a mobile number.');
  }

  if (!question || question.length < 10) {
    throw new Error('Please provide a question containing at least 10 characters.');
  }

  if (!VALID_SECTIONS.includes(section as (typeof VALID_SECTIONS)[number])) {
    throw new Error(
      `Section must be one of: ${VALID_SECTIONS.join(', ')}.`
    );
  }

  return {
    name,
    email,
    phone,
    question,
    section,
  };
}

export function WebMCPProvider() {
  useEffect(() => {
    /*
     * document.modelContext is the current WebMCP API.
     * navigator.modelContext is retained temporarily because some scanners
     * and early implementations still expose the older location.
     */
    const modelContext =
      document.modelContext ?? navigator.modelContext;

    if (!modelContext?.registerTool) {
      return;
    }

    const controller = new AbortController();

    const tool: WebMCPTool = {
      name: 'submit-spiritual-guidance-question',
      description:
        'Submits a question to Tattva Sangam when a visitor wants personal guidance about astrology, tarot, Vastu, Tantra, Hoodoo, Demonology or a general spiritual matter.',
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          name: {
            type: 'string',
            minLength: 1,
            description: 'The name of the person requesting guidance.',
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'The email address where Tattva Sangam can reply.',
          },
          phone: {
            type: 'string',
            minLength: 6,
            description: 'The visitor’s mobile or telephone number.',
          },
          question: {
            type: 'string',
            minLength: 10,
            maxLength: 3000,
            description: 'The question or situation for which guidance is requested.',
          },
          section: {
            type: 'string',
            enum: [...VALID_SECTIONS],
            default: 'general',
            description: 'The guidance category most relevant to the question.',
          },
        },
        required: ['name', 'email', 'phone', 'question'],
      },

      async execute(rawInput: AskQuestionInput) {
        const input = validateInput(rawInput);

        const response = await fetch('/api/leads', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: input.name,
            email: input.email,
            phone: input.phone,
            problem: input.question,
            section: input.section,
          }),
        });

        const result = await response.json().catch(() => null);

        if (!response.ok) {
          const message =
            result &&
            typeof result === 'object' &&
            'error' in result &&
            typeof result.error === 'string'
              ? result.error
              : `The enquiry could not be submitted. Server returned ${response.status}.`;

          throw new Error(message);
        }

        /*
         * Make completion visible in the human-facing page.
         * Do not return private lead data to the agent.
         */
        window.dispatchEvent(
          new CustomEvent('tattva:webmcp-question-submitted', {
            detail: {
              section: input.section,
            },
          })
        );

        return {
          success: true,
          message:
            'The question was submitted to Tattva Sangam. The visitor should check their email or phone for a response.',
          reference:
            result &&
            typeof result === 'object' &&
            'id' in result
              ? String(result.id)
              : undefined,
        };
      },

      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
      },
    };

    try {
      const registration = modelContext.registerTool(tool, {
        signal: controller.signal,
      });

      if (
        registration &&
        typeof (registration as Promise<void>).catch === 'function'
      ) {
        void (registration as Promise<void>).catch((error) => {
          console.error('[WebMCP] Tool registration failed:', error);
        });
      }
    } catch (error) {
      console.error('[WebMCP] Tool registration failed:', error);
    }

    return () => {
      controller.abort();
    };
  }, []);

  return null;
}