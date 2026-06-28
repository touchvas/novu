module.exports = {
  apps: [
    {
      name: 'novu-api',
      script: 'apps/api/dist/main.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        PORT: '3000',
        API_PORT: '3000'
      }
    },
    {
      name: 'novu-worker',
      script: 'node_modules/pnpm/bin/pnpm.cjs',
      args: 'start:prod --filter=@novu/worker',
      instances: 1,
      exec_mode: 'fork'
    },
    {
      name: 'novu-ws',
      script: 'node_modules/pnpm/bin/pnpm.cjs',
      args: 'start:prod --filter=@novu/ws',
      instances: 1,
      exec_mode: 'fork',
      env: {
        PORT: '3002'
      }
    },
    {
      name: 'novu-webhook',
      script: 'node_modules/pnpm/bin/pnpm.cjs',
      args: 'start:prod --filter=@novu/webhook',
      instances: 1,
      exec_mode: 'fork'
    }
  ]
};