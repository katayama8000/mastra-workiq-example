import { fileURLToPath } from 'node:url'
import { MCPClient } from '@mastra/mcp'

const mock = process.argv.includes('--mock')
const workiq = fileURLToPath(
  new URL('../node_modules/.bin/workiq', import.meta.url),
)
const mockServer = fileURLToPath(new URL('../test/mock-server.mjs', import.meta.url))

// Both configurations use the same Mastra client and stdio transport.
const mcp = new MCPClient({
  servers: {
    workiq: mock
      ? { command: process.execPath, args: [mockServer] }
      : { command: workiq, args: ['mcp'] },
  },
  timeout: 20_000,
})

const deadline = setTimeout(() => {
  console.error('MCP check timed out. See README for Work IQ setup.')
  process.exit(1)
}, 25_000)

try {
  const tools = await mcp.listTools()
  const names = Object.keys(tools).sort()
  if (names.length === 0) throw new Error('No MCP tools returned')
  for (const name of names) console.log(name)

  if (mock) {
    const ping = tools.workiq_ping
    if (!ping?.execute) throw new Error('Mock ping tool not found')
    const result = await ping.execute({})
    if (!JSON.stringify(result)?.includes('"pong"')) throw new Error('Mock ping failed')
    console.log('mock tool round trip: pong')
  }
} catch (error) {
  console.error('MCP check failed:', error)
  process.exitCode = 1
} finally {
  try {
    await mcp.disconnect()
  } finally {
    clearTimeout(deadline)
  }
}
