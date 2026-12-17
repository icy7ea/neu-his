// Codex 辅助搭建，使用显式 JSON 类型和短时缓存，避免缓存任何就诊数据。
package org.openhis.outpatient.department;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.cache.RedisCacheManager;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.serializer.Jackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializationContext.SerializationPair;

import java.time.Duration;
import java.util.List;

@Configuration(proxyBeanMethods = false)
@Profile("redis")
@EnableCaching
class DepartmentCache {
    @Bean
    RedisCacheManager departmentCacheManager(RedisConnectionFactory redis, ObjectMapper json) {
        var type = json.getTypeFactory().constructCollectionType(List.class, Department.class);
        var serializer = new Jackson2JsonRedisSerializer<List<Department>>(json, type);
        var config = RedisCacheConfiguration.defaultCacheConfig()
                .prefixCacheNameWith("his:")
                .entryTtl(Duration.ofMinutes(5))
                .serializeValuesWith(SerializationPair.fromSerializer(serializer));
        return RedisCacheManager.builder(redis)
                .withCacheConfiguration("departments", config)
                .disableCreateOnMissingCache()
                .build();
    }
}
