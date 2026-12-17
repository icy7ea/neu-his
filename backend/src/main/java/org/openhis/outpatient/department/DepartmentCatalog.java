// Codex 辅助搭建，仅在启用 redis 配置时缓存公开科室目录。
package org.openhis.outpatient.department;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentCatalog {
    private final DepartmentMapper mapper;

    DepartmentCatalog(DepartmentMapper mapper) {
        this.mapper = mapper;
    }

    @Cacheable(cacheNames = "departments", key = "'active'")
    public List<Department> listActive() {
        return mapper.findActive();
    }
}
