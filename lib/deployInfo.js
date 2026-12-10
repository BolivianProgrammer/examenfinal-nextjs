// Lee la información del despliegue desde variables de entorno.
// El pipeline de GitHub Actions las inyecta en el contenedor vía docker compose.
export function getDeployInfo(env = process.env) {
  return {
    environment: env.APP_ENV || 'local',
    publicIp: env.PUBLIC_IP || 'no definida',
    version: env.APP_VERSION || 'dev-local',
    branch: env.GIT_BRANCH || 'local',
    deployedAt: env.DEPLOYED_AT || 'no desplegado',
    pipelineUrl: env.PIPELINE_URL || '',
    testResult: env.TEST_RESULT || 'sin ejecutar',
  };
}
