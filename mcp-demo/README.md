# MCP Demo Server

A minimal Model Context Protocol (MCP) server for VS Code Chat.

## 1) Install dependencies

```bash
npm install
```

## 2) Run locally

```bash
npm start
```

## 3) Add to VS Code MCP config

Add this block to `.vscode/mcp.json`:

```json
{
  "servers": {
    "candynewsbrief-demo": {
      "type": "stdio",
      "command": "node",
      "cwd": "${workspaceFolder}/tools/mcp-demo",
      "args": ["index.js"]
    }
  }
}
```

Then open VS Code Chat MCP servers and enable `candynewsbrief-demo`.
