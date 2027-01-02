# Unified Reverse Proxy

FROM envoyproxy/envoy:v1.40.2

COPY .envoy/envoy-local.yml /etc/envoy/envoy.yaml

EXPOSE 8090

CMD ["/usr/local/bin/envoy", "-c", "/etc/envoy/envoy.yaml"]
