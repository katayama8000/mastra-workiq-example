import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'

const server = new McpServer({ name: 'workiq-mock', version: '1.0.0' })
server.registerTool('ping', { description: 'Return a local test message' }, async () => ({
  content: [{ type: 'text', text: 'pong' }],
}))
await server.connect(new StdioServerTransport())
