
// ============================================================
//  幻灯片数据
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🎬 实训4：影院选座系统',
    subtitle: '基于二维数组的影院座位管理',
    meta: '⏱ 180分钟 | 🎓 Java面向对象编程',
    tagline: '"🎞️ 用二维数组，管理你的第一座影城"',
    badge: '📦 实训项目4',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 用二维数组构建 8×12 的影院座位矩阵',
      '✅ 掌握循环嵌套遍历矩阵的通用模式',
      '✅ 使用方法拆分实现选座、取消、统计等业务逻辑',
      '✅ 用常量（EMPTY/SOLD/VIP）替代魔法数字',
      '✅ 掌握边界检查与防御式编程，确保输入健壮性',
      '✅ 使用 Scanner 安全读取用户输入',
      '✅ 能独立完成控制台影院选座系统的全流程编码'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    text: '🏢 2026年暑期档，《星际穿越者3》与《山海经·重启》强势上映，全国影院迎来年度观影高峰。"智慧影院"数字化升级浪潮席卷全国。长沙市「星光影城」拥有8个影厅共1200余个座位，涵盖普通厅、VIP厅和IMAX巨幕厅三种类型，日均客流量超过3000人次，传统人工售票模式已无法满足高峰期需求。',
    text2: '📉 每逢热门影片首映日，售票窗口排起长队，前台需同时接听电话订票和现场售票，工作人员需频繁对照纸质座位图确认空座，效率低下且容易出错——上个月《星际穿越者3》首映日就发生了两起"一票多卖"的客诉事件，导致影城品牌形象受损。',
    text3: '💻 公司CTO在复盘会上明确指出：必须替换掉沿用至今的Excel+手工标记方案，新系统需满足以下核心要求：① 实时展示影厅座位状态（空座/已售/VIP区分）；② 支持选座与取消选座操作；③ 自动统计上座率与票房收入；④ 智能推荐连座（帮顾客一次性找到相邻空位）。',
    code: [
      '// showSeatMap() - 双重循环打印 8×12 座位矩阵',
      '',
      '        1  2  3  4  5  6  7  8  9 10 11 12',
      '        --- --- --- --- --- --- --- --- --- --- --- ---',
      'Row 1    O  O  X  O  O  X  O  O  O  O  O  O   [Normal]',
      'Row 2    O  X  X  O  O  O  X  O  O  O  O  O   [Normal]',
      'Row 3    X  O  O  O  O  O  O  O  X  O  O  O   [Normal]',
      'Row 4    O  O  O  O  X  O  O  O  O  O  O  X   [Normal]',
      'Row 5    O  O  X  O  O  X  O  O  O  O  O  O   [Normal]',
      'Row 6    V  V  W  V  V  V  V  V  W  V  V  V   [VIP]',
      'Row 7    V  V  V  W  V  V  V  V  V  V  W  V   [VIP]',
      'Row 8    V  W  V  V  V  V  W  V  V  V  V  V   [VIP]',
      '',
      'O=普通空座  X=普通已售  V=VIP空座  W=VIP已售',
    ].join('\n'),
    text4: '👨‍💻 你被分配到星光影城技术部，作为初级 Java 开发工程师，需要在 180 分钟内独立完成影院选座管理系统的核心逻辑编码与自测。技术主管特别强调：必须使用二维数组 + 方法封装的方式实现，不允许使用数据库或外部框架——考验的是基本功。',
    text5: '🎯 交付物：向技术主管提交可运行的 Java 控制台程序，支持座位显示、选座、取消、统计和连座推荐五大功能，并通过至少12个系统测试用例的验证。',
    highlight: '💪 这是你的第一个独立开发任务，用二维数组管理一座影城！'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['Java SE', '编程语言', 'JDK 17，纯控制台应用，无需 GUI'],
        ['二维数组', '数据结构', 'int[][] seats 存储8⨉12座位矩阵'],
        ['控制台 IO', '用户交互', 'Scanner 读取输入 + System.out 输出菜单/座位图'],
        ['常量设计', '状态编码', 'EMPTY/SOLD/VIP_EMPTY/VIP_SOLD 四种状态映射'],
        ['模块化设计', '架构模式', 'Cinema（业务）+ TestSystem（界面）双层架构']
      ]
    },
    warn: '⚠️ 核心考点：二维数组的声明、遍历和状态修改'
  },
  // ====== 第5页：知识点① 二维数组声明与初始化 ======
  {
    title: '📖 知识点①：二维数组声明与初始化',
    h3: '二维数组是"数组的数组"，用于存储矩阵（表格）形式的数据',
    text: '语法：int[][] seats = new int[8][12]; — 8行12列，默认值0\n直接初始化：int[][] matrix = {{0,1},{1,0}};\n获取尺寸：seats.length → 行数；seats[0].length → 列数',
    code: 'int[][] seats = new int[8][12];  // 8行12列\nint rows = seats.length;            // 8\nint cols = seats[0].length;         // 12\nseats[5][3] = 1;                    // 第6行第4列标记为已售',
    warn: '⚠️ 易错：混淆 length 含义（行 vs 列）；列数不等的不规则数组需额外处理',
    desc: '💡 实战：Cinema 构造方法 new int[rows][cols] 创建矩阵，再双重循环初始化 VIP 区域'
  },
  // ====== 第6页：知识点② 二维数组遍历 ======
  {
    title: '📖 知识点②：二维数组遍历',
    h3: '通过嵌套循环访问二维数组中每个元素的过程',
    text: '方式一：标准 for + 索引 — 需要行列索引时使用\n方式二：增强 for-each — 只读遍历时使用\n方式三：双重嵌套 — 外层行、内层列，矩阵操作的通用模式',
    code: '// 方式一：标准 for（最常用）\nfor (int r = 0; r < seats.length; r++) {\n    for (int c = 0; c < seats[r].length; c++) {\n        System.out.print(seats[r][c] + " ");\n    }\n    System.out.println();\n}\n\n// 方式二：增强 for-each\nfor (int[] row : seats) {\n    for (int val : row) { /* 只读 */ }\n}',
    warn: '⚠️ 易错：外层循环条件写成 seats[0].length（行列颠倒）；内层列号索引越界',
    desc: '💡 实战：showSeatMap() 中双重循环打印 8⨉12 矩阵，每行前加行号'
  },
  // ====== 第7页：知识点③ 循环嵌套 ======
  {
    title: '📖 知识点③：循环嵌套',
    h3: '一个循环体内包含另一个完整的循环结构',
    text: '执行顺序：外层 i=0 → 内层 j=0…11 → 外层 i=1 → 内层 j=0…11 → ……\n外层每执行一次，内层完整执行一轮\n语法：for(i..){ for(j..){ 处理 seats[i][j] } }',
    code: '// 嵌套循环 + 滑动窗口 — 连座推荐核心算法\nfor (int r = 0; r < rows; r++) {\n    int consecutive = 0;\n    for (int c = 0; c < cols; c++) {\n        if (seats[r][c] == EMPTY || seats[r][c] == VIP_EMPTY) {\n            consecutive++;\n            if (consecutive >= count) {\n                return "第" + (r+1) + "行 " + (c-count+2) + "~" + (c+1) + "列";\n            }\n        } else {\n            consecutive = 0;  // 遇到已售，重置计数器\n        }\n    }\n}',
    warn: '⚠️ 易错：内层外层循环变量冲突（都用 i）；break 只跳出内层循环',
    desc: '💡 实战：suggestAdjacent() 利用嵌套循环逐行扫描连续空座'
  },
  // ====== 第8页：知识点④ 方法设计与重构 ======
  {
    title: '📖 知识点④：方法设计与重构',
    h3: '将一段逻辑封装为方法，提高代码复用性和可读性',
    text: '拆分原则：一个方法只做一件事（Single Responsibility）\n方法名表达功能意图：showSeatMap / selectSeat / cancelSeat\n返回值：无返回值用 void；有结果返回 boolean/String/int\n参数设计：最少参数原则，避免过长参数列表',
    code: '// Cinema 类拆分为 10+ 个职责单一的方法\npublic boolean selectSeat(int row, int col) { /* 选座逻辑 */ }\npublic boolean cancelSeat(int row, int col) { /* 取消逻辑 */ }\npublic String getStatistics() { /* 统计逻辑 */ }\npublic String suggestAdjacent(int count) { /* 推荐逻辑 */ }\npublic boolean isValidSeat(int row, int col) { /* 边界校验 */ }\npublic boolean isVIP(int row, int col) { /* VIP判断 */ }',
    warn: '⚠️ 易错：方法太长（>30行）未拆分；return 被遗漏；逻辑与界面输出混合',
    desc: '💡 实战：Cinema 中每个方法职责单一，TestSystem 只负责菜单交互'
  },
  // ====== 第9页：知识点⑤ 状态编码（常量） ======
  {
    title: '📖 知识点⑤：状态编码（常量）',
    h3: '用有意义的整型常量代替魔法数字（Magic Number）',
    text: '常量定义：public static final int EMPTY = 0;\n状态映射：0=EMPTY(空座) / 1=SOLD(已售) / 2=VIP_EMPTY(VIP空座) / 3=VIP_SOLD(VIP已售)\n显示映射：EMPTY→○  SOLD→●  VIP_EMPTY→◎  VIP_SOLD→⊕\n票价常量：NORMAL_PRICE=35.0 / VIP_PRICE=55.0',
    code: 'public static final int EMPTY = 0;      // ○ 空座\npublic static final int SOLD  = 1;      // ● 已售\npublic static final int VIP_EMPTY = 2;  // ◎ VIP空座\npublic static final int VIP_SOLD  = 3;  // ⊕ VIP已售\nprivate static final double NORMAL_PRICE = 35.0;\nprivate static final double VIP_PRICE    = 55.0;\n\nprivate char getDisplayChar(int status) {\n    return switch (status) {\n        case EMPTY -> \'○\'; case SOLD -> \'●\';\n        case VIP_EMPTY -> \'◎\'; case VIP_SOLD -> \'⊕\';\n        default -> \'?\';\n    };\n}',
    warn: '⚠️ 易错：直接写魔法数字 if (seats[r][c] == 0)；加状态改多处',
    desc: '💡 实战：4个状态常量 + getDisplayChar() 实现状态→字符映射'
  },
  // ====== 第10页：知识点⑥ 边界检查与防御式编程 ======
  {
    title: '📖 知识点⑥：边界检查与防御式编程',
    h3: '在方法入口处校验参数合法性，防止非法输入导致数据损坏',
    text: '越界检查：row < 0 || row >= rows || col < 0 || col >= cols\n业务检查：重复选座（已售不可再选）、空座取消（空座不能取消）\n提示信息：友好提示用户具体错误原因',
    code: 'public boolean selectSeat(int row, int col) {\n    // 第一步：边界检查\n    if (!isValidSeat(row, col)) {\n        System.out.println("⚠️ 行列号越界，请重新输入！");\n        return false;\n    }\n    // 第二步：业务检查\n    if (seats[row][col] == SOLD || seats[row][col] == VIP_SOLD) {\n        System.out.println("⚠️ 该座位已售出，请选择其他座位！");\n        return false;\n    }\n    // 第三步：执行操作\n    // ...\n}',
    warn: '⚠️ 易错：只检查数组越界，没检查业务逻辑；错误提示不具体',
    desc: '💡 先判越界、再判业务、最后执行——三层防护'
  },
  // ====== 第11页：知识点⑦ Scanner 输入处理 ======
  {
    title: '📖 知识点⑦：Scanner 输入处理',
    h3: 'Java 提供的标准输入工具类，从控制台读取用户输入',
    text: '语法：Scanner scanner = new Scanner(System.in);\n读整数：scanner.nextInt() — 注意换行符残留\n安全处理：scanner.hasNextInt() 判断后再读取，防止非数字输入崩溃',
    code: '// 安全读取整数的封装方法\nprivate int readInt(String prompt) {\n    System.out.print(prompt);\n    while (true) {\n        if (scanner.hasNextInt()) {\n            return scanner.nextInt();\n        } else {\n            System.out.println("⚠️ 输入无效，请输入整数！");\n            scanner.next();           // 消耗非法输入\n            System.out.print(prompt); // 重新提示\n        }\n    }\n}',
    warn: '⚠️ 易错：nextInt()后不消耗换行→后续nextLine()读到空串；输入字母→InputMismatchException',
    desc: '💡 实战：TestSystem 的 readInt() 封装安全读取逻辑，程序永不崩溃'
  },
  // ====== 第12页：功能结构（树形图） ======
  {
    title: '📋 系统功能结构',
    text: '整个系统围绕 8 个核心功能展开，按模块划分为 4 大子系统：',
    diagram: 'tree',
    treeData: {
      name: '🎬 影院选座系统',
      children: [
        { name: '🎞 选座管理', desc: '显示/选座/取消/VIP', priority: 'high' },
        { name: '📊 数据统计', desc: '售出/上座率/收入', priority: 'mid' },
        { name: '🔗 智能推荐', desc: '连座推荐/最优位置', priority: 'mid' },
        { name: '⚙️ 系统管理', desc: '初始化/票价/退出', priority: 'high' }
      ]
    },
    features: [
      { name: '① 🎞 显示座位图', desc: '双重循环打印 8⨉12 矩阵，○●◎⊕ 4种状态，行号+列号坐标', priority: 'high', module: '选座管理' },
      { name: '② 💺 选座', desc: '边界检查→业务校验（是否已售）→标记已售→输出票价', priority: 'high', module: '选座管理' },
      { name: '③ 🔙 取消选座', desc: '边界检查→是否空座→恢复EMPTY/VIP_EMPTY', priority: 'high', module: '选座管理' },
      { name: '④ 📊 统计信息', desc: '嵌套循环统计售出数/空位数，计算上座率 + 预估收入', priority: 'mid', module: '数据统计' },
      { name: '⑤ 🔗 连座推荐', desc: '逐行扫描连续空座，滑动窗口算法', priority: 'mid', module: '智能推荐' },
      { name: '⑥ 👑 VIP区管理', desc: '第6~8行为VIP区，票价¥55，isVIP() 判断', priority: 'mid', module: '选座管理' },
      { name: '⑦ 💰 票价设置', desc: 'NORMAL_PRICE=¥35 / VIP_PRICE=¥55，getPrice()', priority: 'mid', module: '系统管理' },
      { name: '⑧ 🚪 系统退出', desc: 'scanner.close() + System.exit / return', priority: 'high', module: '系统管理' }
    ],
    highlight: '💡 P0功能（红色）必须完成，P1功能（黄色）为进阶'
  },
  // ====== 第13页：类设计（上）— UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'Cinema', type: 'business',
          fields: [
            { sig: '+static final int EMPTY', note: '空座位标记' },
            { sig: '+static final int SOLD', note: '已售标记' },
            { sig: '+static final int VIP_EMPTY', note: 'VIP空座' },
            { sig: '+static final int VIP_SOLD', note: 'VIP已售' },
            { sig: '-static final double NORMAL_PRICE', note: '普通票价' },
            { sig: '-static final double VIP_PRICE', note: 'VIP票价' },
            { sig: '-int[][] seats', note: '座位二维数组' },
            { sig: '-int rows, cols, vipStartRow', note: '行/列/VIP起始行' }
          ],
          methods: [
            { sig: '+Cinema(int,int,int)', note: '构造方法' },
            { sig: '+showSeatMap() void', note: '显示座位图' },
            { sig: '+selectSeat(int,int) boolean', note: '选择座位' },
            { sig: '+cancelSeat(int,int) boolean', note: '取消座位' },
            { sig: '+getStatistics() String', note: '统计信息' },
            { sig: '+suggestAdjacent(int) String', note: '推荐相邻座位' },
            { sig: '+isValidSeat(int,int) boolean', note: '验证座位' },
            { sig: '+isVIP(int,int) boolean', note: '判断VIP座位' },
            { sig: '+getPrice(int,int) double', note: '计算票价' },
            { sig: '+calculateRevenue() double', note: '计算总收入' },
            { sig: '+getDisplayChar(int) char', note: '座位显示字符' }
          ]
        },
        { name: 'TestSystem', type: 'client',
          fields: [
            { sig: '-Scanner scanner', note: '键盘输入' },
            { sig: '-Cinema cinema', note: '关联的影厅' }
          ],
          methods: [
            { sig: '+main(String[]) void', note: '程序入口' },
            { sig: '-showMenu() void', note: '显示操作菜单' },
            { sig: '-readInt(String) int', note: '读取整数输入' },
            { sig: '-handleSelectSeat() void', note: '→ 调 selectSeat()' },
            { sig: '-handleCancelSeat() void', note: '→ 调 cancelSeat()' },
            { sig: '-handleSuggestAdjacent() void', note: '→ 调 suggestAdjacent()' }
          ]
        }
      ],
      calls: [
        { from: 'handleSelectSeat()', to: 'selectSeat()', desc: '选择座位' },
        { from: 'handleCancelSeat()', to: 'cancelSeat()', desc: '取消座位' },
        { from: 'handleSuggestAdjacent()', to: 'suggestAdjacent()', desc: '推荐相邻座位' }
      ]
    },
    desc: 'Cinema 持有 int[][] seats 作为核心数据 → TestSystem 通过 Cinema 的公开方法操作'
  },
  // ====== 第14页：类设计（下）— 职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '职责', '关键成员'],
      rows: [
        ['Cinema', '业务层', '座位管理全部业务逻辑', 'int[][] seats + 10+ 个公开方法'],
        ['TestSystem', '表现层', '主菜单交互、输入验证', 'Scanner + switch + readInt()'],
        ['int[][] seats', '数据层', '存储 8⨉12 座位状态', '0=EMPTY / 1=SOLD / 2=VIP_EMPTY / 3=VIP_SOLD']
      ]
    },
    highlight: '💡 Cinema 持有 int[][] seats 作为核心数据容器，所有操作围绕该二维数组展开'
  },
  // ====== 第15页：实验步骤总览 ======
  {
    title: '📋 实验步骤总览',
    h3: '7 个阶段，180 分钟完成全流程编码与测试',
    steps: [
      { title: '需求分析', desc: '阅读背景、列出功能清单、明确技术约束', time: '15min' },
      { title: '类设计', desc: '设计 Cinema + TestSystem 核心类结构', time: '20min' },
      { title: 'Cinema 编码', desc: '常量→构造→座位显示→选座→取消→统计', time: '60min' },
      { title: '连座推荐', desc: '逐行扫描连续空座，滑动窗口算法实现', time: '20min' },
      { title: 'TestSystem 编码', desc: '主菜单循环、安全输入读取、调用 Cinema', time: '30min' },
      { title: '系统测试', desc: '对照 TC-01~TC-12 逐项验证', time: '15min' },
      { title: '进阶挑战', desc: '情侣座推荐 / 票价优惠 / 影厅自定义', time: '20min' }
    ]
  },
  // ====== 第16页：编码步骤① — 创建项目与类设计 ======
  {
    title: '💻 编码步骤①：创建项目与类设计',
    h3: '步骤1：创建项目（5min）— IDEA → New Project → 包 com.cinema',
    text: '类设计：两个核心类——Cinema（业务层）持有 int[][] seats 处理所有座位操作\nTestSystem（表现层）处理菜单循环与安全的用户输入',
    code: '实训4_影院选座系统/\n├── src/\n│   └── com/\n│       └── cinema/\n│           └── Cinema.java\n├── TestSystem.java\n└── 运行效果.txt',
    warn: '⚠️ Cinema 放 package com.cinema; 包内，TestSystem 放默认包下（无 package）',
    desc: '💡 Cinema 只关心数据与业务，TestSystem 只关心交互与输入——各司其职'
  },
  // ====== 第17页：编码步骤② — Cinema骨架（常量+属性+构造） ======
  {
    title: '💻 编码步骤②：Cinema 骨架',
    h3: '步骤2：Cinema 骨架（15min）— 常量定义 + 属性声明 + 构造方法初始化',
    text: '先定义 4 个座位状态常量 + 2 个票价常量，再声明二维数组 seats，最后在构造方法中初始化 VIP 区',
    code: 'public class Cinema {\n    public static final int EMPTY = 0, SOLD = 1;\n    public static final int VIP_EMPTY = 2, VIP_SOLD = 3;\n    private static final double NORMAL_PRICE = 35.0, VIP_PRICE = 55.0;\n    private int[][] seats;\n    private int rows, cols, vipStartRow;\n\n    public Cinema(int rows, int cols, int vipStartRow) {\n        this.rows = rows; this.cols = cols; this.vipStartRow = vipStartRow;\n        this.seats = new int[rows][cols];\n        for (int r = vipStartRow; r < rows; r++)\n            for (int c = 0; c < cols; c++)\n                seats[r][c] = VIP_EMPTY;\n    }\n}',
    warn: '⚠️ 务必先完成常量定义再写业务方法！魔法数字是扣分重灾区',
    desc: '💡 VIP 区（第6~8行）在构造时直接初始化为 VIP_EMPTY，普通区默认 EMPTY'
  },
  // ====== 第18页：编码步骤③ — 座位显示 + 选座 + 取消 ======
  {
    title: '💻 编码步骤③：座位显示 + 选座 + 取消',
    h3: '步骤3：业务方法实现（25min）— 双重循环遍历 + 边界校验 + 状态修改',
    text: 'showSeatMap() 用双重循环打印矩阵，selectSeat() 先判边界再判业务最后执行，cancelSeat() 恢复空座状态',
    code: 'public void showSeatMap() {\n    for (int c = 0; c < cols; c++)\n        System.out.printf("%2d ", c+1);\n    for (int r = 0; r < rows; r++) {\n        System.out.printf("第%2d行 ", r+1);\n        for (int c = 0; c < cols; c++)\n            System.out.print("  " + getDisplayChar(seats[r][c]));\n        System.out.println();\n    }\n}\n\npublic boolean selectSeat(int row, int col) {\n    if (!isValidSeat(row, col)) return false;\n    if (seats[row][col] == SOLD || seats[row][col] == VIP_SOLD) return false;\n    seats[row][col] = (isVIP(row, col)) ? VIP_SOLD : SOLD;\n    System.out.println("✅ 选座成功！票价：¥" + getPrice(row, col));\n    return true;\n}\n\npublic boolean cancelSeat(int row, int col) {\n    if (!isValidSeat(row, col)) return false;\n    if (seats[row][col] == EMPTY || seats[row][col] == VIP_EMPTY) return false;\n    seats[row][col] = (isVIP(row, col)) ? VIP_EMPTY : EMPTY;\n    System.out.println("✅ 取消成功！");\n    return true;\n}',
    warn: '⚠️ 三步检查顺序：先判越界 → 再判业务 → 最后执行修改',
    desc: '💡 三个方法形成了完整的 CRUD：选座（标记已售）、显示（读取）、取消（恢复空座）'
  },
  // ====== 第19页：编码步骤④ — 统计 + 连座推荐 ======
  {
    title: '💻 编码步骤④：统计信息 + 连座推荐',
    h3: '步骤4：统计与推荐（20min）— 遍历统计 + 滑动窗口连续空座扫描',
    text: 'getStatistics() 遍历全部座位统计已售/空余数，calculateRevenue() 按座位类型累加票价',
    code: 'public String getStatistics() {\n    int sold = 0, total = rows * cols;\n    for (int r = 0; r < rows; r++)\n        for (int c = 0; c < cols; c++)\n            if (seats[r][c] == SOLD || seats[r][c] == VIP_SOLD) sold++;\n    double rate = (double) sold / total * 100;\n    return "总座位: " + total + " | 已售: " + sold\n         + " | 空余: " + (total - sold)\n         + " | 上座率: " + String.format("%.1f", rate) + "%"\n         + " | 预估收入: ¥" + String.format("%.0f", calculateRevenue());\n}\n\npublic double calculateRevenue() {\n    double total = 0;\n    for (int r = 0; r < rows; r++)\n        for (int c = 0; c < cols; c++)\n            if (seats[r][c] == SOLD || seats[r][c] == VIP_SOLD)\n                total += getPrice(r, c);\n    return total;\n}',
    text2: 'suggestAdjacent() 逐行扫描连续空座，滑动窗口——最核心的算法挑战',
    code2: 'public String suggestAdjacent(int count) {\n    for (int r = 0; r < rows; r++) {\n        int consecutive = 0;\n        for (int c = 0; c < cols; c++) {\n            if (seats[r][c] == EMPTY || seats[r][c] == VIP_EMPTY) {\n                consecutive++;\n                if (consecutive >= count)\n                    return "第" + (r + 1) + "行 " + (c - count + 2) + "~" + (c + 1) + "列";\n            } else {\n                consecutive = 0;\n            }\n        }\n    }\n    return "⚠️ 无足够连续空座";\n}',
    warn: '⚠️ 统计时区分 SOLD 和 VIP_SOLD 两种已售状态；连座推荐注意计数重置时机',
    desc: '💡 连座推荐用"滑动窗口"思想：遍历中维护 consecutive 计数器，遇到已售重置为 0'
  },
  // ====== 第20页：编码步骤⑤ — TestSystem + 运行测试 ======
  {
    title: '💻 编码步骤⑤：TestSystem + 运行测试',
    h3: '步骤5：TestSystem 主菜单（30min）— 菜单循环 + readInt() 安全输入',
    text: 'main 方法创建 Cinema 实例，进入 while 循环：展示菜单 → 读选项 → switch 分发 → 调用 Cinema 方法',
    code: 'public class TestSystem {\n    private static Scanner scanner = new Scanner(System.in);\n    private static Cinema cinema;\n\n    public static void main(String[] args) {\n        cinema = new Cinema(8, 12, 5);\n        while (true) {\n            showMenu();\n            int choice = readInt("请选择操作（0-5）：");\n            switch (choice) {\n                case 0 -> { System.out.println("感谢使用！"); return; }\n                case 1 -> cinema.showSeatMap();\n                case 2 -> handleSelectSeat();\n                case 3 -> handleCancelSeat();\n                case 4 -> System.out.print(cinema.getStatistics());\n                case 5 -> handleSuggestAdjacent();\n                default -> System.out.println("⚠️ 无效选择，请输入 0-5！");\n            }\n        }\n    }\n\n    private static void showMenu() {\n        System.out.println("\\n===== 🎬 影院选座系统 =====\\n");\n        System.out.println("1. 显示座位图");\n        System.out.println("2. 选座");\n        System.out.println("3. 取消选座");\n        System.out.println("4. 统计信息");\n        System.out.println("5. 连座推荐");\n        System.out.println("0. 退出系统");\n        System.out.println("===========================");\n    }\n\n    private static int readInt(String prompt) {\n        System.out.print(prompt);\n        while (!scanner.hasNextInt()) {\n            System.out.println("⚠️ 输入无效，请输入整数！");\n            scanner.next();\n            System.out.print(prompt);\n        }\n        return scanner.nextInt();\n    }\n\n    private static void handleSelectSeat() { /* 读行列 → 调 cinema.selectSeat() */ }\n    private static void handleCancelSeat() { /* 读行列 → 调 cinema.cancelSeat() */ }\n    private static void handleSuggestAdjacent() { /* 读数 → 调 cinema.suggestAdjacent() */ }\n}',
    text2: '步骤6：运行与自测（15min）— 对照 TC-01~TC-12 逐项验证，程序不崩溃即可通过',
    highlight: '✅ 所有操作通过 Cinema 公开方法完成，TestSystem 不直接操作 seats 数组'
  },
  // ====== 第21页：测试要求 ======
  {
    title: '🧪 测试要求',
    table: {
      headers: ['用例ID', '测试名称', '类型', '预期结果'],
      rows: [
        ['TC-01', '系统启动与菜单', '🟢 集成', '显示欢迎语 + 6项主菜单'],
        ['TC-02', '显示座位图', '🔵 正常', '8⨉12矩阵，前5行○后3行◎'],
        ['TC-03', '选座（普通区）', '🔵 正常', '选座成功 ¥35，显示●'],
        ['TC-04', '选座（VIP区）', '🔵 正常', '选座成功 ¥55，显示⊕'],
        ['TC-05', '重复选座', '🟡 边界', '⚠️ 该座位已售出'],
        ['TC-06', '行列号越界', '🟡 边界', '⚠️ 行列号越界'],
        ['TC-07', '取消选座', '🔵 正常', '取消成功，恢复○'],
        ['TC-08', '空座取消', '🟡 边界', '⚠️ 该座位未被预订'],
        ['TC-09', '统计信息', '🔵 正常', '显示总座位/已售/上座率/收入'],
        ['TC-10', '连座推荐', '🔵 正常', '推荐位置：第X行 X~X列'],
        ['TC-11', '输入非数字', '🟡 边界', '⚠️ 输入无效，请输入整数！'],
        ['TC-12', '完整混合流程', '🟢 集成', '所有操作正确，数据一致']
      ]
    },
    highlight: '💡 通过标准：所有用例输出一致 + 程序不崩溃 + 座位状态数据一致'
  },
  // ====== 第22页：提交要求 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📅 截止时间: 当天 23:59',
      '📁 提交格式: 学号_姓名_实训4.docx 或 .pdf',
      '📄 提交内容: 仅提交实训报告（不用提交源码文件）',
      '',
      '📋 报告应包含:',
      '  ① 项目概述与需求分析',
      '  ② 类设计与UML类图',
      '  ③ 核心代码片段(Cinema的选座/取消选座/统计/连座推荐)',
      '  ④ 系统测试结果(测试用例表 + 运行截图)',
      '  ⑤ 运行结果截图(座位图、选座、取消、统计、推荐各至少一张)',
      '  ⑥ 实训总结与心得体会',
      '',
      '🏆 进阶挑战(选做,每完成一个加5分):',
      '  🔥 挑战1: 情侣座推荐(两座相连,靠中间优先)',
      '  🔥 挑战2: 票价优惠策略(工作日8折/周末原价)',
      '  🔥 挑战3: 影厅自定义(运行时输入行数列数)',
      '  🔥 挑战4: 文件IO持久化(保存/加载座位状态)'
    ],
    highlight: '💡 进阶挑战选做,每完成一个加5分,最多加20分'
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
  let html = '<ul class="steps">';
  stepsArr.forEach(s => {
    html += '<li><strong>' + escapeHtml(s.title) + '</strong> &nbsp; ' + escapeHtml(s.desc) + '<br><span style="color:rgba(255,255,255,.3);font-size:18px">⏱ ' + escapeHtml(s.time) + '</span></li>';
  });
  html += '</ul>';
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
  function renderNode(n) {
    var h = '<div class="tree-node">' + escapeHtml(n.name);
    if (n.desc) h += '<span class="tree-desc">' + escapeHtml(n.desc) + '</span>';
    if (n.children && n.children.length) {
      h += '<div class="tree-children">';
      n.children.forEach(function(c) { h += renderNode(c); });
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
    h += '<div class="uml-class' + typeCls + '" data-class="' + escapeHtml(cls.name) + '">';
    h += '<div class="uml-class-name">' + escapeHtml(cls.name) + '</div>';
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

  // Remove old SVG if any
  var oldSvg = slide.querySelector('.uml-lines');
  if (oldSvg) oldSvg.remove();

  // Create SVG dynamically with proper namespace
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'uml-lines');
  slide.appendChild(svg);

  // Helper: extract method name (strip modifiers, params, return type)
  function methodName(sig) {
    var m = sig.replace(/^[+-]\s*/, '').replace(/\s+\w+$/, '');
    m = m.replace(/\(.*\)/, '');
    return m.trim();
  }

  // Build method-name → class-name mapping
  var methodOwner = {};
  data.classes.forEach(function(cls) {
    if (!cls.methods) return;
    cls.methods.forEach(function(m) {
      var name = methodName(m.sig);
      methodOwner[name] = cls.name;
    });
  });

  // Group calls by (fromClass, toClass) to avoid duplicate arrows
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

  // Measure slide and diagram positions
  var sRect = slide.getBoundingClientRect();
  var sw = sRect.width, sh = sRect.height;
  if (sw < 10 || sh < 10) return;

  svg.setAttribute('viewBox', '0 0 ' + sw + ' ' + sh);
  svg.setAttribute('width', sw);
  svg.setAttribute('height', sh);

  // Arrowhead marker
  var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  svg.appendChild(defs);
  var marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
  marker.setAttribute('id', 'arr-' + slideIdx);
  marker.setAttribute('markerWidth', '10');
  marker.setAttribute('markerHeight', '8');
  marker.setAttribute('refX', '10');
  marker.setAttribute('refY', '4');
  marker.setAttribute('orient', 'auto');
  var mp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  mp.setAttribute('d', 'M0,0 L10,4 L0,8 Z');
  mp.setAttribute('fill', 'rgba(167,139,250,0.6)');
  marker.appendChild(mp);
  defs.appendChild(marker);

  pairs.forEach(function(p) {
    var fromEl = slide.querySelector('[data-class="' + p.from + '"]');
    var toEl = slide.querySelector('[data-class="' + p.to + '"]');
    if (!fromEl || !toEl) return;

    var fRect = fromEl.getBoundingClientRect();
    var tRect = toEl.getBoundingClientRect();

    // Coordinates relative to slide
    var fx = fRect.left - sRect.left, fy = fRect.top - sRect.top;
    var tx = tRect.left - sRect.left, ty = tRect.top - sRect.top;
    var fw = fRect.width, fh = fRect.height;
    var tw = tRect.width, th = tRect.height;

    // Right edge of source → left edge of target (since TestSystem is left, Cinema is right)
    var startX, startY, endX, endY;
    if (tx >= fx + fw) {
      startX = fx + fw; startY = fy + fh / 2;
      endX = tx; endY = ty + th / 2;
    } else if (fx >= tx + tw) {
      startX = fx; startY = fy + fh / 2;
      endX = tx + tw; endY = ty + th / 2;
    } else {
      startX = fx + fw / 2; startY = fy + fh;
      endX = tx + tw / 2; endY = ty;
    }

    // Control points for bezier curve
    var dx = endX - startX;
    var cp1x = startX + dx * 0.4;
    var cp1y = startY;
    var cp2x = endX - dx * 0.4;
    var cp2y = endY;

    // Draw path
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    var d = 'M' + startX + ',' + startY
          + ' C' + cp1x + ',' + cp1y + ' ' + cp2x + ',' + cp2y + ' ' + endX + ',' + endY;
    path.setAttribute('d', d);
    path.setAttribute('stroke', 'rgba(167,139,250,0.45)');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-dasharray', '5,4');
    path.setAttribute('fill', 'none');
    path.setAttribute('marker-end', 'url(#arr-' + slideIdx + ')');
    svg.appendChild(path);

    // Draw label at midpoint
    var midX = (startX + endX) / 2;
    var midY = (startY + endY) / 2 - 10;

    var frag = '';

    // Add label for each call on this pair
    p.calls.forEach(function(c, ci) {
      if (ci > 0) frag += ' / ';
      frag += escapeHtml(c.desc || c.from);
    });

    var text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', midX);
    text.setAttribute('y', midY);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('class', 'uml-line-label');
    var tn = document.createTextNode(frag);
    text.appendChild(tn);
    svg.appendChild(text);
  });
}

