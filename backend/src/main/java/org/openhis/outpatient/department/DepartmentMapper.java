// Codex 辅助搭建，按示例表的生效标记过滤已停用科室。
package org.openhis.outpatient.department;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
interface DepartmentMapper {
    @Select("SELECT id, dept_name AS name FROM department WHERE delmark = 1 ORDER BY id")
    List<Department> findActive();
}
