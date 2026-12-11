module.exports = {
  apps: [
    {
      name: "movies-router",
      script: "npm",
      args: "start",
      cwd: "/var/www/movies-router",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
