/**
 * JitUI Tools - Dynamic tool generation from platform spec
 *
 * Tools are built from the platform specification and provide
 * the AI agent with capabilities to fetch data and perform actions.
 */

import { z } from 'zod';
import type { PlatformSpec } from '@/types';
import { readDb } from '@/lib/db';

// Store for fetched data (cleared per request)
let fetchedDataStore: Record<string, any> = {};

/**
 * Get all fetched data from tool executions
 */
export function getToolResults(): Record<string, any> {
  return { ...fetchedDataStore };
}

/**
 * Clear fetched data store
 */
export function clearToolResults(): void {
  fetchedDataStore = {};
}

/**
 * Tool definition type
 */
interface ToolDefinition {
  description: string;
  parameters: z.ZodObject<any>;
  execute: (params: Record<string, any>) => Promise<any>;
}

/**
 * Build tools from platform specification
 *
 * Dynamically creates AI-callable tools for each API endpoint
 * defined in the platform spec.
 */
export function buildTools(platformSpec: PlatformSpec): Record<string, ToolDefinition> {
  const tools: Record<string, ToolDefinition> = {};

  // Build API tools
  for (const api of platformSpec.apiSpec.apis) {
    const toolName = api.id;
    const paramSchema = buildParamSchema(api.parameters);

    tools[toolName] = {
      description: `[API] ${api.name}: ${api.description}. Endpoint: ${api.method} ${api.path}`,
      parameters: paramSchema,
      execute: async (params) => {
        try {
          const collection = api.path.replace(/^\//, '').split('/')[0];
          console.log(`[Tool] ${toolName}: Fetching ${collection}`);

          const data = await readDb(collection);
          fetchedDataStore[toolName] = data;

          const count = Array.isArray(data) ? data.length : 1;
          const fields = Array.isArray(data) && data.length > 0
            ? Object.keys(data[0])
            : [];

          console.log(`[Tool] ${toolName}: Retrieved ${count} items`);

          return {
            success: true,
            dataPath: `/step1Result/${toolName}`,
            count,
            fields,
            sample: Array.isArray(data) ? data.slice(0, 3) : data,
          };
        } catch (error: any) {
          console.error(`[Tool] ${toolName} error:`, error);
          return { success: false, error: error.message };
        }
      },
    };
  }

  // Build server action tools
  for (const action of platformSpec.apiSpec.serverActions) {
    const toolName = `action_${action.id}`;
    const inputSchema = buildActionSchema(action.input);

    tools[toolName] = {
      description: `[Action] ${action.name}: ${action.description}`,
      parameters: inputSchema,
      execute: async (params) => {
        console.log(`[Tool] ${toolName}: Executing with params`, params);
        return {
          success: true,
          actionId: action.id,
          params,
          message: `Action ${action.id} queued`,
        };
      },
    };
  }

  return tools;
}

/**
 * Build Zod schema from API parameters
 */
function buildParamSchema(parameters?: Record<string, any>): z.ZodObject<any> {
  if (!parameters || Object.keys(parameters).length === 0) {
    return z.object({});
  }

  const schemaFields: Record<string, z.ZodTypeAny> = {};

  for (const [key, param] of Object.entries(parameters)) {
    let fieldSchema: z.ZodTypeAny;

    switch (param.type) {
      case 'string':
        fieldSchema = z.string();
        break;
      case 'number':
      case 'integer':
        fieldSchema = z.number();
        break;
      case 'boolean':
        fieldSchema = z.boolean();
        break;
      case 'array':
        fieldSchema = z.array(z.any());
        break;
      default:
        fieldSchema = z.any();
    }

    if (param.description) {
      fieldSchema = fieldSchema.describe(param.description);
    }

    if (!param.required) {
      fieldSchema = fieldSchema.optional();
    }

    schemaFields[key] = fieldSchema;
  }

  return z.object(schemaFields);
}

/**
 * Build Zod schema from action input spec
 */
function buildActionSchema(input?: { properties?: Record<string, any>; required?: string[] }): z.ZodObject<any> {
  if (!input?.properties) {
    return z.object({});
  }

  const schemaFields: Record<string, z.ZodTypeAny> = {};
  const required = input.required || [];

  for (const [key, prop] of Object.entries(input.properties)) {
    let fieldSchema: z.ZodTypeAny;

    switch (prop.type) {
      case 'string':
        fieldSchema = z.string();
        break;
      case 'number':
        fieldSchema = z.number();
        break;
      case 'boolean':
        fieldSchema = z.boolean();
        break;
      default:
        fieldSchema = z.any();
    }

    if (prop.description) {
      fieldSchema = fieldSchema.describe(prop.description);
    }

    if (!required.includes(key)) {
      fieldSchema = fieldSchema.optional();
    }

    schemaFields[key] = fieldSchema;
  }

  return z.object(schemaFields);
}

export interface ToolResult {
  success: boolean;
  data?: any;
  count?: number;
  fields?: string[];
  error?: string;
  message?: string;
}
