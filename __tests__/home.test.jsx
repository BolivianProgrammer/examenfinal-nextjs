import { render, screen } from '@testing-library/react';
import DeployInfo from '../components/DeployInfo';
import { getDeployInfo } from '../lib/deployInfo';

// Test automatizado: la página principal muestra la IP pública,
// el ambiente y el resultado del pipeline a partir de las variables de entorno.
test('la página muestra la IP pública y el resultado del despliegue', () => {
  const info = getDeployInfo({
    APP_ENV: 'production',
    PUBLIC_IP: '129.80.10.20',
    TEST_RESULT: 'success',
  });

  render(<DeployInfo info={info} />);

  expect(
    screen.getByRole('heading', { name: /pipeline ci\/cd con github actions/i })
  ).toBeInTheDocument();
  expect(screen.getByTestId('public-ip')).toHaveTextContent('129.80.10.20');
  expect(screen.getByTestId('environment')).toHaveTextContent('production');
  expect(screen.getByTestId('test-result')).toHaveTextContent('Aprobado');
});
