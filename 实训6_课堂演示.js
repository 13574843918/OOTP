 
// ============================================================
//  幻灯片数据
// ============================================================
//  幻灯片数据（基于实训手册 2026版 重新整理）
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🧪 实训6：异常处理',
    subtitle: '银行账户异常处理实践',
    meta: '⏱ 180分钟 | 🎓 Java面向对象编程实训',
    tagline: '"⚠️ 代码健壮性 —— 让每一行代码经得起考验"',
    badge: '📦 实训项目6',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 理解异常分类——受检异常(Checked) vs 运行时异常(Unchecked)',
      '✅ 自定义业务异常类，携带业务上下文信息',
      '✅ 掌握 throws 声明 + throw 抛出的语法区别',
      '✅ 使用 try-catch 处理异常，保证数据一致性',
      '✅ 集成 SLF4J + Log4j 2 日志框架，记录业务轨迹',
      '✅ 使用 JUnit 5 编写单元测试验证正确性'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    text: '🏭 2026年3月，长沙某金融科技公司「智付通」的核心支付系统在生产环境发生了一起严重事故。一笔金额为 12,800 元的转账请求因网络抖动触发了重试机制，而账务模块的 withdraw() 方法既未校验幂等性，也未对重复扣款做任何防护——最终同一笔交易被执行了 3 次，导致用户账户余额被重复扣除，合计多扣 38,400 元。',
    text2: '📊 事故影响范围：① 约 300 个用户账户被多扣金额（单用户最大损失 5,200 元），直接经济损失 50 余万元；② 涉及 4 个内部账务子系统，数据一致性遭到破坏；③ 客服部门收到 1,200+ 投诉工单，严重影响了平台信誉。经监管部门介入，公司不仅要退赔用户损失，还被处以 30 万元罚款。',
    text3: '🔍 事后技术复盘发现了一系列严重问题：（1）BankAccount 核心类没有一行 try-catch 代码，异常完全未被处理；（2）非法参数（如负金额、null 账户）没有任何校验，直接进入业务逻辑；（3）受检异常在 Controller 层被"吞掉"（catch(Exception e){}），业务错误静默消失；（4）缺乏结构化日志记录，出问题后无法追溯操作轨迹；（5）重试机制未做幂等性判断——同一笔请求可以被无限次执行扣款。',
    text4: '💥 痛定思痛，智付通技术部将"代码健壮性"列为年度首要攻坚目标，并制定了 4 项整改措施：① 所有核心业务方法必须做参数合法性校验——非法输入立即抛异常阻断；② 设计合理的异常类型——受检异常处理业务可恢复的场景，运行时异常处理编程错误；③ 每笔业务操作必须有结构化日志记录——INFO/WARN/ERROR 分级输出，支持事后审计回溯；④ 引入 JUnit 5 单元测试，覆盖正常流程和异常流程，保证重构不破坏现有功能。',
    text5: '🎯 你作为初级 Java 开发工程师，被分配到账务模块。你的任务是在 180 分钟内，以 BankAccount 类为核心，完成异常处理编码和日志集成：补充参数校验（IllegalArgumentException）、实现自定义业务异常（InsufficientBalanceException 受检 + InvalidAccountException 运行时）、集成 SLF4J+Log4j2 框架并编写 log4j2.xml 配置文件、最后用 JUnit 5 编写单元测试验证所有方法——包括正常路径和异常路径，确保全部测试绿色通过。',
    highlight: '🌟 核心产出物：自定义异常体系 + 日志集成 + 全部测试绿色通过！'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['Java 异常体系', '异常分类', '受检(InsufficientBalance) vs 运行时(IllegalArgument/Invalid)'],
        ['自定义异常类', '业务异常', '继承Exception(受检) / 继承RuntimeException(运行时)'],
        ['throws / throw', '异常声明与抛出', 'throws 声明方法签名 / throw 抛出异常实例'],
        ['try-catch-finally', '异常处理', '捕获受检异常，保证余额数据一致性'],
        ['SLF4J + Log4j 2', '日志框架', 'LoggerFactory + log.info/warn/error + log4j2.xml'],
        ['JUnit 5', '单元测试', '@Test + assertEquals/assertThrows + @BeforeEach']
      ]
    },
    warn: '⚠️ 核心考点：受检异常必须处理！每笔业务操作必须有日志记录'
  },
  // ====== 第5页：知识点① 异常分类 ======
  {
    title: '📖 知识点①：异常分类——Checked vs Unchecked',
    h3: 'Java 异常两大阵营：编译时"必须处理" vs 运行时"可选处理"',
    text: '受检异常(Checked)：继承 Exception(不含 RuntimeException)，方法签名必须 throws 声明，编译器强制处理\n运行时异常(Unchecked)：继承 RuntimeException，调用方可选处理，编译不检查\n\n选择原则：外部因素、业务可恢复→受检；编程错误、不可恢复→运行时',
    code: '// 受检异常——调用方必须处理(throws 或 try-catch)\npublic void withdraw(double amount) throws InsufficientBalanceException {\n    if (amount > balance) {\n        throw new InsufficientBalanceException(accountId, balance, amount);\n    }\n    this.balance -= amount;\n}\n\n// 运行时异常——编译不检查，可自由选择是否捕获\npublic void deposit(double amount) {\n    if (amount <= 0) {\n        throw new IllegalArgumentException("存款金额必须为正数");\n    }\n    this.balance += amount;\n}',
    warn: '⚠️ 易错：把该受检的做成 RuntimeException → 调用方不知要处理；忘加 throws → 编译报错'
  },
  // ====== 第6页：知识点② 自定义异常类 ======
  {
    title: '📖 知识点②：自定义异常类',
    h3: '继承 Exception 或 RuntimeException，按业务需求添加构造和额外字段',
    text: '继承选择：业务可恢复→Exception(受检)；编程错误→RuntimeException\n额外字段：携带上下文数据（如 accountId、currentBalance）\n错误信息：用 String.format() 格式化为人类可读描述',
    code: '// 受检异常——余额不足，携带3个业务字段\npublic class InsufficientBalanceException extends Exception {\n    private String accountId;\n    private double currentBalance;\n    private double attemptedAmount;\n\n    public InsufficientBalanceException(String accountId,\n            double currentBalance, double attemptedAmount) {\n        super(String.format("账户 %s 余额不足：当前 %.2f，尝试取款 %.2f",\n              accountId, currentBalance, attemptedAmount));\n        this.accountId = accountId;\n        this.currentBalance = currentBalance;\n        this.attemptedAmount = attemptedAmount;\n    }\n    public String getAccountId() { return accountId; }\n    public double getCurrentBalance() { return currentBalance; }\n}\n\n// 运行时异常——无效账户，轻量双构造器\npublic class InvalidAccountException extends RuntimeException {\n    public InvalidAccountException(String message) { super(message); }\n    public InvalidAccountException(String message, Throwable cause) { super(message, cause); }\n}',
    warn: '⚠️ 易错：异常信息硬编码（所有实例消息一样）；在异常类中加入业务逻辑（违反单一职责）'
  },
  // ====== 第7页：知识点③ throws 与 throw ======
  {
    title: '📖 知识点③：throws 与 throw 关键字',
    h3: 'throws = 声明可能抛出的异常类型；throw = 实际抛出异常实例',
    text: 'throws 放在方法名之后，逗号分隔声明多个异常类型（只声明受检异常）\nthrow 后面跟异常实例 new XxxException(...)，放在方法体内\n\n记忆口诀：throw = 动作(动词)；throws = 声明(名词)',
    code: '// throws 在方法签名处声明受检异常\npublic void withdraw(double amount) throws InsufficientBalanceException {\n    if (amount <= 0) {\n        // 运行时异常——无需 throws 声明\n        throw new IllegalArgumentException("取款金额必须为正数");\n    }\n    if (amount > balance) {\n        // 受检异常——必须 throws 声明\n        throw new InsufficientBalanceException(accountId, balance, amount);\n    }\n    this.balance -= amount;\n}\n\n// transfer 方法同时抛出受检异常\npublic void transfer(BankAccount target, double amount)\n        throws InsufficientBalanceException {\n    if (target == null) {\n        throw new InvalidAccountException("目标账户不能为空");\n    }\n    this.withdraw(amount);  // 传播受检异常\n    target.deposit(amount);\n}',
    warn: '⚠️ 易错：throw 和 throws 混用（一个动词一个名词）；throws 多余的运行时异常（只有受检才需 throws）'
  },
  // ====== 第8页：知识点④ 日志框架（SLF4J + Log4j 2） ======
  {
    title: '📖 知识点④：日志框架——SLF4J 声明与 log4j2.xml',
    h3: 'SLF4J 门面接口 + Log4j 2 实现，参数化 {} 替代字符串拼接',
    text: 'Logger 声明：private static final Logger log = LoggerFactory.getLogger(Xxx.class);\n\n日志级别：trace < debug < info < warn < error\n本实训使用：INFO(正常业务) / WARN(非法操作) / ERROR(业务异常)\n\nlog4j2.xml 放在 src/main/resources，配置 Console + File 两个 Appender',
    code: '// === SLF4J 声明与使用 ===\npublic class BankAccount {\n    private static final Logger log = LoggerFactory.getLogger(BankAccount.class);\n\n    public void deposit(double amount) {\n        if (amount <= 0) {\n            log.warn("存款金额无效: {}", amount);  // WARN级别\n            throw new IllegalArgumentException("存款金额必须为正数");\n        }\n        this.balance += amount;\n        log.info("存款: {} | {} -> 余额 {}", accountId, amount, balance);  // INFO级别\n    }\n\n    public void withdraw(double amount) throws InsufficientBalanceException {\n        if (amount > balance) {\n            log.error("余额不足: {} | 当前 {} | 尝试取款 {}",\n                      accountId, balance, amount);  // ERROR级别\n            throw new InsufficientBalanceException(accountId, balance, amount);\n        }\n    }\n}',
    code2: '<!-- === log4j2.xml 配置 === -->\n<?xml version="1.0" encoding="UTF-8"?>\n<Configuration status="WARN">\n    <Appenders>\n        <Console name="Console" target="SYSTEM_OUT">\n            <PatternLayout pattern="%d{HH:mm:ss.SSS} [%-5level] %logger{36} - %msg%n"/>\n        </Console>\n        <File name="File" fileName="logs/bank.log" append="true">\n            <PatternLayout pattern="%d{yyyy-MM-dd HH:mm:ss} [%-5level] %logger{36} - %msg%n"/>\n        </File>\n    </Appenders>\n    <Loggers>\n        <Root level="info">\n            <AppenderRef ref="Console"/>\n            <AppenderRef ref="File"/>\n        </Root>\n    </Loggers>\n</Configuration>',
    warn: '⚠️ 易错1：日志用字符串拼接而非{}参数化 → 不输出也拼接；易错2：log4j2.xml 必须放 resources 根目录'
  },
  // ====== 第9页：系统功能结构 ======
  {
    title: '📋 系统功能结构',
    text: '整个系统围绕 3 大模块展开：',
    diagram: 'tree',
    treeData: {
      name: '🧪 异常处理与银行账户系统',
      children: [
        {
          name: '🏦 银行账户系统',
          desc: '核心业务',
          children: [
            { name: 'F01 创建账户', desc: '构造：校验+初始化' },
            { name: 'F02 查询余额', desc: 'getBalance()' },
            { name: 'F03 存款操作', desc: 'deposit(sum)' },
            { name: 'F04 取款操作', desc: 'withdraw(sum)' }
          ]
        },
        {
          name: '⚠️ 异常处理机制',
          desc: '异常体系',
          children: [
            { name: 'F21 自定义异常类', desc: 'InsufficientBalance/InvalidAccount' },
            { name: 'F22 参数合法性校验', desc: '运行时异常拦截' },
            { name: 'F23 异常信息标准化', desc: 'String.format()' }
          ]
        },
        {
          name: '📋 日志系统',
          desc: '日志框架',
          children: [
            { name: 'F31 日志配置', desc: 'log4j2.xml' },
            { name: 'F32 业务日志记录', desc: 'info/warn/error' }
          ]
        }
      ]
    },
    features: [
      { name: 'F01 🏦 创建账户', desc: '构造方法：校验 accountId 非空 + initialBalance ≥ 0 → 抛 IllegalArgumentException', priority: 'high', module: '银行账户系统' },
      { name: 'F02 💰 查询余额', desc: 'getBalance() 返回当前余额（只读）', priority: 'mid', module: '银行账户系统' },
      { name: 'F03 📥 存款', desc: '参数校验(amount≤0→IllegalArgumentException) + 余额增加 + INFO日志', priority: 'high', module: '银行账户系统' },
      { name: 'F04 📤 取款', desc: '参数校验 + 余额不足→InsufficientBalanceException(受检) + WARN/ERROR日志', priority: 'high', module: '银行账户系统' },
      { name: 'F05 🔄 转账', desc: 'target=null→InvalidAccountException + withdraw + deposit + 日志记录', priority: 'high', module: '银行账户系统' },
      { name: 'F06 📋 交易日志', desc: 'Logger 集成：每笔业务操作 info/warn/error 级别日志', priority: 'mid', module: '日志系统' }
    ],
    highlight: '💡 本实训侧重异常处理≠构建系统——重点在异常类型设计和日志集成'
  },
  // ====== 第10页：UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'BankAccount', type: 'business',
          fields: [
            { sig: '-String accountId', note: '账户编号' },
            { sig: '-String ownerName', note: '账户持有人' },
            { sig: '-double balance', note: '当前余额' },
            { sig: '-Logger log', note: '日志记录器' }
          ],
          methods: [
            { sig: '+BankAccount(String accountId, String ownerName, double initialBalance)', note: '构造：参数校验+日志' },
            { sig: '+getBalance() double', note: '获取当前余额' },
            { sig: '+getAccountId() String', note: '获取账户编号' },
            { sig: '+getOwnerName() String', note: '获取持有人' },
            { sig: '+deposit(double amount) void', note: '存款+校验+日志' },
            { sig: '+withdraw(double amount) void', note: '取款+校验+受检异常+日志' },
            { sig: '+transfer(BankAccount target, double amount) void', note: '转账+校验+异常传播' },
            { sig: '+toString() String', note: '格式化输出账户信息' }
          ]
        },
        { name: 'InsufficientBalanceException', type: 'exception',
          fields: [
            { sig: '-String accountId', note: '账户ID' },
            { sig: '-double currentBalance', note: '当前余额' },
            { sig: '-double attemptedAmount', note: '尝试金额' }
          ],
          methods: [
            { sig: '+InsufficientBalanceException(String accountId, double currentBalance, double attemptedAmount)', note: '构造+格式化信息' },
            { sig: '+getAccountId() String', note: '获取账户ID' },
            { sig: '+getCurrentBalance() double', note: '获取当前余额' },
            { sig: '+getAttemptedAmount() double', note: '获取尝试金额' }
          ]
        },
        { name: 'InvalidAccountException', type: 'exception',
          fields: [],
          methods: [
            { sig: '+InvalidAccountException(String message)', note: '消息构造器' },
            { sig: '+InvalidAccountException(String message, Throwable cause)', note: '异常链构造器' }
          ]
        },
        { name: 'Logger', type: 'interface',
          stereotype: '<<interface>>',
          fields: [],
          methods: [
            { sig: '+info(String format, Object... params) void', note: 'Info级别日志' },
            { sig: '+warn(String format, Object... params) void', note: 'Warn级别日志' },
            { sig: '+error(String format, Object... params) void', note: 'Error级别日志' }
          ]
        }
      ],
      // UML 连线：from/to 对应方法名，自动解析为所属类
      calls: [
        { from: 'withdraw', to: 'InsufficientBalanceException', desc: '抛出' },
        { from: 'transfer', to: 'InsufficientBalanceException', desc: '抛出' },
        { from: 'BankAccount', to: 'InvalidAccountException', desc: '抛出' },
        { from: 'BankAccount', to: 'Logger', desc: '使用' }
      ]
    },
    desc: 'BankAccount(业务层) → throws InsufficientBalanceException(受检) / InvalidAccountException(运行时)'
  },
  // ====== 第11页：类职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '类型', '职责'],
      rows: [
        ['BankAccount', '业务层', '核心业务类', '存款/取款/转账/校验 + 日志集成'],
        ['InsufficientBalanceException', '异常层', '受检异常(extends Exception)', '余额不足时抛出，携带accountId/余额/取款金额'],
        ['InvalidAccountException', '异常层', '运行时异常(extends RuntimeException)', '无效账户操作时抛出（如转账目标为null）']
      ]
    },
    highlight: '💡 关键对比：InsufficientBalanceException(受检·3字段) vs InvalidAccountException(运行时·轻量)'
  },
  // ====== 第12页：实训流程（6步总览） ======
  {
    title: '🗺 实训流程（6步）',
    text: '自底向上策略：先写不依赖的异常类 → 核心业务类 → 验证 → 测试',
    steps: [
      { num: '①', name: '创建项目与包结构', desc: 'Maven + com.bank + com.bank.exception', time: '5min' },
      { num: '②', name: 'InsufficientBalanceException', desc: '受检异常(extends Exception)，3个业务字段+String.format()', time: '15min' },
      { num: '③', name: 'InvalidAccountException', desc: '运行时异常(extends RuntimeException)，双构造器', time: '10min' },
      { num: '④', name: 'BankAccount 核心类', desc: '构造+deposit+withdraw+transfer+参数校验+SLF4J日志', time: '40min' },
      { num: '⑤', name: 'BankAccountDemo 验证', desc: 'main方法：正常流程+异常场景+try-catch分层捕获', time: '20min' },
      { num: '⑥', name: 'BankAccountTest 测试', desc: 'JUnit 5：7个测试用例全部绿色通过', time: '20min' }
    ],
    highlight: '⏱ 总计：110min | 编码步骤详见后续页面'
  },
  // ====== 第13页：编码步骤① ======
  {
    title: '💻 编码步骤①：建包结构 + 两个异常类',
    h3: 'Step1~3：创建 Maven 项目 → 两个自定义异常类',
    text: '包结构：com.bank(核心业务) + com.bank.exception(异常类)\n\n自底向上策略：先编写两个异常类——它们不依赖其他类，可以最先完成',
    code: 'package com.bank.exception;\n\n// Step2：InsufficientBalanceException —— 受检异常\npublic class InsufficientBalanceException extends Exception {\n    private String accountId;\n    private double currentBalance;\n    private double attemptedAmount;\n\n    public InsufficientBalanceException(String accountId,\n            double currentBalance, double attemptedAmount) {\n        super(String.format("账户 %s 余额不足：当前 %.2f，尝试取款 %.2f",\n              accountId, currentBalance, attemptedAmount));\n        this.accountId = accountId;\n        this.currentBalance = currentBalance;\n        this.attemptedAmount = attemptedAmount;\n    }\n    public String getAccountId() { return accountId; }\n    public double getCurrentBalance() { return currentBalance; }\n    public double getAttemptedAmount() { return attemptedAmount; }\n}\n\n// Step3：InvalidAccountException —— 运行时异常（双构造器）\npublic class InvalidAccountException extends RuntimeException {\n    public InvalidAccountException(String message) { super(message); }\n    public InvalidAccountException(String message, Throwable cause) { super(message, cause); }\n}',
    highlight: '💡 受检异常 vs 运行时：InsufficientBalance = Exception；InvalidAccount = RuntimeException'
  },
  // ====== 第14页：编码步骤② BankAccount核心类 ======
  {
    title: '💻 编码步骤②：BankAccount 核心类',
    h3: 'Step4：BankAccount.java——构造 + deposit + withdraw + transfer + 日志',
    text: '关键设计：构造时校验参数合法性，每个方法先校验再执行，日志记录所有业务操作\n\n三种异常类型：IllegalArgumentException(运行时) → 参数校验\nInsufficientBalanceException(受检) → 余额不足\nInvalidAccountException(运行时) → null转账',
    code: 'package com.bank;\nimport com.bank.exception.*;\nimport org.slf4j.Logger;\nimport org.slf4j.LoggerFactory;\n\npublic class BankAccount {\n    private String accountId;\n    private String ownerName;\n    private double balance;\n    private static final Logger log = LoggerFactory.getLogger(BankAccount.class);\n\n    // 构造方法：参数校验 + 日志\n    public BankAccount(String accountId, String ownerName, double initialBalance) {\n        if (accountId == null || accountId.isBlank())\n            throw new IllegalArgumentException("账号不能为空");\n        if (initialBalance < 0)\n            throw new IllegalArgumentException("初始余额不能为负数");\n        this.accountId = accountId;\n        this.ownerName = ownerName;\n        this.balance = initialBalance;\n        log.info("创建账户: {} ({}), 余额: {}", accountId, ownerName, initialBalance);\n    }\n\n    // 存款：amount≤0 → 运行时异常\n    public void deposit(double amount) {\n        if (amount <= 0) {\n            log.warn("存款金额无效: {}", amount);\n            throw new IllegalArgumentException("存款金额必须为正数");\n        }\n        this.balance += amount;\n        log.info("存款: {} | {} -> 余额 {}", accountId, amount, balance);\n    }',
    code2: '// 取款：amount≤0→运行时；余额不足→受检异常\npublic void withdraw(double amount) throws InsufficientBalanceException {\n    if (amount <= 0) {\n        log.warn("取款金额无效: {}", amount);\n        throw new IllegalArgumentException("取款金额必须为正数");\n    }\n    if (amount > balance) {\n        log.error("余额不足: {} | 当前 {} | 尝试取款 {}", accountId, balance, amount);\n        throw new InsufficientBalanceException(accountId, balance, amount);\n    }\n    this.balance -= amount;\n    log.info("取款: {} | {} -> 余额 {}", accountId, amount, balance);\n}\n\n// 转账：target=null→运行时；组合 withdraw+deposit\npublic void transfer(BankAccount target, double amount)\n        throws InsufficientBalanceException {\n    if (target == null) {\n        log.error("转账目标账户为空");\n        throw new InvalidAccountException("目标账户不能为空");\n    }\n    log.info("转账开始: {} -> {} | 金额 {}", accountId, target.accountId, amount);\n    this.withdraw(amount);\n    target.deposit(amount);\n    log.info("转账完成: {} -> {} | 金额 {}", accountId, target.accountId, amount);\n}\n\npublic double getBalance() { return balance; }\npublic String getAccountId() { return accountId; }\n\n@Override\npublic String toString() {\n    return String.format("BankAccount[%s] %s | 余额: %.2f", accountId, ownerName, balance);\n}',
    warn: '⚠️ withdraw 和 transfer 方法签名必须有 throws InsufficientBalanceException！（受检异常强制处理）'
  },
  // ====== 第15页：编码步骤③ BankAccountDemo验证 ======
  {
    title: '💻 编码步骤③：BankAccountDemo 验证',
    h3: 'Step5：main 方法——演示正常流程 + 异常场景 + try-catch 分层捕获',
    text: '正常流程：创建账户 → 存款 → 取款 → 转账\n异常场景：余额不足取款 → 负数存款 → null转账\n\n关键设计：受检异常必须 try-catch，运行时异常可选择捕获',
    code: 'package com.bank;\nimport com.bank.exception.*;\nimport org.slf4j.Logger;\nimport org.slf4j.LoggerFactory;\n\npublic class BankAccountDemo {\n    private static final Logger log = LoggerFactory.getLogger(BankAccountDemo.class);\n\n    public static void main(String[] args) {\n        log.info("===== 银行账户系统启动 =====");\n        try {\n            // 1. 正常创建账户\n            BankAccount acc1 = new BankAccount("A001", "张三", 1000);\n            BankAccount acc2 = new BankAccount("A002", "李四", 500);\n            System.out.println(acc1);\n            System.out.println(acc2);\n\n            // 2. 存款\n            acc1.deposit(500);\n            System.out.println("存款后：" + acc1);\n\n            // 3. 取款（正常）\n            acc1.withdraw(200);\n            System.out.println("取款后：" + acc1);\n\n            // 4. 转账（正常）\n            acc1.transfer(acc2, 300);\n\n            // 5. 取款——余额不足（触发受检异常）\n            acc1.withdraw(2000);\n        } catch (InsufficientBalanceException e) {\n            log.error("业务异常: {}", e.getMessage());\n            System.out.println("捕获受检异常：" + e.getMessage());\n        } catch (IllegalArgumentException e) {\n            log.error("参数异常: {}", e.getMessage());\n            System.out.println("捕获运行时异常：" + e.getMessage());\n        }\n\n        // 6. 测试运行时异常（参数错误）\n        try {\n            acc1.deposit(-100);\n        } catch (IllegalArgumentException e) {\n            log.warn("参数校验生效: {}", e.getMessage());\n            System.out.println("存款负数被拦截：" + e.getMessage());\n        }\n\n        log.info("===== 银行账户系统关闭 =====");\n    }\n}',
    highlight: '💡 运行后控制台输出完整流程，logs/bank.log 文件记录详细交易流水'
  },
  // ====== 第16页：测试要求 ======
  {
    title: '🧪 系统测试要求（共 7 个测试用例）',
    h3: 'JUnit 5 验证各功能方法正确性——全部绿色通过',
    table: {
      headers: ['用例ID', '测试名称', '对应功能', '类型', '预期结果'],
      rows: [
        ['TC-01', '账户创建与余额查询', 'F01', '🔵 normal', '属性正确初始化'],
        ['TC-02', '存款功能', 'F03', '🔵 normal', '余额正确增加'],
        ['TC-03', '取款功能（正常）', 'F04', '🔵 normal', '余额正确减少'],
        ['TC-04', '转账功能', 'F05', '🔵 normal', '双方余额正确'],
        ['TC-05', '余额不足取款——触发受检异常', 'F04', '🔴 exception', '抛出 InsufficientBalanceException'],
        ['TC-06', '非法参数校验——异常拦截', 'F01/F03/F05', '🟡 boundary', '抛出 IllegalArgumentException/InvalidAccountException'],
        ['TC-07', '完整业务流程——端到端验证', 'F01~F05', '🟢 integration', '全部操作后余额正确']
      ]
    },
    highlight: '💡 通过标准：7/7 全部 PASSED（绿色），日志文件包含完整交易流水'
  },
  // ====== 第17页：提交要求 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📅 截止时间: 当天 23:59',
      '📁 提交格式: 学号_姓名_实训6.docx / .pdf（仅提交实训报告）',
      '',
      '📋 实训报告包含:',
      '  ① 项目概述与需求分析——银行账户系统功能需求及异常处理目标',
      '  ② 类设计与UML类图——BankAccount + 两个异常类的结构及关系',
      '  ③ 核心代码片段——log4j2.xml 配置 + BankAccount 核心方法',
      '  ④ 运行结果验证——BankAccountDemo 控制台截图 + 日志文件截图',
      '  ⑤ 测试结果——BankAccountTest JUnit 运行结果截图（全部绿色通过）',
      '  ⑥ 实训总结与心得体会——重点阐述受检异常 vs 运行时异常的理解',
      '',
      '🏆 进阶挑战(选做，每完成一个加5分):',
      '  ⭐ 挑战1: 账户冻结与解冻——状态字段 + 权限校验',
      '  ⭐⭐ 挑战2: 交易流水记录——ArrayList + 时间戳 + 打印',
      '  ⭐⭐⭐ 挑战3: 单笔限额转账——ExceedTransferLimitException 自定义异常'
    ],
    highlight: '💡 进阶挑战展示工程能力——异常体系不是课堂终点，而是生产代码的起点！'
  }
];

