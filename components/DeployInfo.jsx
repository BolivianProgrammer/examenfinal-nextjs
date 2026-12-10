export default function DeployInfo({ info }) {
  const passed = info.testResult === 'success';

  return (
    <main className="container">
      <header>
        <p className="tag">Proyecto de Sistemas 3 · Examen Final</p>
        <h1>Pipeline CI/CD con GitHub Actions</h1>
        <p className="subtitle">
          Next.js → Test (Jest) → Docker Hub → Oracle Cloud (OCI)
        </p>
      </header>

      <section className="ip-card">
        <span>IP pública del servidor OCI</span>
        <strong data-testid="public-ip">{info.publicIp}</strong>
      </section>

      <section className="grid">
        <div className="item">
          <span>Ambiente</span>
          <strong data-testid="environment">{info.environment}</strong>
        </div>
        <div className="item">
          <span>Rama</span>
          <strong>{info.branch}</strong>
        </div>
        <div className="item">
          <span>Versión (commit)</span>
          <strong>{info.version}</strong>
        </div>
        <div className="item">
          <span>Desplegado</span>
          <strong>{info.deployedAt}</strong>
        </div>
        <div className="item">
          <span>Test automatizado</span>
          <strong data-testid="test-result" className={passed ? 'ok' : 'warn'}>
            {passed ? '✔ Aprobado' : info.testResult}
          </strong>
        </div>
        <div className="item">
          <span>Ejecución del pipeline</span>
          {info.pipelineUrl ? (
            <a href={info.pipelineUrl} target="_blank" rel="noreferrer">
              Ver en GitHub Actions
            </a>
          ) : (
            <strong>—</strong>
          )}
        </div>
      </section>
    </main>
  );
}
