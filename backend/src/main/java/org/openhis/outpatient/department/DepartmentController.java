// Codex 辅助搭建，提供前后端联调的只读科室接口。
package org.openhis.outpatient.department;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
class DepartmentController {
    private final DepartmentCatalog catalog;

    DepartmentController(DepartmentCatalog catalog) {
        this.catalog = catalog;
    }

    @GetMapping("/api/v1/departments")
    List<Department> departments() {
        return catalog.listActive();
    }
}
