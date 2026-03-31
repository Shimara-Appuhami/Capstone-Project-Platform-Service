module.exports = {
  apps: [
    {
      name: "config-server",
      cwd: "./config-server",
      script: "java",
      args: "-jar target/app.jar",
      autorestart: true,
      max_restarts: 10,
      out_file: "./logs/config-server-out.log",
      error_file: "./logs/config-server-error.log",
      env: {
        SERVER_PORT: 8888
      }
    },
    {
      name: "service-registry",
      cwd: "./service-registry",
      script: "java",
      args: "-jar target/app.jar",
      autorestart: true,
      max_restarts: 10,
      out_file: "./logs/service-registry-out.log",
      error_file: "./logs/service-registry-error.log",
      env: {
        SERVER_PORT: 8761
      }
    },
    {
      name: "api-gateway",
      cwd: "./api-gateway",
      script: "java",
      args: "-jar target/app.jar",
      autorestart: true,
      max_restarts: 10,
      out_file: "./logs/api-gateway-out.log",
      error_file: "./logs/api-gateway-error.log",
      env: {
        SERVER_PORT: 8080,
        CONFIG_SERVER_URL: "http://127.0.0.1:8888",
        EUREKA_SERVER_URL: "http://127.0.0.1:8761/eureka"
      }
    }
  ]
};
