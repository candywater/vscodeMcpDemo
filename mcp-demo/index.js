import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'candynewsbrief-mcp-demo',
  version: '1.0.0'
});

server.tool(
  'hello',
  'Return a friendly greeting.',
  {
    name: z.string().min(1).describe('Your name')
  },
  async ({ name }) => ({
    content: [{ type: 'text', text: `Hello, ${name}! from CandyNewsBrief MCP demo.` }]
  })
);

server.tool(
  'today_date',
  'Return current UTC date in YYYY-MM-DD format.',
  {},
  async () => {
    const date = new Date().toISOString().slice(0, 10);
    return {
      content: [{ type: 'text', text: date }]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
