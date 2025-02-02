interface TransportSecurity {
    websocket: {
        protocol: 'wss';
        minVersion: 'TLS 1.3';
        cipherSuites: [
            'TLS_AES_256_GCM_SHA384',
            'TLS_CHACHA20_POLY1305_SHA256'
        ];
        certificateValidation: {
            verify: true;
            allowSelfSigned: false;
        };
    };
    http: {
        enforceHttps: true;
        hsts: {
            enabled: true;
            maxAge: 31536000;
        };
    };
}