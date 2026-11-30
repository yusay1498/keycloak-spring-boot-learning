package com.yusay.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.security")
public class SecurityProperties {
    // TODO: フロント追加時にCORS設定を追加する
}