// Store ref to last-goTo timeout so we can cancel on rapid navigation
var _arrowTimer = null;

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

  // text / text2 / text3 / text4
  if (s.text) body += '<p>' + escapeHtml(s.text).replace(/\\n/g, '<br>') + '</p>';
  if (s.text2) body += '<p>' + escapeHtml(s.text2).replace(/\\n/g, '<br>') + '</p>';
  if (s.text3) body += '<p>' + escapeHtml(s.text3).replace(/\\n/g, '<br>') + '</p>';
  if (s.text4) body += '<p>' + escapeHtml(s.text4).replace(/\\n/g, '<br>') + '</p>';
  if (s.text5) body += '<p>' + escapeHtml(s.text5).replace(/\\n/g, '<br>') + '</p>';

  // h3/h4
  if (s.h3) body += '<h3>' + escapeHtml(s.h3).replace(/\\n/g, '<br>') + '</h3>';
  if (s.h4) body += '<h4>' + escapeHtml(s.h4).replace(/\\n/g, '<br>') + '</h4>';

  // table
  if (s.table) {
    body += '<table><tr>';
    s.table.headers.forEach(h => { body += '<th>' + escapeHtml(h) + '</th>'; });
    body += '</tr>';
    s.table.rows.forEach(row => {
      body += '<tr>';
      row.forEach(cell => { body += '<td>' + escapeHtml(cell) + '</td>'; });
      body += '</tr>';
    });
    body += '</table>';
  }

  // table2
  if (s.table2) {
    body += '<table><tr>';
    s.table2.headers.forEach(h => { body += '<th>' + escapeHtml(h) + '</th>'; });
    body += '</tr>';
    s.table2.rows.forEach(row => {
      body += '<tr>';
      row.forEach(cell => { body += '<td>' + escapeHtml(cell) + '</td>'; });
      body += '</tr>';
    });
    body += '</table>';
  }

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
  if (s.diagram === 'tree' && s.treeData) body = buildTree(s.treeData) + body;
  if (s.diagram === 'tree' && s.features) body = body + buildFeatures(s.features);
  if (s.diagram === 'uml' && s.umlData) { body = buildUML(s.umlData) + body; umlSlideData[idx] = s.umlData; }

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

