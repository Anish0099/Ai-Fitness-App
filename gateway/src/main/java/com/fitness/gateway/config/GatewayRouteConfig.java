package com.fitness.gateway.config;

import org.springframework.cloud.gateway.route.RouteDefinitionLocator;
import org.springframework.cloud.gateway.route.RouteDefinition;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.boot.context.properties.bind.Binder;
import org.springframework.core.env.Environment;
import reactor.core.publisher.Flux;

import java.util.List;

@Configuration
public class GatewayRouteConfig {

    @Bean
    public RouteDefinitionLocator customRouteLocator(Environment environment) {
        return () -> {
            Binder binder = Binder.get(environment);
            List<RouteDefinition> routes = binder
                    .bind("spring.cloud.gateway.routes",
                            org.springframework.boot.context.properties.bind.Bindable.listOf(RouteDefinition.class))
                    .orElse(List.of());

            return Flux.fromIterable(routes);
        };
    }
}