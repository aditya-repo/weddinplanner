// PM2 process for main-site. Port 4100 because 4000 is used by another app on the server.
module.exports = {
  apps: [
    {
      name: "weddinplanner-main",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      env: { NODE_ENV: "production", PORT: "4100" },
    },
  ],
};
