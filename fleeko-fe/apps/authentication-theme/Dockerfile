FROM quay.io/keycloak/keycloak:latest AS builder

# Enable health and metrics support
ENV KC_HEALTH_ENABLED=true
ENV KC_METRICS_ENABLED=true

# Build keycloak
RUN /opt/keycloak/bin/kc.sh build

# Copy custom themes
COPY  dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar /opt/keycloak/providers

FROM quay.io/keycloak/keycloak:latest
COPY --from=builder /opt/keycloak/ /opt/keycloak/

ENTRYPOINT ["/opt/keycloak/bin/kc.sh"]


