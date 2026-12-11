/**
 * @belentani/mcp-client — TypeScript MCP Client
 * Connects to BELENTANI MCP servers (stdio or SSE transport)
 */

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

export interface MCPClientConfig {
  transport: 'stdio' | 'sse';
  command?: string;
  args?: string[];
  cwd?: string;
  url?: string;
  env?: Record<string, string>;
}

export interface ToolResult {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
}

export class MCPClient {
  private client: Client;
  private transport: StdioClientTransport | SSEClientTransport | null = null;
  private connected = false;

  constructor(private config: MCPClientConfig) {
    this.client = new Client(
      {
        name: 'belentani-mcp-client',
        version: '1.0.0',
      },
      {
        capabilities: {},
      }
    );
  }

  async connect(): Promise<void> {
    if (this.connected) return;

    if (this.config.transport === 'stdio') {
      if (!this.config.command) {
        throw new Error('STDIO transport requires command');
      }
      this.transport = new StdioClientTransport({
        command: this.config.command,
        args: this.config.args || [],
        cwd: this.config.cwd || process.cwd(),
        env: this.config.env || {},
      });
    } else if (this.config.transport === 'sse') {
      if (!this.config.url) {
        throw new Error('SSE transport requires url');
      }
      this.transport = new SSEClientTransport(new URL(this.config.url));
    } else {
      throw new Error(`Unknown transport: ${this.config.transport}`);
    }

    await this.client.connect(this.transport);
    this.connected = true;
  }

  async disconnect(): Promise<void> {
    if (this.transport && this.connected) {
      await this.client.close();
      this.connected = false;
    }
  }

  async listTools(): Promise<Array<{ name: string; description: string; inputSchema: object }>> {
    if (!this.connected) throw new Error('Not connected');
    const result = await this.client.listTools();
    return result.tools.map((tool) => ({
      name: tool.name,
      description: tool.description || '',
      inputSchema: tool.inputSchema,
    }));
  }

  async callTool(name: string, args: Record<string, unknown>): Promise<ToolResult> {
    if (!this.connected) throw new Error('Not connected');
    const result = await this.client.callTool({ name, arguments: args });
    return result as ToolResult;
  }

  // Convenience methods for BELENTANI University MCP Server
  async buscarCurso(slug: string): Promise<string> {
    const result = await this.callTool('buscar_curso', { slug });
    return result.content[0]?.text || 'Sin resultado';
  }

  async buscarModulo(courseSlug: string, moduleSlug: string): Promise<string> {
    const result = await this.callTool('buscar_modulo', { course_slug: courseSlug, module_slug: moduleSlug });
    return result.content[0]?.text || 'Sin resultado';
  }

  async buscarRecurso(termino: string, categoria?: string, limite: number = 5): Promise<string> {
    const result = await this.callTool('buscar_recurso_por_termino', { termino, categoria, limite });
    return result.content[0]?.text || 'Sin resultado';
  }

  async listarCursos(categoria?: string, soloPublicos: boolean = true): Promise<string> {
    const result = await this.callTool('listar_cursos', { categoria, solo_publicos: soloPublicos });
    return result.content[0]?.text || 'Sin resultado';
  }

  async validarEstructuraCurso(courseSlug: string): Promise<string> {
    const result = await this.callTool('validar_estructura_curso', { course_slug: courseSlug });
    return result.content[0]?.text || 'Sin resultado';
  }

  async validarHigieneRepo(rutaRepo: string): Promise<string> {
    const result = await this.callTool('validar_higiene_repo', { ruta_repo: rutaRepo });
    return result.content[0]?.text || 'Sin resultado';
  }

  async obtenerProgresoUsuario(userId: number, courseSlug?: string): Promise<string> {
    const result = await this.callTool('obtener_progreso_usuario', { user_id: userId, course_slug: courseSlug });
    return result.content[0]?.text || 'Sin resultado';
  }

  async emitirCredencial(userId: number, courseSlug: string, credentialType: string = 'certificate'): Promise<string> {
    const result = await this.callTool('emitir_credencial', { user_id: userId, course_slug: courseSlug, credential_type: credentialType });
    return result.content[0]?.text || 'Sin resultado';
  }

  isConnected(): boolean {
    return this.connected;
  }
}

/**
 * Factory function to create client for BELENTANI University MCP Server
 */
export function createUniversityMCPClient(cwd?: string): MCPClient {
  return new MCPClient({
    transport: 'stdio',
    command: 'python',
    args: ['-m', 'app.mcp_server'],
    cwd: cwd || process.cwd(),
  });
}