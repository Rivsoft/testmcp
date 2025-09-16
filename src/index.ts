import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Example tool: echo
const server = new McpServer({
  name: "testmcp",
  version: "0.1.0",
  capabilities: {
    tools: {
      echo: {
        name: "echo",
        description: "Echoes the input text.",
        inputSchema: z.object({ text: z.string() }),
        execute: async ({ text }) => ({ result: text })
      }
    }
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("testmcp MCP Server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error in main():", err);
  process.exit(1);
});
