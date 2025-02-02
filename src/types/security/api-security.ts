interface ApiSecurity {
    authentication: {
        method: 'JWT';
        config: {
            algorithm: 'ES256';
            expiry: '1h';
            refresh: true;
        };
        rateLimit: {
            window: '1m';
            max: 100;
        };
    };
    authorization: {
        roles: ['user', 'premium', 'admin'];
        permissions: {
            read: ['prices', 'news'];
            write: ['preferences'];
            admin: ['all'];
        };
    };
}