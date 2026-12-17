// AI 辅助（Codex）根据实训清单整理岗位、编号和简短说明。只展示功能范围，不授予业务权限。
export interface Feature {
  id: string
  title: string
  summary: string
  primary?: boolean
}

export interface Workspace {
  key: string
  title: string
  description: string
  features: Feature[]
}

export const workspaces: Workspace[] = [
  {
    key: 'registration',
    title: '挂号收费员',
    description: '办理挂号、收费与退费，核对就诊费用。',
    features: [
      { id: '01', title: '窗口挂号', summary: '按科室和出诊时段筛选医生，核对号费后登记就诊。', primary: true },
      { id: '02', title: '窗口退号', summary: '查找尚未接诊的挂号，确认退号并更新候诊队列。' },
      { id: '03', title: '收费结算', summary: '勾选本次待缴项目，核对合计金额并结算。', primary: true },
      { id: '04', title: '窗口退费', summary: '核对可退项目和退药记录，办理退款并更新状态。' },
      { id: '05', title: '费用记录查询', summary: '按就诊记录查看收费和退款明细。' },
    ],
  },
  {
    key: 'physician',
    title: '门诊医生',
    description: '接诊候诊患者，记录病历、申请检查及开立处方。',
    features: [
      { id: '06', title: '患者查看', summary: '查看本人候诊队列及接诊情况，选定患者后创建病历。', primary: true },
      { id: '07', title: '病历首页', summary: '记录主诉、病史、体检、初诊和医技建议。', primary: true },
      { id: '08', title: '检查申请', summary: '选择检查项目，填写目的和部位，提交至收费窗口。', primary: true },
      { id: '09', title: '检验申请', summary: '选择检验项目并登记要求，结算后进入检验队列。' },
      { id: '10', title: '看诊记录', summary: '从本人已诊患者中选择一次就诊，继续处理原病历。', primary: true },
      { id: '11', title: '检查结果查看', summary: '查看检查科回传的项目与结果。', primary: true },
      { id: '12', title: '检验结果查看', summary: '按本次就诊查询检验项目和科室报告。' },
      { id: '13', title: '门诊确诊', summary: '由医生确认诊断及后续处理意见。', primary: true },
      { id: '14', title: '开立处方', summary: '核对药品、医嘱、数量及总价，由医生确认开立。', primary: true },
      { id: '15', title: '处置申请', summary: '提交处置项目及执行要求，跟踪缴费状态。' },
      { id: '16', title: '费用查询', summary: '核对本次就诊的项目、金额与结算状态。' },
    ],
  },
  {
    key: 'check',
    title: '检查医生',
    description: '管理检查队列，登记执行信息并回传报告。',
    features: [
      { id: '17', title: '检查申请与叫号', summary: '按候检队列叫号，核对项目与缴费情况。', primary: true },
      { id: '18', title: '患者录入与检查', summary: '登记检查项目、科室与执行人员，记录执行进度。', primary: true },
      { id: '19', title: '检查结果录入', summary: '为已执行项目录入结果并回传门诊。', primary: true },
      { id: '20', title: '检查管理', summary: '查阅历史检查项目、时间与执行状态。' },
    ],
  },
  {
    key: 'inspection',
    title: '检验医生',
    description: '核对检验申请，管理检验执行与结果。',
    features: [
      { id: '21', title: '检验申请与叫号', summary: '查看已缴费检验申请并选择患者叫号。' },
      { id: '22', title: '患者录入与检验', summary: '确认检验项目、科室与执行人员，记录完成情况。' },
      { id: '23', title: '检验结果录入', summary: '为已完成项目填写检验结果并回传门诊。' },
      { id: '24', title: '检验管理', summary: '按项目查看历史检验申请、结果及状态。' },
    ],
  },
  {
    key: 'drugstore',
    title: '药房管理员',
    description: '处理发药与退药，维护药库和交易记录。',
    features: [
      { id: '25', title: '药房发药', summary: '核对已缴费的处方及数量，发药后更新状态。', primary: true },
      { id: '26', title: '药房退药', summary: '根据发药记录办理退药回库，供收费窗口核对。' },
      { id: '27', title: '药品与药库管理', summary: '维护药品基础信息、价格和入库记录。' },
      { id: '28', title: '交易记录', summary: '核对发药及退药明细与数量。' },
    ],
  },
  {
    key: 'disposal',
    title: '处置医生',
    description: '管理处置申请，跟踪执行进度和结果。',
    features: [
      { id: '29', title: '处置申请与叫号', summary: '确认已缴费的处置项目，按队列叫号。' },
      { id: '30', title: '患者录入与处置', summary: '登记执行科室与人员，跟踪处置进度。' },
      { id: '31', title: '处置结果录入', summary: '为本次就诊的处置项目提交执行结果。' },
      { id: '32', title: '处置管理', summary: '查阅历史处置项目、状态及结果。' },
    ],
  },
]
