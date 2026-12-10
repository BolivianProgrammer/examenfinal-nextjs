import DeployInfo from '../components/DeployInfo';
import { getDeployInfo } from '../lib/deployInfo';

// Renderizado en cada petición para leer las variables de entorno del contenedor
export const dynamic = 'force-dynamic';

export default function Home() {
  return <DeployInfo info={getDeployInfo()} />;
}