const container = document.getElementById('slides');
let current = 0;
var umlSlideData = {};
function escapeHtml(text) {
  if (!text) return '';
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildFeatures(groups, order) {
  // 支持两种调用方式：
  // 1. buildFeatures(flatArray) —— 扁平数组，按 module 自动分组
  // 2. buildFeatures(groupedObj, orderArray) —— 已分组
  if (Array.isArray(groups)) {
    // 扁平数组 → 按 module 自动分组
    var flat = groups;
    var grouped = {};
    var moduleOrder = [];
    flat.forEach(function(f) {
      var mod = f.module || '其他';
      if (!grouped[mod]) {
        grouped[mod] = [];
        moduleOrder.push(mod);
      }
      grouped[mod].push(f);
    });
    groups = grouped;
    order = moduleOrder;
  }
  let html = '<div class="features">';
  order.forEach(mod => {
    if (!groups[mod]) return;
    html += '<div class="f-module">';
    html += '<div class="f-module-title">' + escapeHtml(mod) + '</div>';
    groups[mod].forEach(f => {
      let cls = '';
      let badge = '';
      if (f.priority === 'high') { cls = ' p0'; badge = '<span class="f-badge">P0</span>'; }
      else if (f.priority === 'mid') { cls = ' p1'; badge = '<span class="f-badge">P1</span>'; }
      html += '<div class="f-item' + cls + '">' + badge + '<span class="f-name">' + escapeHtml(f.name) + '</span><span class="f-desc">' + escapeHtml(f.desc) + '</span></div>';
    });
    html += '</div>';
  });
  html += '</div>';
  return html;
}

function buildSteps(stepsArr) {
  if (!stepsArr || !stepsArr.length) return '';
  // 每个步骤分配不同的主题色
  var stepColors = ['rgba(59,130,246,.25)','rgba(239,68,68,.25)','rgba(251,191,36,.25)','rgba(34,197,94,.25)','rgba(168,85,247,.25)','rgba(20,184,166,.25)'];
  var stepBorder = ['rgba(59,130,246,.4)','rgba(239,68,68,.4)','rgba(251,191,36,.4)','rgba(34,197,94,.4)','rgba(168,85,247,.4)','rgba(20,184,166,.4)'];
  let html = '<div class="steps-flow">';
  stepsArr.forEach(function(s, i) {
    var num = s.num || (i + 1);
    var color = stepColors[i % stepColors.length];
    var border = stepBorder[i % stepBorder.length];
    html += '<div class="step-card" style="border-color:' + border + ';background:' + color + '">'
      + '<div class="step-num">' + escapeHtml(String(num)) + '</div>'
      + '<div class="step-body">'
      + '<div class="step-name">' + escapeHtml(s.name) + '</div>'
      + '<div class="step-desc">' + escapeHtml(s.desc) + '</div>'
      + '<div class="step-time">⏱ ' + escapeHtml(s.time) + '</div>'
      + '</div>'
      + '</div>';
  });
  html += '</div>';
  return html;
}

function buildCode(codeText) {
  if (!codeText) return '';
  // code 可能是数组（每行一个元素）或字符串
  if (Array.isArray(codeText)) codeText = codeText.join('\n');
  function hl(text) {
    // Tokenize a single line of Java code into [data-hl] spans.
    // Order matters: try longer matches first.
    var tokens = [];
    var i = 0;
    while (i < text.length) {
      // Comment (// ...)
      if (text.substr(i, 2) === '//') {
        tokens.push({t:'cm', v:text.substr(i)});
        break;
      }
      // String literal
      if (text[i] === '"') {
        var end = i + 1;
        while (end < text.length && text[end] !== '"') { if (text[end] === '\\') end++; end++; }
        if (end < text.length) end++;
        tokens.push({t:'str', v:text.substr(i, end - i)});
        i = end;
        continue;
      }
      // Number
      if (/[0-9]/.test(text[i]) && (i === 0 || /[^a-zA-Z_]/.test(text[i-1]))) {
        var end = i;
        while (end < text.length && /[0-9.]/.test(text[end])) end++;
        tokens.push({t:'num', v:text.substr(i, end - i)});
        i = end;
        continue;
      }
      // Identifiers / keywords
      if (/[a-zA-Z_]/.test(text[i])) {
        var end = i;
        while (end < text.length && /[a-zA-Z0-9_]/.test(text[end])) end++;
        var word = text.substr(i, end - i);
        var isFun = end < text.length && text[end] === '(';
        var JAVA_KEYWORDS = {
          'abstract':1,'assert':1,'boolean':1,'break':1,'byte':1,'case':1,'catch':1,
          'char':1,'class':1,'continue':1,'default':1,'do':1,'double':1,'else':1,
          'enum':1,'extends':1,'final':1,'finally':1,'float':1,'for':1,'if':1,
          'implements':1,'import':1,'instanceof':1,'int':1,'interface':1,'long':1,
          'native':1,'new':1,'package':1,'private':1,'protected':1,'public':1,
          'return':1,'short':1,'static':1,'strictfp':1,'super':1,'switch':1,
          'synchronized':1,'this':1,'throw':1,'throws':1,'transient':1,
          'try':1,'void':1,'volatile':1,'while':1,'true':1,'false':1,'null':1,
          'var':1,'record':1,'sealed':1,'permits':1,'yield':1
        };
        var JAVA_TYPES = {
          'String':1,'Object':1,'System':1,'Scanner':1,'List':1,'ArrayList':1,
          'Map':1,'HashMap':1,'Set':1,'HashSet':1,'Integer':1,'Double':1,
          'Boolean':1,'Long':1,'Float':1,'Character':1,'Byte':1,'Short':1,
          'Math':1,'Arrays':1,'Collections':1,'Iterator':1,'Comparable':1,
          'Cinema':1,'TestSystem':1,'Movie':1,'Seat':1,'User':1,'Booking':1
        };
        if (JAVA_KEYWORDS[word]) tokens.push({t:'kw', v:word});
        else if (isFun) tokens.push({t:'fn', v:word});
        else if (JAVA_TYPES[word]) tokens.push({t:'tp', v:word});
        else tokens.push({t:'', v:word});
        i = end;
        continue;
      }
      // Operators: multi-char first
      if (i + 1 < text.length) {
        var op2 = text.substr(i, 2);
        if (/^(==|!=|<=|>=|&&|\|\||->|::|\+\+|--|\+=|-=|\*=|\/=|\%=|&=|\|=|\^=|<<|>>)$/.test(op2)) {
          tokens.push({t:'op', v:op2});
          i += 2;
          continue;
        }
      }
      if (/^[+\-*/%=!<>&|^~?:;,.(){}[\]@#$`]/.test(text[i])) {
        tokens.push({t:'op', v:text[i]});
        i++;
        continue;
      }
      // Everything else (whitespace, dots in paths, etc.)
      tokens.push({t:'', v:text[i]});
      i++;
    }
    var out = '';
    for (var t = 0; t < tokens.length; t++) {
      if (tokens[t].t) out += '<span data-hl="' + tokens[t].t + '">' + escapeHtml(tokens[t].v) + '</span>';
      else out += escapeHtml(tokens[t].v);
    }
    return out;
  }
  var lines = codeText.split('\n');
  var h = '<div data-hl="code-block">';
  for (var i = 0; i < lines.length; i++) {
    h += '<div data-hl="cl"><span data-hl="ln">' + (i + 1) + '</span><span data-hl="lc">' + hl(lines[i]) + '</span></div>';
  }
  h += '</div>';
  return h;
}

function buildTree(data) {
  if (!data) return '';
  function renderNode(n, depth) {
    if (!depth) depth = 0;
    var h = '<div class="tree-node tree-node-lvl-' + depth + '">' + escapeHtml(n.name);
    if (n.desc) h += '<span class="tree-desc">' + escapeHtml(n.desc) + '</span>';
    if (n.children && n.children.length) {
      h += '<div class="tree-children">';
      n.children.forEach(function(c) { h += renderNode(c, depth + 1); });
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  return '<div class="tree-diagram">' + renderNode(data) + '</div>';
}

function buildUML(data) {
  if (!data || !data.classes) return '';
  var h = '<div class="uml-diagram">';
  data.classes.forEach(function(cls) {
    var typeCls = cls.type ? ' ' + escapeHtml(cls.type) : '';
    var posMap = {
      BankAccount: 'pos-main',
      InsufficientBalanceException: 'pos-left',
      InvalidAccountException: 'pos-right',
      Logger: 'pos-bottom'
    };
    var posCls = posMap[cls.name] ? ' ' + posMap[cls.name] : '';
    h += '<div class="uml-class' + typeCls + posCls + '" data-class="' + escapeHtml(cls.name) + '">';
    h += '<div class="uml-class-name">' + escapeHtml(cls.name) + '</div>';
    if (cls.stereotype) h += '<div class="uml-stereotype">' + escapeHtml(cls.stereotype) + '</div>';
    if (cls.fields && cls.fields.length) {
      h += '<div class="uml-section">';
      cls.fields.forEach(function(f) {
        h += '<div class="uml-field">' + escapeHtml(f.sig);
        if (f.note) h += ' <span class="uml-note">// ' + escapeHtml(f.note) + '</span>';
        h += '</div>';
      });
      h += '</div>';
    }
    if (cls.methods && cls.methods.length) {
      h += '<div class="uml-section">';
      cls.methods.forEach(function(m) {
        h += '<div class="uml-method">' + escapeHtml(m.sig);
        if (m.note) h += ' <span class="uml-note">// ' + escapeHtml(m.note) + '</span>';
        h += '</div>';
      });
      h += '</div>';
    }
    h += '</div>';
  });
  h += '</div>';
  return h;
}

function drawUMLArrows(slideIdx) {
  var data = umlSlideData[slideIdx];
  if (!data || !data.calls || !data.classes) return;
  var slide = document.getElementById('slide-' + slideIdx);
  if (!slide) return;
  var diagram = slide.querySelector('.uml-diagram');
  if (!diagram) return;

  // 等待布局稳定后，在 rAF 中渲染
  requestAnimationFrame(function() {
    // Remove old SVG if any
    var oldSvg = diagram.querySelector('.uml-lines');
    if (oldSvg) oldSvg.remove();

    // Build method-name → class-name mapping
    function methodName(sig) {
      var m = sig.replace(/^[+-]\s*/, '').replace(/\s+\w+$/, '');
      m = m.replace(/\(.*\)/, '');
      return m.trim();
    }
    var methodOwner = {};
    data.classes.forEach(function(cls) {
      if (!cls.methods) return;
      cls.methods.forEach(function(m) {
        methodOwner[methodName(m.sig)] = cls.name;
      });
    });
    // 也注册类名自身（构造方法场景）
    data.classes.forEach(function(cls) {
      methodOwner[cls.name] = cls.name;
    });

    // Group calls by (fromClass, toClass)
    var pairs = [];
    var pairKey = {};
    data.calls.forEach(function(r) {
      var fromName = r.from.replace(/\(\)/, '').trim();
      var toName = r.to.replace(/\(\)/, '').trim();
      var fromCls = methodOwner[fromName];
      var toCls = methodOwner[toName];
      if (!fromCls || !toCls || fromCls === toCls) return;
      var key = fromCls + '->' + toCls;
      if (!pairKey[key]) {
        pairKey[key] = { from: fromCls, to: toCls, calls: [] };
        pairs.push(pairKey[key]);
      }
      pairKey[key].calls.push(r);
    });
    if (!pairs.length) return;

    // 测量 diagram 尺寸
    var dRect = diagram.getBoundingClientRect();
    var dw = dRect.width, dh = dRect.height;
    if (dw < 10 || dh < 10) return;

    // 创建 SVG（绝对定位覆盖整个 diagram）
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'uml-lines');
    svg.setAttribute('viewBox', '0 0 ' + dw + ' ' + dh);
    svg.setAttribute('width', dw);
    svg.setAttribute('height', dh);
    diagram.appendChild(svg);

    // Arrowhead marker（空心三角形，更 UML 风格）
    var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    svg.appendChild(defs);
    var marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', 'arr-' + slideIdx);
    marker.setAttribute('markerWidth', '14');
    marker.setAttribute('markerHeight', '10');
    marker.setAttribute('refX', '13');
    marker.setAttribute('refY', '5');
    marker.setAttribute('orient', 'auto');
    var mp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    mp.setAttribute('d', 'M0,0 L14,5 L0,10 Z');
    mp.setAttribute('fill', 'rgba(167,139,250,0.5)');
    mp.setAttribute('stroke', 'rgba(167,139,250,0.7)');
    mp.setAttribute('stroke-width', '1.2');
    marker.appendChild(mp);
    defs.appendChild(marker);

    pairs.forEach(function(p) {
      var fromEl = diagram.querySelector('[data-class="' + p.from + '"]');
      var toEl = diagram.querySelector('[data-class="' + p.to + '"]');
      if (!fromEl || !toEl) return;

      var fRect = fromEl.getBoundingClientRect();
      var tRect = toEl.getBoundingClientRect();

      // 相对于 diagram 的坐标
      var fx = fRect.left - dRect.left, fy = fRect.top - dRect.top;
      var tx = tRect.left - dRect.left, ty = tRect.top - dRect.top;
      var fw = fRect.width, fh = fRect.height;
      var tw = tRect.width, th = tRect.height;

      // 确定连线方向
      var startX, startY, endX, endY;
      if (fx + fw <= tx) {
        // 源在左，目标在右：源右缘 → 目标左缘
        startX = fx + fw; startY = fy + fh / 2;
        endX = tx; endY = ty + th / 2;
      } else if (tx + tw <= fx) {
        // 源在右，目标在左：源左缘 → 目标右缘
        startX = fx; startY = fy + fh / 2;
        endX = tx + tw; endY = ty + th / 2;
      } else {
        // 上下布局：源底 → 目标顶
        startX = fx + fw / 2; startY = fy + fh;
        endX = tx + tw / 2; endY = ty;
      }

      // 构建 label 文本
      var labelText = '';
      p.calls.forEach(function(c, ci) {
        if (ci > 0) labelText += ' / ';
        labelText += c.desc || c.from;
      });

      // 简单三次贝塞尔曲线，让箭头更自然
      var dx = endX - startX;
      var dy = endY - startY;
      var cp = Math.min(60, Math.abs(dx) * 0.4);
      var cp1x = startX + cp;
      var cp1y = startY;
      var cp2x = endX - cp;
      var cp2y = endY;
      // 如果跨越多个类（dx较大），让曲线略微上拱绕过中间类
      var archOffset = 0;
      if (dx > 200) {
        archOffset = -Math.min(24, Math.abs(dy) * 0.5 + 8);
      }
      cp1y = startY + archOffset;
      cp2y = endY + archOffset;

      var d = 'M' + startX + ',' + startY
            + ' C' + cp1x + ',' + cp1y + ' ' + cp2x + ',' + cp2y + ' ' + endX + ',' + endY;

      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('stroke', 'rgba(167,139,250,0.55)');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-dasharray', '6,5');
      path.setAttribute('fill', 'none');
      path.setAttribute('marker-end', 'url(#arr-' + slideIdx + ')');
      svg.appendChild(path);

      // Label 在曲线中点稍上方
      var midX = (startX + endX) / 2;
      var midY = (startY + endY) / 2 - 12 + archOffset;

      var text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', midX);
      text.setAttribute('y', midY);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('class', 'uml-line-label');
      var tn = document.createTextNode(labelText);
      text.appendChild(tn);
      svg.appendChild(text);
    });
  });
}

// Store ref to last-goTo timeout so we can cancel on rapid navigation
var _arrowTimer = null;

function buildTable(t) {
  if (!t) return '';
  var h = '<table><tr>';
  t.headers.forEach(function(x) { h += '<th>' + escapeHtml(x) + '</th>'; });
  h += '</tr>';
  t.rows.forEach(function(r) {
    h += '<tr>';
    r.forEach(function(c) { h += '<td>' + escapeHtml(c) + '</td>'; });
    h += '</tr>';
  });
  return h + '</table>';
}

function buildSlideHtml(idx) {
  const s = slides[idx];
  let particles = '<div class="particles">';
  for (let i = 1; i <= 8; i++) particles += '<div class="p"></div>';
  particles += '</div>';

  let body = '';

  // Cover
  if (s.type === 'cover') {
    body = '<div class="cover-badge">' + escapeHtml(s.badge) + '</div>'
        + '<div class="slide-title">' + escapeHtml(s.title) + '</div>'
        + '<div class="slide-sub">' + escapeHtml(s.subtitle) + '</div>'
        + '<div class="slide-meta">' + escapeHtml(s.meta) + '</div>'
        + '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>';

    return '<div class="slide slide-cover" id="slide-' + idx + '">'
      + particles
      + '<div class="progress-bar" style="width:' + ((idx + 1) / slides.length * 100).toFixed(1) + '%"></div>'
      + '<div class="slide-body">' + body + '</div>'
      + '<div class="slide-footer">'
      + '<span class="page-indicator">' + (idx + 1) + ' / ' + slides.length + '</span>'
      + '<div class="footer-nav">'
      + '<button class="nav-btn" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>◀ 上一页</button>'
      + '<button class="nav-btn" data-action="next"' + (idx === slides.length - 1 ? ' disabled' : '') + '>下一页 ▶</button>'
      + '</div>'
      + '</div>'
      + '</div>';
  }

  // items
  if (s.items) {
    body += '<ul>';
    s.items.forEach(item => { body += '<li>' + escapeHtml(item) + '</li>'; });
    body += '</ul>';
  }

  // text / text2 / text3 / text4 / text5
  if (idx === 2) {
    // 项目背景页：专属分层样式
    if (s.text)  body += '<p class="bg-incident">' + escapeHtml(s.text).replace(/\\n/g, '<br>') + '</p>';
    if (s.text2) body += '<p class="bg-impact">'   + escapeHtml(s.text2).replace(/\\n/g, '<br>') + '</p>';
    if (s.text3) body += '<p class="bg-review">'   + escapeHtml(s.text3).replace(/\\n/g, '<br>') + '</p>';
    if (s.text4) body += '<p class="bg-action">'   + escapeHtml(s.text4).replace(/\\n/g, '<br>') + '</p>';
    if (s.text5) body += '<p class="bg-mission">'  + escapeHtml(s.text5).replace(/\\n/g, '<br>') + '</p>';
  } else {
    if (s.text)  body += '<p>' + escapeHtml(s.text).replace(/\\n/g, '<br>') + '</p>';
    if (s.text2) body += '<p>' + escapeHtml(s.text2).replace(/\\n/g, '<br>') + '</p>';
    if (s.text3) body += '<p>' + escapeHtml(s.text3).replace(/\\n/g, '<br>') + '</p>';
    if (s.text4) body += '<p>' + escapeHtml(s.text4).replace(/\\n/g, '<br>') + '</p>';
    if (s.text5) body += '<p>' + escapeHtml(s.text5).replace(/\\n/g, '<br>') + '</p>';
  }

  // h3/h4
  if (s.h3) body += '<h3>' + escapeHtml(s.h3).replace(/\\n/g, '<br>') + '</h3>';
  if (s.h4) body += '<h4>' + escapeHtml(s.h4).replace(/\\n/g, '<br>') + '</h4>';

  body += buildTable(s.table) + buildTable(s.table2);

  // code
  if (s.code) body += buildCode(s.code);
  if (s.code2) body += buildCode(s.code2);

  // steps
  if (s.steps) body += buildSteps(s.steps);

  // warn
  if (s.warn) body += '<div class="warn-box">' + escapeHtml(s.warn) + '</div>';

  // highlight
  if (s.highlight) body += '<div class="highlight-box">' + escapeHtml(s.highlight) + '</div>';

  // tip
  if (s.tip) body += '<div class="tip-box">' + escapeHtml(s.tip) + '</div>';

  // desc
  if (s.desc) body += '<div class="desc-box">' + escapeHtml(s.desc) + '</div>';

  // 图表（prepend 到 body 最前面）
  if (s.diagram === 'tree' && s.treeData) {
    if (idx === 8) {
      // 第9页：文字在上，树图在下
      body = body + (s.features ? buildFeatures(s.features) : '') + buildTree(s.treeData);
    } else {
      body = buildTree(s.treeData) + body;
      if (s.features) body = body + buildFeatures(s.features);
    }
  } else if (s.diagram === 'tree' && s.features) {
    body = body + buildFeatures(s.features);
  }
  if (s.diagram === 'uml' && s.umlData) { body = body + buildUML(s.umlData); umlSlideData[idx] = s.umlData; }

  return '<div class="slide" id="slide-' + idx + '">'
    + particles
    + '<div class="progress-bar" style="width:' + ((idx + 1) / slides.length * 100).toFixed(1) + '%"></div>'
    + '<div class="slide-header">'
    + '<span class="slide-num">' + (idx + 1) + '</span>'
    + '<span class="slide-title">' + escapeHtml(s.title) + '</span>'
    + '<span class="slide-subtitle">' + escapeHtml(s.subtitle || '') + '</span>'
    + '</div>'
    + '<div class="slide-body">' + body + '</div>'
    + '<div class="slide-footer">'
    + '<span class="page-indicator">' + (idx + 1) + ' / ' + slides.length + '</span>'
    + '<div class="footer-nav">'
    + '<button class="nav-btn" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>◀ 上一页</button>'
    + '<button class="nav-btn" data-action="next"' + (idx === slides.length - 1 ? ' disabled' : '') + '>下一页 ▶</button>'
    + '</div>'
    + '</div>'
    + '</div>';
}

// === 音频播放 & 字幕同步引擎 ===
var audioEl = null;      // 当前 audio 元素
var subtitles = [];      // 当前页的字幕数据
var rafSubIdx = -1;       // 当前字幕索引
var isPlaying = false;   // 是否正在播放
var currentSpeed = 1.0;  // 播放速度

function loadSlideAudio(pageNum) {
  // 停止旧的播放
  if (audioEl) {
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    audioEl = null;
  }
  rafSubIdx = -1;
  subtitles = (typeof slideSubtitles !== 'undefined' && slideSubtitles[pageNum - 1]) || [];

  // 隐藏字幕（等待播放后才显示）
  var container = document.getElementById('subtitle-text').closest('.subtitle-container');
  if (container) container.style.display = 'none';
  var display = document.getElementById('subtitle-text');
  if (display) {
    display.innerHTML = '';
  }

  // 创建新 Audio
  audioEl = new Audio('voice6/slide_' + String(pageNum).padStart(2, '0') + '.mp3');
  audioEl.preload = 'metadata';
  audioEl.playbackRate = currentSpeed;

  // 更新按钮状态
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
}

// RAF 字幕同步
function updateSubtitles() {
  if (!audioEl || !subtitles || subtitles.length === 0) return;

  var currentTime = audioEl.currentTime;
  var subs = subtitles;
  var newIdx = rafSubIdx;

  // 从后向前查找当前时间对应的字幕段
  for (var i = subs.length - 1; i >= 0; i--) {
    if (currentTime >= subs[i].start) {
      newIdx = i;
      break;
    }
  }

  // 向前推进到最新的字幕段
  while (newIdx + 1 < subs.length && currentTime >= subs[newIdx + 1].start) {
    newIdx++;
  }

  if (newIdx !== rafSubIdx) {
    rafSubIdx = newIdx;
    var sub = subs[rafSubIdx];
    if (sub) {
      var display = document.getElementById('subtitle-text');
      if (display) {
        var container = display.closest('.subtitle-container');
        if (container) container.style.display = 'block';
        display.innerHTML = sub.lines.map(function(l) {
          return '<span class="sub-line">' + l + '</span>';
        }).join('');
      }
    }
  }
}

// 音频 timeupdate 事件，自动触发字幕更新
function onAudioTimeUpdate() {
  if (audioEl && !audioEl.paused) {
    updateSubtitles();
  }
}

function togglePlay() {
  if (!audioEl) return;

  if (audioEl.paused) {
    audioEl.addEventListener('timeupdate', onAudioTimeUpdate);
    audioEl.play().then(function() {
      isPlaying = true;
      rafSubIdx = -1;
      var btn = document.getElementById('global-audio-btn');
      if (btn) { btn.textContent = '⏸ 讲解'; btn.classList.add('playing'); }
      // 立即更新一次字幕
      updateSubtitles();
    }).catch(function(e) {
      console.warn('播放失败:', e);
    });
  } else {
    audioEl.pause();
    audioEl.removeEventListener('timeupdate', onAudioTimeUpdate);
    isPlaying = false;
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  }
}

// 倍速切换
function setSpeed(speed) {
  currentSpeed = speed;
  if (audioEl) audioEl.playbackRate = speed;
  document.querySelectorAll('#global-speed-group .speed-btn').forEach(function(btn) {
    btn.classList.toggle('active', parseFloat(btn.getAttribute('data-speed')) === speed);
  });
}

// 音频 & 倍速按钮事件委托
document.addEventListener('click', function(e) {
  var btn = e.target.closest('.audio-btn');
  if (btn) {
    e.preventDefault();
    e.stopPropagation();
    togglePlay();
    return;
  }
  var speedBtn = e.target.closest('.speed-btn');
  if (speedBtn) {
    e.preventDefault();
    e.stopPropagation();
    setSpeed(parseFloat(speedBtn.getAttribute('data-speed')));
    return;
  }
});

function renderAllSlides() {
  var html = '';
  for (var i = 0; i < slides.length; i++) html += buildSlideHtml(i);
  container.innerHTML = html;
  var el = document.getElementById('slide-0');
  if (el) el.classList.add('active');
  current = 0;
  // 初始加载时画 UML 连线
  setTimeout(function() { drawUMLArrows(0); }, 100);
  // 加载第1页音频
  loadSlideAudio(1);
}

function goTo(idx) {
  if (idx < 0 || idx >= slides.length) return;
  if (idx === current) return;
  // 翻页锁定（防止快速连点）
  if (container.classList.contains('paging')) return;
  var direction = idx > current ? 1 : -1;
  var oldEl = document.getElementById('slide-' + current);
  var newEl = document.getElementById('slide-' + idx);
  if (!oldEl || !newEl) return;

  container.classList.add('paging');

  // 把新 slide 放到屏幕外起始位置，并显示出来
  newEl.classList.add('active');
  newEl.style.transform = 'translateX(' + (direction * 100) + '%)';
  newEl.style.opacity = '0';

  // 强制 reflow，让浏览器执行上述样式
  void newEl.offsetHeight;

  // 动画：旧 slide 滑出，新 slide 滑入
  oldEl.style.transform = 'translateX(' + (-direction * 100) + '%)';
  oldEl.style.opacity = '0';
  newEl.style.transform = 'translateX(0)';
  newEl.style.opacity = '1';

  // 动画结束后清理
  setTimeout(function() {
    oldEl.classList.remove('active');
    oldEl.style.transform = '';
    oldEl.style.opacity = '';
    newEl.style.transform = '';
    newEl.style.opacity = '';
    current = idx;
    container.classList.remove('paging');
    // 画 UML 连线（等布局稳定）
    if (_arrowTimer) clearTimeout(_arrowTimer);
    _arrowTimer = setTimeout(function() {
      drawUMLArrows(idx);
      _arrowTimer = null;
    }, 50);
    // 加载新页面的音频和字幕
    loadSlideAudio(idx + 1);
  }, 360);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') {
    e.preventDefault();
    if (current < slides.length - 1) goTo(current + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (current > 0) goTo(current - 1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    goTo(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    goTo(slides.length - 1);
  }
});

// 导航按钮 - 事件委托
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.nav-btn');
  if (!btn || btn.disabled) return;
  if (btn.dataset.action === 'prev') goTo(current - 1);
  else if (btn.dataset.action === 'next') goTo(current + 1);
});

renderAllSlides();
// 通知看门狗：主脚本已成功加载并执行
window._slidesReady = true;
