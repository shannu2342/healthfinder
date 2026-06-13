module.exports = {
  apps: [
    {
      name: "healthfinder-backend",
      script: "server.js",
      cwd: "/var/www/apps/healthfinder/backend",
      exec_mode: "fork",
      instances: 1,
      env: {
        NODE_ENV: "production",
        PORT: "3007"
      },
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      error_file: "/var/www/apps/healthfinder/logs/pm2-error.log",
      out_file: "/var/www/apps/healthfinder/logs/pm2-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      merge_logs: true,
      kill_timeout: 10000,
      listen_timeout: 10000,
      min_uptime: "5s",
      max_restarts: 10
    }
  ]
};
