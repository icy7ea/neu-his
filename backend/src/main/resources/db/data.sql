-- Codex 生成的模拟科室。第四项用于验证查询不会返回失效科室。
INSERT INTO department (id, dept_code, dept_name, dept_type, delmark) VALUES
    (1, 'DEMO-MED', '内科', '门诊', 1),
    (2, 'DEMO-SUR', '外科', '门诊', 1),
    (3, 'DEMO-LAB', '检验科', '医技', 1),
    (4, 'DEMO-OFF', '停用科室', '门诊', 0);
