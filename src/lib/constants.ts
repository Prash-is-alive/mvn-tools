import type { Scope } from './types';

export const SCOPE_COLORS: Record<Scope, string> = {
  compile: '#2ecc71',
  test: '#e67e22',
  runtime: '#3498db',
  provided: '#9b59b6',
  system: '#e74c3c',
  import: '#1abc9c',
};

export const ALL_SCOPES: Scope[] = [
  'compile',
  'test',
  'runtime',
  'provided',
  'system',
  'import',
];

export const SAMPLE_INPUT = `[INFO] Scanning for projects...
[INFO]
[INFO] ----------------------< com.example:demo-app >----------------------
[INFO] Building demo-application 2.1.0-SNAPSHOT
[INFO] --------------------------------[ jar ]---------------------------------
[INFO]
[INFO] --- maven-dependency-plugin:3.6.1:tree (default-cli) @ demo-app ---
[INFO] com.example:demo-application:jar:2.1.0-SNAPSHOT
[INFO] +- org.springframework.boot:spring-boot-starter-web:jar:3.2.0:compile
[INFO] |  +- org.springframework.boot:spring-boot-starter:jar:3.2.0:compile
[INFO] |  |  +- org.springframework.boot:spring-boot:jar:3.2.0:compile
[INFO] |  |  +- org.springframework.boot:spring-boot-autoconfigure:jar:3.2.0:compile
[INFO] |  |  +- org.springframework.boot:spring-boot-starter-logging:jar:3.2.0:compile
[INFO] |  |  |  +- ch.qos.logback:logback-classic:jar:1.4.11:compile
[INFO] |  |  |  |  +- ch.qos.logback:logback-core:jar:1.4.11:compile
[INFO] |  |  |  |  \\- org.slf4j:slf4j-api:jar:2.0.9:compile
[INFO] |  |  |  +- org.apache.logging.log4j:log4j-to-slf4j:jar:2.21.1:compile
[INFO] |  |  |  |  \\- org.apache.logging.log4j:log4j-api:jar:2.21.1:compile
[INFO] |  |  |  \\- org.slf4j:jul-to-slf4j:jar:2.0.9:compile
[INFO] |  |  +- jakarta.annotation:jakarta.annotation-api:jar:2.1.1:compile
[INFO] |  |  \\- org.yaml:snakeyaml:jar:2.2:compile
[INFO] |  +- org.springframework.boot:spring-boot-starter-json:jar:3.2.0:compile
[INFO] |  |  +- com.fasterxml.jackson.core:jackson-databind:jar:2.15.3:compile
[INFO] |  |  |  +- com.fasterxml.jackson.core:jackson-annotations:jar:2.15.3:compile
[INFO] |  |  |  \\- com.fasterxml.jackson.core:jackson-core:jar:2.15.3:compile
[INFO] |  |  +- com.fasterxml.jackson.datatype:jackson-datatype-jdk8:jar:2.15.3:compile
[INFO] |  |  \\- com.fasterxml.jackson.datatype:jackson-datatype-jsr310:jar:2.15.3:compile
[INFO] |  +- org.springframework:spring-web:jar:6.1.1:compile
[INFO] |  |  +- org.springframework:spring-beans:jar:6.1.1:compile
[INFO] |  |  \\- io.micrometer:micrometer-observation:jar:1.12.0:compile
[INFO] |  |     \\- io.micrometer:micrometer-commons:jar:1.12.0:compile
[INFO] |  +- org.springframework:spring-webmvc:jar:6.1.1:compile
[INFO] |  |  +- org.springframework:spring-aop:jar:6.1.1:compile
[INFO] |  |  +- org.springframework:spring-context:jar:6.1.1:compile
[INFO] |  |  \\- org.springframework:spring-expression:jar:6.1.1:compile
[INFO] |  \\- org.apache.tomcat.embed:tomcat-embed-core:jar:10.1.16:compile
[INFO] +- org.springframework.boot:spring-boot-starter-data-jpa:jar:3.2.0:compile
[INFO] |  +- org.springframework.boot:spring-boot-starter-aop:jar:3.2.0:compile
[INFO] |  |  \\- org.aspectj:aspectjweaver:jar:1.9.21:compile
[INFO] |  +- org.springframework.boot:spring-boot-starter-jdbc:jar:3.2.0:compile
[INFO] |  |  +- com.zaxxer:HikariCP:jar:5.1.0:compile
[INFO] |  |  \\- org.springframework:spring-jdbc:jar:6.1.1:compile
[INFO] |  +- org.hibernate.orm:hibernate-core:jar:6.4.0.Final:compile
[INFO] |  |  +- jakarta.persistence:jakarta.persistence-api:jar:3.1.0:compile
[INFO] |  |  +- jakarta.transaction:jakarta.transaction-api:jar:2.0.1:compile
[INFO] |  |  +- org.jboss.logging:jboss-logging:jar:3.5.3.Final:compile
[INFO] |  |  \\- org.antlr:antlr4-runtime:jar:4.13.0:compile
[INFO] |  \\- org.springframework.data:spring-data-jpa:jar:3.2.0:compile
[INFO] |     \\- org.springframework:spring-orm:jar:6.1.1:compile
[INFO] +- org.postgresql:postgresql:jar:42.7.0:runtime
[INFO] +- org.projectlombok:lombok:jar:1.18.30:provided
[INFO] +- org.springframework.boot:spring-boot-starter-test:jar:3.2.0:test
[INFO] |  +- org.springframework.boot:spring-boot-test:jar:3.2.0:test
[INFO] |  +- org.springframework.boot:spring-boot-test-autoconfigure:jar:3.2.0:test
[INFO] |  +- org.junit.jupiter:junit-jupiter:jar:5.10.1:test
[INFO] |  |  +- org.junit.jupiter:junit-jupiter-api:jar:5.10.1:test
[INFO] |  |  |  \\- org.opentest4j:opentest4j:jar:1.3.0:test
[INFO] |  |  +- org.junit.jupiter:junit-jupiter-params:jar:5.10.1:test
[INFO] |  |  \\- org.junit.jupiter:junit-jupiter-engine:jar:5.10.1:test
[INFO] |  |     \\- org.junit.platform:junit-platform-engine:jar:1.10.1:test
[INFO] |  +- org.mockito:mockito-core:jar:5.7.0:test
[INFO] |  |  +- net.bytebuddy:byte-buddy:jar:1.14.10:test
[INFO] |  |  +- net.bytebuddy:byte-buddy-agent:jar:1.14.10:test
[INFO] |  |  \\- org.objenesis:objenesis:jar:3.3:test
[INFO] |  +- org.mockito:mockito-junit-jupiter:jar:5.7.0:test
[INFO] |  \\- org.assertj:assertj-core:jar:3.24.2:test
[INFO] ------------------------------------------------------------------------
[INFO] BUILD SUCCESS
[INFO] ------------------------------------------------------------------------
[INFO] Total time:  2.345 s
[INFO] Finished at: 2026-04-03T10:30:00Z
[INFO] ------------------------------------------------------------------------`;
