module.exports = {
  apps: [
    {
      name: "config-server",
      script: "java",
      args: "-jar ./config-server/target/config-server-0.0.1-SNAPSHOT.jar"
    },
    {
      name: "api-gateway",
      script: "java",
      args: "-jar ./api-gateway/target/api-gateway-0.0.1-SNAPSHOT.jar"
    },
    {
      name: "eureka-server",
      script: "java",
      args: "-jar ./eureka-server/target/eureka-server-0.0.1-SNAPSHOT.jar"
    }
  ]
}