// ============================================================
//  音频播放 & 字幕同步引擎（技能3）
// ============================================================
var audioEl = null;      // 当前 audio 元素
var subtitles = [];      // 当前页的字幕数据
var rafSubIdx = 0;       // 当前字幕索引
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
  rafSubIdx = -1;  // 用 -1 确保第一条字幕触发更新
  subtitles = (typeof slideSubtitles !== 'undefined' && slideSubtitles[pageNum - 1]) || [];

  // 立刻显示第一段字幕（不等待播放）
  var display = document.getElementById('subtitle-text');
  if (display) {
    if (subtitles.length > 0 && subtitles[0].lines) {
      display.innerHTML = subtitles[0].lines.map(function(l) {
        return '<span class="sub-line">' + l + '</span>';
      }).join('');
    } else {
      display.innerHTML = '';
    }
  }

  // 创建新 Audio
  audioEl = new Audio('voice4/slide_' + String(pageNum).padStart(2, '0') + '.mp3');
  audioEl.preload = 'metadata';
  audioEl.playbackRate = currentSpeed;

  // 更新按钮状态
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
}

// RAF 字幕同步
function updateSubtitles() {
  if (!audioEl || audioEl.paused) return;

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
        display.innerHTML = sub.lines.map(function(l) {
          return '<span class="sub-line">' + l + '</span>';
        }).join('');
      }
    }
  }

  requestAnimationFrame(updateSubtitles);
}

function togglePlay() {
  if (!audioEl) return;

  if (audioEl.paused) {
    audioEl.play().then(function() {
      isPlaying = true;
      var btn = document.getElementById('global-audio-btn');
      if (btn) { btn.textContent = '⏸ 讲解'; btn.classList.add('playing'); }
      requestAnimationFrame(updateSubtitles);
    }).catch(function(e) {
      console.warn('播放失败:', e);
    });
  } else {
    audioEl.pause();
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
