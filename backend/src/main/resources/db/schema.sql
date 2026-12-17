-- Codex 辅助搭建。科室字典供 H2 与 MySQL 共享，仅在空库执行。
CREATE TABLE department (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dept_code VARCHAR(64) NOT NULL UNIQUE,
    dept_name VARCHAR(64) NOT NULL,
    dept_type VARCHAR(64) NOT NULL,
    delmark TINYINT NOT NULL DEFAULT 1,
    CHECK (delmark IN (0, 1))
);
