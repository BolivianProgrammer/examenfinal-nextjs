import { getDeployInfo } from '../../../lib/deployInfo';

export const dynamic = 'force-dynamic';

// Endpoint usado por el pipeline para verificar que el despliegue responde
export function GET() {
  return Response.json({ status: 'ok', ...getDeployInfo() });
}
