import { AppController } from './app.controller';

describe('AppController', () => {
  it('reports the service as healthy', () => {
    const controller = new AppController();
    expect(controller.getHealth()).toEqual({ status: 'ok' });
  });
});
