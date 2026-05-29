
// ============================================================
//  幻灯片数据 — 实训9：医院挂号系统（文件版）
//  共 19 页（覆盖4课时）
//  编码顺序建议：步骤1→2→3→4→5→6
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🏥 实训9：医院挂号系统（文件版）',
    subtitle: '基于文件IO与ArrayList的挂号管理系统',
    meta: '⏱ 240分钟 | 🎓 Java面向对象编程实训',
    tagline: '"让数据永久保存，让挂号不再排队"',
    badge: '🏥 实训项目9',
    type: 'cover'
  },

  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 用 File 类检查文件是否存在，获取文件信息',
      '✅ 用 Scanner 读取文本文件，解析 CSV 格式数据',
      '✅ 用 PrintWriter 追加模式写入文件，持久化保存数据',
      '✅ 用 try-catch / try-with-resources 处理文件异常',
      '✅ 用 ArrayList 存储和管理从文件读取的数据',
      '✅ 用增强for循环遍历集合，String.format格式化输出',
      '✅ 能独立完成控制台版医院挂号系统的编码与自测'
    ]
  },

  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    panels: [
      { icon: '🏥', title: '现实痛点', color: 'red',
        content: '某三甲医院挂号仍依赖<em>纸质登记+Excel表格</em>——医生排班更新不及时，患者记录难以追溯。每天<strong>几百号</strong>患者信息写在纸上，查一条记录得翻好几分钟，甚至可能<strong>丢失</strong>。2026年"智慧医疗"全面铺开，信息化改造迫在眉睫。'
      },
      { icon: '📊', title: '调研数据', color: 'yellow',
        points: [
          '日均挂号 <strong>800+</strong> 人次，手工登记效率极低，高峰期窗口排长队',
          '患者投诉中"挂号排队时间长、信息不透明"占 <strong>47%</strong>，满意度持续下降',
          '历史记录追溯困难，平均查找一条记录需 <strong>5 分钟</strong>，医患矛盾频发'
        ]
      },
      { icon: '☕', title: '你的角色', color: 'blue',
        content: '作为医院信息科<strong>初级Java开发工程师</strong>，被任命为试点项目开发者。使用 Java 文件 IO 技术（java.io 标准库，JDK内置无需安装），在 <strong>240 分钟</strong>内搭建控制台原型系统，实现 <strong>7 大核心功能</strong>（F01→F07），向信息科主任提交可运行的 Demo 程序。'
      },
      { icon: '🎯', title: '综合检验', color: 'purple',
        points: [
          '文件数据格式设计——如何规划 <code>doctors.txt</code> 和 <code>patients.txt</code> 的存储格式？',
          '异常处理习惯——文件不存在怎么办？数据格式错误如何容错？',
          '防御式编程思维——<strong>先检查文件是否存在再操作</strong>，这是 IO 编程的第一原则！'
        ]
      }
    ],
    highlight: '🌟 从控制台到文件存储——这是你迈向<strong>数据持久化</strong>的第一步！'
  },

  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['JDK 17+ (java.io)', '文件IO框架', 'java.io 包，内置无需安装'],
        ['File 类', '文件路径检测', '检查 doctors.txt 是否存在'],
        ['Scanner 读取', '文本文件读取', '按行读取 CSV 格式数据'],
        ['PrintWriter 写入', '文本文件写入', '追加模式保存挂号记录'],
        ['try-catch 异常处理', '防御式编程', '处理 FileNotFoundException / IOException'],
        ['ArrayList&lt;E&gt;', '集合管理', '存储从文件读取的医生列表'],
        ['String.format', '格式化输出', '表格对齐显示医生和挂号信息']
      ]
    },
    warn: '⚠️ 核心考点：文件IO读写 + ArrayList集合管理 + 异常处理 = 三合一综合运用'
  },

  // ====== 第5页：知识点① File类 ======
  {
    title: '📖 知识点①：File 类 🔖',
    h3: 'java.io.File — 文件和目录路径名的抽象表示',
    text: 'File 类四大用法：\n① 创建对象：File file = new File("doctors.txt");\n② 检查存在：file.exists() 返回 true/false\n③ 文件信息：getName() / getAbsolutePath() / length()\n④ 注意：File 对象不代表文件内容，只是路径名！',
    code: 'File file = new File("doctors.txt");\nif (!file.exists()) {\n    System.out.println("❌ 医生信息文件不存在");\n    return;\n}',
    warn: '⚠️ 避坑：new File("doctors.txt") 不会自动创建文件！需用 exists() 检查；路径写死 "C:\\data\\..." 是坏习惯，用相对路径',
    desc: '💡 防御式编程：先检查 exists()，再操作文件——这是 IO 编程的第一原则'
  },
  // ====== 第6页：知识点② Scanner读取文件 ======
  {
    title: '📖 知识点②：Scanner 读取文本文件 🔖',
    h3: 'Scanner 不仅可以读键盘，还可以读文本文件',
    text: '三个步骤：创建 → 逐行读取 → 关闭（或 try-with-resources 自动关闭）\n核心方法：hasNextLine() / nextLine() / split() / useDelimiter()\n本实训中 CSV 格式每行一条医生数据，逗号分隔',
    code: 'try (Scanner sc = new Scanner(new File("doctors.txt"))) {\n    while (sc.hasNextLine()) {\n        String line = sc.nextLine().trim();\n        if (line.isEmpty()) continue;  // 跳过空行\n        String[] parts = line.split(",");\n        Doctor d = new Doctor(parts[0], parts[1], parts[2],\n                Boolean.parseBoolean(parts[3]));\n        doctors.add(d);\n    }\n} catch (FileNotFoundException e) {\n    System.out.println("❌ 文件不存在：" + e.getMessage());\n}',
    warn: '⚠️ 忘记 trim() → 首尾空格导致解析失败；split(",") 假设数据中不含逗号',
    desc: '💡 读取文件后必须关闭！try-with-resources 是 JDK 7+ 的最佳实践'
  },
  // ====== 第7页：知识点③ PrintWriter写入 ======
  {
    title: '📖 知识点③：PrintWriter 写入文本文件 🔖',
    h3: '字符输出流——将格式化的文本数据写入文件',
    text: '两种模式：\n① 覆盖写入：new PrintWriter("patients.txt") — 会清空原有内容\n② 追加写入：new PrintWriter(new FileWriter("patients.txt", true)) — 追加到文件末尾\n关键方法：println() 写入一行 / flush() 强制刷新到磁盘 / close() 关闭',
    code: '// 追加模式写入\nString regId = String.format("R%06d", nextRegId);  // R000001\nPatient p = new Patient(regId, name, gender, phone, doctorId, docName, dept);\n\ntry (PrintWriter pw = new PrintWriter(new FileWriter("patients.txt", true))) {\n    pw.println(p.toString());   // 调用 Patient 的 toString()\n    pw.flush();                 // 强制写入磁盘\n    System.out.println("🎫 挂号成功！编号：" + regId);\n    return regId;\n} catch (IOException e) {\n    System.out.println("❌ 写入失败：" + e.getMessage());\n    return null;\n}',
    warn: '⚠️ 三大易错：① 忘记 true → 覆盖写入丢失历史！② 忘记 flush() → 崩溃时数据丢失！③ new PrintWriter("a.txt") 不带 true → 不会追加！',
    desc: '💡 关联 F04 患者挂号核心功能——追加模式是保存多条记录的关键'
  },
  // ====== 第8页：知识点④ try-catch + try-with-resources ======
  {
    title: '📖 知识点④：异常处理 + try-with-resources 🔖',
    h3: '文件IO的异常是受检异常，编译器强制处理！',
    text: 'FileNotFoundException：文件不存在时抛出（读取操作）\nIOException：写入失败（磁盘满/权限不足）时抛出\n防御式编程：先 file.exists() 检查，减少异常发生\n\n✨ try-with-resources（JDK 7+）：自动调用 close()，无需 finally 手动关闭',
    code: '// 传统写法 — 又长又容易忘\nScanner sc = null;\ntry {\n    sc = new Scanner(new File("doctors.txt"));\n    // ...\n} finally {\n    if (sc != null) sc.close();\n}\n\n// try-with-resources — 简洁又安全\ntry (Scanner sc = new Scanner(new File("doctors.txt"))) {\n    // ... 无需手动关闭\n}\n// 自动调用 sc.close()',
    warn: '⚠️ 空 catch 块 = 异常被吃掉了！至少打印 e.getMessage()；区分具体异常类型，不要只 catch Exception',
    desc: '💡 try-with-resources 管理多个资源：try (Scanner s = ...; PrintWriter p = ...) { }'
  },
  // ====== 第9页：知识点⑤ ArrayList + 增强for ======
  {
    title: '📖 知识点⑤：ArrayList&lt;E&gt; + 增强for循环 🔖',
    h3: '动态数组 —— 自动扩容，存储对象集合',
    text: 'ArrayList 核心：\n① 声明：ArrayList&lt;Doctor&gt; doctors = new ArrayList&lt;&gt;();\n② 添加：doctors.add(doctor);\n③ 遍历：增强for循环 for (Doctor d : doctors) { }\n④ 查找：遍历 + equals() 按条件匹配\n\n增强for语法：for (元素类型 变量名 : 集合/数组) { }',
    code: '// 遍历 ArrayList 筛选内科医生\nArrayList<Doctor> result = new ArrayList<>();\nfor (Doctor d : doctors) {\n    if (d.getDepartment().equals("内科")) {\n        result.add(d);\n    }\n}\n\n// 遍历去重 — 显示所有科室\nArrayList<String> depts = new ArrayList<>();\nfor (Doctor d : doctors) {\n    if (!depts.contains(d.getDepartment())) {\n        depts.add(d.getDepartment());\n    }\n}',
    warn: '⚠️ 增强for中不能通过集合的 remove() 修改结构 → ConcurrentModificationException；遍历前先判空',
    desc: '💡 ArrayList 是连接"文件数据"和"内存操作"的桥梁——文件→集合→业务逻辑'
  },
  // ====== 第10页：知识点⑥ String.format + 格式化 ======
  {
    title: '📖 知识点⑥：String.format 格式化输出 🔖',
    h3: '用格式化字符串控制输出对齐和精度',
    text: '格式说明符：\n%s 字符串 | %d 整数 | %f 浮点数\n%-10s 左对齐宽度10 | %10s 右对齐宽度10\n%n 换行符（跨平台）\n\n本实训中用 String.format 绘制表格，显示医生列表和挂号记录',
    code: '// Doctor 的 formatDisplay — 控制台表格行\npublic String formatDisplay() {\n    String status = isAvailable ? "✅ 出诊" : "❌ 休息";\n    return String.format("| %-4s | %-8s | %-10s | %-6s |",\n            id, name, department, status);\n}\n\n// Patient 的 formatDisplay — 更宽的表格\npublic String formatDisplay() {\n    return String.format("| %-9s | %-6s | %-2s | %-11s | %-8s | %-6s | %s |",\n            regId, name, gender, phone, department, doctorName, regTime);\n}',
    warn: '⚠️ 中文全角字符占 2 个字符宽度，但 format 按 1 计算，中文字符可能对不齐——用适当宽度调整',
    desc: '💡 String.format 是控制台 UI 的利器，表格输出让程序看起来更专业！'
  },
  // ====== 第11页：功能结构（树形图） ======
  {
    title: '📋 系统功能结构',
    text: '整个程序围绕 7 个核心功能展开，分为 3 个模块：',
    diagram: 'tree',
    treeData: {
      name: '🏥 医院挂号系统',
      children: [
        { name: '🔵 信息查询模块',
          children: [
            { name: 'F01 查看医生列表', desc: '读取doctors.txt', priority: 'high' },
            { name: 'F02 按科室筛选', desc: '遍历ArrayList', priority: 'mid' },
            { name: 'F03 医生详情', desc: '按编号查找', priority: 'mid' },
            { name: 'F06 所有科室', desc: '遍历去重', priority: 'green' }
          ]
        },
        { name: '🟡 挂号管理模块',
          children: [
            { name: 'F04 患者挂号', desc: '追加写入patients.txt', priority: 'high' },
            { name: 'F05 查看记录', desc: '读取patients.txt', priority: 'high' }
          ]
        },
        { name: '🟢 系统管理模块',
          children: [
            { name: 'F07 退出系统', desc: 'System.exit(0)', priority: 'high' }
          ]
        }
      ]
    },
    features: [
      { name: '① 📋 查看医生列表', desc: '从 doctors.txt 读取所有医生，表格显示编号/姓名/科室/出诊状态', priority: 'high' },
      { name: '② 🔬 按科室筛选医生', desc: '输入科室名，遍历 ArrayList 用 equals() 匹配筛选', priority: 'mid' },
      { name: '③ 👨‍⚕️ 查看医生详情', desc: '输入医生编号，查找并显示完整信息框', priority: 'mid' },
      { name: '④ 🎫 患者挂号（核心）', desc: '输入患者信息→选科室→选医生→验证→追加写入patients.txt', priority: 'high' },
      { name: '⑤ 📋 查看挂号记录', desc: '读取 patients.txt，格式化显示所有挂号记录', priority: 'high' },
      { name: '⑥ 🌐 查看所有科室', desc: '遍历医生列表，去重显示所有科室名称', priority: 'green' },
      { name: '⑦ 🚪 退出系统', desc: 'System.exit(0) 安全退出', priority: 'high' }
    ],
    highlight: '🔴 高优先级（P0）必须完成 | 🟡 中优先级（P1）推荐完成 | 🟢 低优先级（P2）锦上添花'
  },
  // ====== 第12页：类设计（上）— UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'Doctor', type: 'entity',
          fields: [
            { sig: '-String id', note: '医生编号' },
            { sig: '-String name', note: '姓名' },
            { sig: '-String department', note: '科室' },
            { sig: '-boolean isAvailable', note: '出诊状态' }
          ],
          methods: [
            { sig: '+Doctor(id,name,dept,avail)', note: '全参构造' },
            { sig: '+toString() String', note: 'CSV格式' },
            { sig: '+formatDisplay() String', note: '表格显示' },
            { sig: '+gettersAndSetters()', note: '封装访问' }
          ]
        },
        { name: 'Patient', type: 'entity',
          fields: [
            { sig: '-String regId', note: '挂号编号' },
            { sig: '-String name', note: '患者姓名' },
            { sig: '-String gender', note: '性别' },
            { sig: '-String phone', note: '联系电话' },
            { sig: '-String doctorId', note: '医生编号' },
            { sig: '-String department', note: '科室' },
            { sig: '-String regTime', note: '挂号时间' }
          ],
          methods: [
            { sig: '+Patient(String,String,String,String,String,String)', note: '新建挂号(自动生成regTime)' },
            { sig: '+Patient(String,String,String,String,String,String,String)', note: '读取恢复(含regTime)' },
            { sig: '+toString() String', note: 'CSV格式' },
            { sig: '+formatDisplay() String', note: '表格显示' }
          ]
        },
        { name: 'HospitalSystem', type: 'business',
          fields: [
            { sig: '-ArrayList doctors', note: '医生集合' },
            { sig: '-ArrayList records', note: '挂号记录' },
            { sig: '-String DOCTOR_FILE', note: 'doctors.txt' },
            { sig: '-String PATIENT_FILE', note: 'patients.txt' }
          ],
          methods: [
            { sig: '+loadDoctors() void', note: '文件→集合' },
            { sig: '+showAllDoctors() void', note: 'F01' },
            { sig: '+registerPatient(Patient) int', note: 'F04 核心逻辑' },
            { sig: '+showAllRecords() void', note: 'F05' },
            { sig: '+savePatients() void', note: '集合→文件' }
          ]
        },
        { name: 'TestSystem', type: 'client',
          fields: [
            { sig: '-Scanner sc', note: '键盘输入' },
            { sig: '-HospitalSystem hs', note: '业务系统' }
          ],
          methods: [
            { sig: '+main(String[]) void', note: '程序入口' },
            { sig: '+run() void', note: '主循环' },
            { sig: '+printMenu() void', note: '显示菜单' },
            { sig: '+handleRegister() void', note: 'F04处理' },
            { sig: '+handleShowDoctors() void', note: 'F01处理' }
          ]
        },
        { name: 'BufferedReader', type: 'interface',
          stereotype: '<<java.io>>',
          fields: [],
          methods: [
            { sig: '+BufferedReader(Reader in)', note: '包装字符流' },
            { sig: '+readLine() String', note: '读取一行' },
            { sig: '+close() void', note: '关闭流' }
          ]
        },
        { name: 'PrintWriter', type: 'interface',
          stereotype: '<<java.io>>',
          fields: [],
          methods: [
            { sig: '+PrintWriter(Writer out)', note: '包装字符流' },
            { sig: '+println(String) void', note: '写入一行' },
            { sig: '+close() void', note: '关闭流' }
          ]
        },
        { name: 'Scanner', type: 'interface',
          stereotype: '<<java.io>>',
          fields: [],
          methods: [
            { sig: '+Scanner(InputStream in)', note: '键盘输入' },
            { sig: '+nextLine() String', note: '读取一行' },
            { sig: '+nextInt() int', note: '读取整数' }
          ]
        }
      ],
      calls: [
        { from: 'TestSystem', to: 'HospitalSystem', desc: '调用(三层架构)' },
        { from: 'TestSystem', to: 'Scanner', desc: '读取输入' },
        { from: 'HospitalSystem', to: 'Doctor', desc: '聚合(ArrayList)' },
        { from: 'HospitalSystem', to: 'Patient', desc: '依赖(创建对象)' },
        { from: 'HospitalSystem', to: 'BufferedReader', desc: '读取文件' },
        { from: 'HospitalSystem', to: 'PrintWriter', desc: '写入文件' }
      ]
    },
    desc: '🖥️ TestSystem(表现层) → 🧠 HospitalSystem(业务层) → 💾 Doctor/Patient(数据层)'
  },
  // ====== 第13页：类设计（下）— 职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '分层', '职责', '核心方法', '一句话记忆'],
      rows: [
        ['Doctor', '💾 数据层', '封装医生信息', 'toString/formatDisplay', '"医生的工牌"'],
        ['Patient', '💾 数据层', '封装挂号患者信息', 'toString/formatDisplay', '"挂号单"'],
        ['HospitalSystem', '🧠 业务层', '文件IO+业务逻辑', 'loadDoctors/registerPatient/showAllRecords', '"信息科系统"'],
        ['TestSystem', '🖥️ 表现层', '控制台菜单交互', 'main/run/printMenu/handleRegister', '"挂号窗口"']
      ]
    },
    highlight: '💡 数据流向：文件 → ArrayList(内存) → 业务处理 → 写入文件(持久化)'
  },
  // ====== 第14页：实验流程（6步总览） ======
  {
    title: '🗺 实训流程（6步）',
    text: '教学流程：背景引入 → 设计讲解 → 理论精讲 → 编码实操 → 验证测试 → 总结提交',
    steps: [
      { title: '① 需求分析与功能概览', desc: '项目背景故事（医院挂号痛点）→ 角色定位 → F01~F07功能总览，让学生知道"做什么"', time: '10min' },
      { title: '② 系统设计与类图', desc: 'UML类图讲解：Doctor/Patient实体 → HospitalSystem业务 → 三层架构 + 类职责说明', time: '15min' },
      { title: '③ 核心知识点精讲', desc: 'ArrayList集合管理、文件IO(FileReader/BufferedReader)、SimpleDateFormat日期格式化、equals比较', time: '20min' },
      { title: '④ 编码实现（自底向上）', desc: '实体类 → HospitalSystem业务层 → TestSystem界面层，逐层构建，每层验证再往下', time: '85min' },
      { title: '⑤ 运行验证与测试', desc: 'F01-F07全部功能演示 + 边界测试(重复挂号/无效科室) + 文件持久化读写入验证', time: '15min' },
      { title: '⑥ 总结报告与提交', desc: '项目概述 → UML类图 → 核心代码 → 运行截图(至少4功能) → 文件截图 → 心得体会', time: '课后' }
    ],
    highlight: '⏱ 总计：145min | 编码步骤详见后续页面（步骤④拆分为4页详解）'
  },
  // ====== 第15页：编码步骤① — 项目创建 + Doctor.java ======
  {
    title: '💻 编码步骤①：项目创建 + Doctor.java',
    h3: '步骤1：创建项目与包（10min）',
    text: 'IDEA → New Project → HospitalSystem_实训9 → 选择 Java（非Maven）→ JDK 17+\n创建包：src/entity, src/service\n创建数据文件：项目根目录下 doctors.txt（10条数据）\n\n数据格式：每行一个医生，逗号分隔4字段，无表头',
    code: '// 项目结构\n// HospitalSystem_实训9/\n// ├── src/\n// │   ├── entity/        ← Doctor.java, Patient.java\n// │   └── service/       ← HospitalSystem.java\n// ├── TestSystem.java    ← 默认包\n// ├── doctors.txt        ← 手工创建\n// └── patients.txt       ← 程序自动生成\n\n// 数据内容 doctors.txt（10条）\nD001,李明,内科,true\nD002,张芳,儿科,true\nD003,王伟,外科,false\nD004,赵敏,妇产科,true\nD005,陈强,内科,true\nD006,刘丽,儿科,true\nD007,周杰,外科,true\nD008,吴婷,眼科,false\nD009,孙浩,口腔科,true\nD010,林红,妇产科,false',
    warn: '⚠️ 文件必须 UTF-8 编码！每个字段不含逗号！出诊状态 true=出诊中 false=休息中',
    desc: '💡 true/false 的状态设计很简洁——布尔值直接映射到"是/否"的判断场景'
  },
  // ====== 第16页：编码步骤② — Patient.java ======
  {
    title: '💻 编码步骤②：Patient.java 实体类',
    h3: '步骤2：Patient.java（15min）— 包含自动生成挂号时间',
    text: '与 Doctor 类似但有两大亮点：\n① 双构造方法 — 新建时自动生成时间(全参构造)，读取文件时传入时间\n② LocalDateTime.now() 自动获取当前系统时间\n③ regId 自动命名为 R000001 格式\n\ntoString() 输出 CSV 格式，formatDisplay() 输出表格格式',
    code: 'package entity;\n\nimport java.time.LocalDateTime;\nimport java.time.format.DateTimeFormatter;\n\npublic class Patient {\n    private String regId;       // 挂号编号 R000001\n    private String name;        // 患者姓名\n    private String gender;      // 性别\n    private String phone;       // 电话\n    private String doctorId;    // 医生编号\n    private String doctorName;  // 医生姓名\n    private String department;  // 科室\n    private String regTime;     // 挂号时间\n\n    // 全参构造（自动生成时间）\n    public Patient(String regId, String name, String gender, String phone,\n                   String doctorId, String doctorName, String department) {\n        this.regId = regId; this.name = name; this.gender = gender;\n        this.phone = phone; this.doctorId = doctorId;\n        this.doctorName = doctorName; this.department = department;\n        // 自动生成当前时间\n        this.regTime = LocalDateTime.now()\n            .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));\n    }\n\n    // 带时间的构造（从文件读取时用）\n    public Patient(String regId, String name, String gender, String phone,\n                   String doctorId, String doctorName,\n                   String department, String regTime) {\n        // 直接赋值，不重新生成时间\n        ...\n    }\n\n    @Override\n    public String toString() {\n        return regId + "," + name + "," + gender + "," + phone + ","\n            + doctorId + "," + doctorName + "," + department + "," + regTime;\n    }\n}',
    warn: '⚠️ 两个构造方法用途不同：新建用无time构造（自动生成），读取用带time构造（保持原始时间）',
    desc: '💡 LocalDateTime + DateTimeFormatter 是 JDK 8+ 日期时间操作的标准方案'
  },
  // ====== 第17页：编码步骤③ — HospitalSystem.java 核心 ======
  {
    title: '💻 编码步骤③：HospitalSystem.java — 核心业务',
    h3: '步骤3：HospitalSystem.java（50min）— 整个系统的"心脏"',
    text: '核心方法群：\n• loadDoctors() — 防御式检查 → try-with-resources → 解析CSV → 存入ArrayList\n• showAllDoctors() — 判空 → 打印表格 (┌──┬──┐)\n• registerPatient() — 自动编号 → 创建Patient → 追加写入 → flush()\n• showAllRecords() — 读取patients.txt → 格式化表格显示',
    code: '// ===== loadDoctors() — 文件读入ArrayList =====\npublic void loadDoctors() {\n    doctors.clear();\n    File file = new File(DOCTOR_FILE);\n    if (!file.exists()) {                    // 防御式检查\n        System.out.println("❌ 医生信息文件不存在");\n        return;\n    }\n    try (Scanner sc = new Scanner(file)) {   // try-with-resources\n        while (sc.hasNextLine()) {\n            String line = sc.nextLine().trim();\n            if (line.isEmpty()) continue;    // 跳过空行\n            String[] parts = line.split(",");\n            Doctor d = new Doctor(parts[0], parts[1], parts[2],\n                    Boolean.parseBoolean(parts[3]));\n            doctors.add(d);\n        }\n    } catch (FileNotFoundException e) {\n        System.out.println("❌ 无法读取医生文件");\n    }\n}',
    code2: '// ===== registerPatient() — 核心挂号 =====\npublic String registerPatient(Patient patient) {\n    // 自动生成挂号编号\n    String regId = String.format("R%06d", nextRegId);\n    nextRegId++;\n\n    // 创建带时间的 Patient 对象\n    Patient p = new Patient(regId, patient.getName(), patient.getGender(),\n            patient.getPhone(), patient.getDoctorId(),\n            patient.getDoctorName(), patient.getDepartment());\n\n    // 追加写入文件\n    try (PrintWriter pw = new PrintWriter(\n            new FileWriter(PATIENT_FILE, true))) {  // true = 追加模式\n        pw.println(p.toString());\n        pw.flush();  // 强制写入磁盘\n        System.out.println("🎫 挂号成功！编号：" + regId);\n        return regId;\n    } catch (IOException e) {\n        System.out.println("❌ 写入失败：" + e.getMessage());\n        return null;\n    }\n}',
    warn: '⚠️ loadDoctors 三道防线：trim()去空格 / 空行跳过 / 字段不足跳过；registerPatient 的追加模式 true 不能忘！',
    desc: '💡 TestSystem.handleRegister() 还有三层验证：姓名非空 / 医生存在 / 医生出诊'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '🧪 测试要求（共 12 个用例）',
    table: {
      headers: ['用例ID', '名称', '类型', '测试步骤', '预期结果'],
      rows: [
        ['TC01', '查看医生列表', '🔵 正常', '选菜单1，文件存在', '显示10位医生表格'],
        ['TC02', '列表文件缺失', '🔴 异常', '删除doctors.txt，选菜单1', '"❌ 医生信息文件不存在"'],
        ['TC03', '按科室筛选', '🔵 正常', '选菜单2，输入"内科"', '显示内科2位医生'],
        ['TC04', '筛选不存在科室', '🟡 边界', '选菜单2，输入"骨科"', '"未找到"提示'],
        ['TC05', '查看医生详情', '🔵 正常', '选菜单3，输入"D001"', '显示李明完整信息'],
        ['TC06', '详情(不存在)', '🟡 边界', '选菜单3，输入"D999"', '"未找到编号"提示'],
        ['TC07', '挂号正常流程', '🔵 正常', '内科→D001→张三', '"挂号成功" + R000001'],
        ['TC08', '挂号医生休息', '⛔ 业务', '外科→D003(休息)', '"医生休息中"'],
        ['TC09', '挂号姓名为空', '⛔ 业务', '直接回车', '"患者姓名不能为空"'],
        ['TC10', '查看挂号记录', '🔵 正常', '挂号后选菜单5', '显示挂号记录'],
        ['TC11', '记录(空文件)', '🟡 边界', '删patients.txt选菜单5', '"暂无挂号记录"'],
        ['TC12', '查看所有科室', '🔵 正常', '选菜单6', '显示6个不重复科室']
      ]
    },
    warn: '⚠️ TC02/TC08/TC09 最易出错！异常处理和业务验证是区分优秀与及格的分水岭',
    desc: '💡 通过标准：P0功能(F01/F04/F05/F07)全部通过 + P1功能(F02/F03)基本通过 + 异常处理正确'
  },
  // ====== 第19页：提交要求 + 进阶挑战 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📁 源文件：Doctor.java / Patient.java / HospitalSystem.java / TestSystem.java + doctors.txt',
      '📦 压缩包命名：{学号}_{姓名}_实训9.zip',
      '📄 实训报告：项目概述 → UML类图 → 核心代码 → 运行截图(至少4功能) → 文件截图 → 心得体会',
      '⏰ 截止时间：当天 23:59，提交至职教云',
      '🏆 ⭐ 挑战1.1 修改挂号记录：读取全部→修改→覆盖重写文件',
      '🏆 ⭐ 挑战1.2 取消挂号：标记"已取消"，显示时过滤',
      '🏆 ⭐⭐ 挑战2.1 分页显示：超10条时每页10条翻页显示',
      '🏆 ⭐⭐⭐ 挑战3.3 对接Swing：JFrame+JTable替换控制台菜单（对接实训8）'
    ],
    highlight: '💡 进阶挑战选做，每完成一个加 5 分！挑战3.3 最具技术含量，推荐优秀同学尝试'
  }
];

// ============================================================
//  escapeHtml / safeHtml — 防止 XSS
// ============================================================
function escapeHtml(str) {
  if (typeof str !== 'string') return String(str);
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
// 允许保留 <strong> <em> <code> 标签，其余标签转义
function safeHtml(str) {
  if (typeof str !== 'string') return String(str);
  // 先对标签做标记保护
  var tokens = [];
  var preserved = str.replace(/<(strong|em|code|\/strong|\/em|\/code)>/gi, function(m) {
    tokens.push(m);
    return '\x00TOKEN' + (tokens.length - 1) + '\x00';
  });
  // 转义
  var escaped = escapeHtml(preserved);
  // 恢复安全标签
  return escaped.replace(/\x00TOKEN(\d+)\x00/g, function(_, idx) {
    return tokens[parseInt(idx, 10)];
  });
}

// ============================================================
//  hl() — Java 代码语法高亮
//  注意：字符串正则必须放在最前面！（详见技能2 7.10节）
// ============================================================
function hl(code) {
  if (typeof code !== 'string') return '';
  var escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // ① 字符串/字符（优先，防止匹配后面注入的属性值）
  escaped = escaped.replace(/"([^"]*)"/g, '<span data-hl="str">"$1"</span>');
  escaped = escaped.replace(/'([^']*)'/g, '<span data-hl="str">\'$1\'</span>');
  // ② 注释（// 单行）
  escaped = escaped.replace(/(\/\/.*)/g, '<span data-hl="cm">$1</span>');
  // ③ 数字
  escaped = escaped.replace(/\b(\d+\.?\d*)\b/g, '<span data-hl="num">$1</span>');
  // ④ 关键字
  var keywords = 'abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|return|short|static|strictfp|super|switch|synchronized|this|throw|throws|transient|try|void|volatile|while|true|false|null';
  escaped = escaped.replace(new RegExp('\\b(' + keywords + ')\\b', 'g'), '<span data-hl="kw">$1</span>');
  // ⑤ 类型
  var types = 'String|System|Scanner|PrintWriter|FileWriter|FileReader|BufferedReader|File|FileNotFoundException|IOException|Exception|RuntimeException|NumberFormatException|ArrayList|List|Iterator|Arrays|Collections|Math|StringBuilder|StringBuffer|Object|Doctor|Patient|HospitalSystem|TestSystem|LocalDateTime|DateTimeFormatter|Boolean|Integer|Double|Float|Long';
  escaped = escaped.replace(new RegExp('\\b(' + types + ')\\b', 'g'), '<span data-hl="tp">$1</span>');
  // ⑥ 注解 @Override
  escaped = escaped.replace(/@(\w+)/g, '<span data-hl="fn">@$1</span>');
  // ⑦ 方法调用（xxx( 中的 xxx）
  escaped = escaped.replace(/\b([a-z_]\w*)\s*\(/g, '<span data-hl="fn">$1</span>(');
  // ⑧ 运算符（用占位符保护已有HTML标签）
  var _spans = [];
  var _clean = escaped.replace(/<span[^>]*>|<\/span>/g, function(m) {
    _spans.push(m);
    return '\x00SP' + (_spans.length - 1) + '\x00';
  });
  _clean = _clean.replace(/([+\-*/%=!]+)/g, '<span data-hl="op">$1</span>');
  escaped = _clean.replace(/\x00SP(\d+)\x00/g, function(_, i) {
    return _spans[+i];
  });
  return escaped;
}

// ============================================================
//  buildCode — 渲染代码块（行号 + 高亮）
// ============================================================
function buildCode(code) {
  var lines = code.split('\n');
  var html = '<div data-hl="code-block">';
  for (var i = 0; i < lines.length; i++) {
    html += '<div data-hl="cl">' +
      '<span data-hl="ln">' + (i + 1) + '</span>' +
      '<span data-hl="lc">' + hl(lines[i]) + '</span>' +
      '</div>';
  }
  html += '</div>';
  return html;
}

// ============================================================
//  buildTree — 渲染功能树形图
// ============================================================
function buildTree(data) {
  var html = '<div class="d-tree">' +
    '<div class="root">' + escapeHtml(data.name) + '</div>' +
    '<div class="branches">';
  (data.children || []).forEach(function(child) {
    if (child.children) {
      // 有子节点 — 渲染分支
      html += '<div class="branch">';
      var pClass = child.priority === 'high' ? 'p-high' : (child.priority === 'mid' ? 'p-mid' : 'p-green');
      html += '<div class="node ' + pClass + '">' +
        '<span class="fn">' + escapeHtml(child.name) + '</span>' +
        (child.desc ? '<span class="d">' + escapeHtml(child.desc) + '</span>' : '') +
        '</div>';
      html += '<div class="branch-children">';
      (child.children || []).forEach(function(sub) {
        var sp = sub.priority === 'high' ? 'p-high' : (sub.priority === 'mid' ? 'p-mid' : 'p-green');
        html += '<div class="branch-child ' + sp + '">' +
          '<span class="fn">' + escapeHtml(sub.name) + '</span>' +
          (sub.desc ? '<span class="d">' + escapeHtml(sub.desc) + '</span>' : '') +
          '</div>';
      });
      html += '</div></div>';
    } else {
      // 无子节点 — 叶子节点
      var pClass = child.priority === 'high' ? 'p-high' : (child.priority === 'mid' ? 'p-mid' : 'p-green');
      html += '<div class="branch"><div class="node ' + pClass + '">' +
        '<span class="fn">' + escapeHtml(child.name) + '</span>' +
        (child.desc ? '<span class="d">' + escapeHtml(child.desc) + '</span>' : '') +
        '</div></div>';
    }
  });
  html += '</div></div>';
  return html;
}

// ============================================================
//  buildFeatures — 渲染功能特性列表
// ============================================================
function buildFeatures(features) {
  var html = '<div class="feature-list">';
  (features || []).forEach(function(f) {
    var pClass = f.priority === 'high' ? 'f-high' : (f.priority === 'mid' ? 'f-mid' : 'f-low');
    html += '<div class="feature-item ' + pClass + '">' +
      '<span class="fn">' + escapeHtml(f.name) + '</span>' +
      '<span class="d">' + escapeHtml(f.desc) + '</span>' +
      '</div>';
  });
  html += '</div>';
  return html;
}

// ============================================================
//  buildSteps — 渲染步骤列表
// ============================================================
function buildSteps(steps) {
  var html = '<div class="steps">';
  (steps || []).forEach(function(s) {
    html += '<div class="step-item">' +
      '<div class="s-time">' + escapeHtml(s.time || '') + '</div>' +
      '<div class="s-body">' +
      '<div class="s-title">' + escapeHtml(s.title) + '</div>' +
      '<div class="s-desc">' + escapeHtml(s.desc) + '</div>' +
      '</div></div>';
  });
  html += '</div>';
  return html;
}

// ============================================================
//  buildUMLMermaidText — 从数据生成 Mermaid classDiagram 文本
// ============================================================
function buildUMLMermaidText(data) {
  if (!data || !data.classes) return '';
  var lines = ['classDiagram'];
  data.classes.forEach(function(cls) {
    lines.push('    class ' + cls.name + ' {');
    if (cls.stereotype) {
      lines.push('        <<' + cls.stereotype.replace(/<</g, '').replace(/>>/g, '').trim() + '>>');
    }
    // 字段：保留可见性+类型+名称的原始顺序 "-Type fieldName"
    cls.fields.forEach(function(f) {
      var sig = f.sig.replace(/\b(static|final|abstract|volatile|transient)\b/g, '').replace(/\s+/g, ' ').trim();
      // 转义 Mermaid 特殊字符：/ 会触发派生属性语法
      sig = sig.replace(/\//g, '&#47;');
      lines.push('        ' + sig);
    });
    // 方法：简化参数列表（去掉参数名只保留类型）
    cls.methods.forEach(function(m) {
      var sig = m.sig;
      // 转义 Mermaid 特殊字符
      sig = sig.replace(/\//g, '&#47;');
      // 去掉括号内所有参数名（空格分隔第一个token前的部分），保留类型和括号
      sig = sig.replace(/\(([^)]*)\)/g, function(match, params) {
        if (!params.trim()) return '()';
        var types = params.split(',').map(function(p) {
          // 只保留第一个 token（去掉参数名），去掉 []
          var t = p.trim().split(/\s+/)[0].replace(/\[\]/g, '');
          return t;
        });
        return '(' + types.join(',') + ')';
      });
      lines.push('        ' + sig);
    });
    lines.push('    }');
  });
  if (data.calls) {
    data.calls.forEach(function(c) {
      lines.push('    ' + c.from + ' --> ' + c.to + ' : ' + c.desc);
    });
  }
  var fullText = lines.join('\n');
  // ★ 调试：如果 fullText 为空就用占位文本
  return fullText || 'classDiagram\n    class Test {\n        +String name\n    }';
}

var _mermaidInitialized = false;
function renderMermaidSlide(slideIdx) {
  var s = slides[slideIdx];
  if (!s || s.diagram !== 'uml' || !s.umlData) return;
  var slide = document.getElementById('slide-' + slideIdx);
  if (!slide) return;
  var container = slide.querySelector('.mermaid-container .mermaid');
  if (!container || container.dataset.rendered === '1') return;
  container.dataset.rendered = '1';

  // 显示加载中提示
  var loadingEl = slide.querySelector('.mermaid-loading');
  if (loadingEl) loadingEl.style.display = 'block';

  function doRender() {
    if (typeof mermaid === 'undefined') {
      showMermaidError(slide, container, 'Mermaid 库未加载');
      return;
    }
    if (!_mermaidInitialized) {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        classDiagram: { useMaxWidth: false }
      });
      _mermaidInitialized = true;
    }
    // 从数据生成 Mermaid 文本，而不是从 DOM 读取
    var text = buildUMLMermaidText(s.umlData);
    // 同时写入容器（方便 error 时显示源文本）
    container.textContent = text;
    var renderId = 'mermaid-svg-' + slideIdx;
    mermaid.render(renderId, text).then(function(result) {
      if (loadingEl) loadingEl.style.display = 'none';
      container.innerHTML = result.svg;
      enableMermaidPanZoom(container);
    }).catch(function(e) {
      if (loadingEl) loadingEl.style.display = 'none';
      showMermaidError(slide, container, e.message || '渲染异常');
    });
  }

  // 确保 Mermaid 库已加载
  if (typeof mermaid === 'undefined') {
    var checkMermaid = setInterval(function() {
      if (typeof mermaid !== 'undefined') {
        clearInterval(checkMermaid);
        doRender();
      }
    }, 100);
    setTimeout(function() { clearInterval(checkMermaid); }, 10000);
  } else {
    doRender();
  }
}

function showMermaidError(slide, container, msg) {
  var errEl = slide.querySelector('.mermaid-error');
  if (!errEl) return;
  errEl.style.display = 'block';
  errEl.textContent = '⚠️ ' + msg;
  console.warn('[Mermaid Error] slide ' + slideIdx + ': ' + msg);
}

// ===== Mermaid 缩放 & 拖拽平移 =====
function enableMermaidPanZoom(container) {
  var mermaidEl = container.closest('.mermaid-container')
    ? container
    : container.parentElement;
  if (mermaidEl.classList.contains('mermaid')) {
    mermaidEl = mermaidEl.parentElement;
  }
  var target = container;
  var containerEl = mermaidEl;
  var scale = 1;
  var translateX = 0;
  var translateY = 0;
  var isDragging = false;
  var startX, startY;

  // 自动适配：缩放到容器尺寸并居中
  function autoFit() {
    var svg = target.querySelector('svg');
    if (!svg) return;
    var cw = containerEl.clientWidth;
    var ch = containerEl.clientHeight;
    if (cw <= 0 || ch <= 0) return;
    var sw = svg.getBoundingClientRect().width || parseFloat(svg.getAttribute('width')) || 600;
    var sh = svg.getBoundingClientRect().height || parseFloat(svg.getAttribute('height')) || 400;
    if (sw <= 0 || sh <= 0) { sw = 600; sh = 400; }
    var fitScale = Math.min(cw / sw, ch / sh) * 0.9;
    fitScale = Math.max(0.3, Math.min(fitScale, 1.0));
    scale = fitScale;
    translateX = (cw - sw * scale) / 2;
    translateY = (ch - sh * scale) / 2;
    target.style.transform = 'translate(' + translateX + 'px,' + translateY + 'px) scale(' + scale + ')';
  }

  // 等一帧让浏览器完成布局再执行 autoFit
  requestAnimationFrame(function() {
    requestAnimationFrame(autoFit);
  });

  // 滚轮缩放
  containerEl.addEventListener('wheel', function(e) {
    e.preventDefault();
    var rect = containerEl.getBoundingClientRect();
    var mx = e.clientX - rect.left;
    var my = e.clientY - rect.top;
    var oldScale = scale;
    var delta = e.deltaY > 0 ? -0.1 : 0.1;
    scale = Math.max(0.3, Math.min(3, scale + delta));
    var scaleRatio = scale / oldScale;
    translateX = mx - (mx - translateX) * scaleRatio;
    translateY = my - (my - translateY) * scaleRatio;
    target.style.transform = 'translate(' + translateX + 'px,' + translateY + 'px) scale(' + scale + ')';
  }, { passive: false });

  // 鼠标拖拽
  containerEl.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    containerEl.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    target.style.transform = 'translate(' + translateX + 'px,' + translateY + 'px) scale(' + scale + ')';
  });

  document.addEventListener('mouseup', function() {
    isDragging = false;
    containerEl.style.cursor = 'grab';
  });
}

// ============================================================
//  buildSlideHtml — 生成单页幻灯片 HTML
// ============================================================
function buildSlideHtml(idx) {
  var s = slides[idx];
  if (!s) return '';
  var pageNum = idx + 1;
  var isCover = s.type === 'cover';

  var html = '<div class="slide' + (isCover ? ' slide-cover' : '') + '" id="slide-' + idx + '" data-idx="' + idx + '">';

  // 标题栏
  if (!isCover) {
    html += '<div class="slide-header">' +
      '<span class="slide-num">' + pageNum + '</span>' +
      '<span class="slide-title">' + escapeHtml(s.title) + '</span>' +
      (s.subtitle ? '<span class="slide-subtitle">' + escapeHtml(s.subtitle) + '</span>' : '') +
      '</div>';
  }

  // 主体
  html += '<div class="slide-body">';

  if (isCover) {
    html += '<div class="cover-badge">' + escapeHtml(s.badge || '') + '</div>';
    html += '<div class="slide-title">' + escapeHtml(s.title) + '</div>';
    html += '<div class="slide-sub">' + escapeHtml(s.subtitle || '') + '</div>';
    html += '<div class="slide-meta">' + escapeHtml(s.meta || '') + '</div>';
    if (s.tagline) html += '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>';
  } else {
    // items 列表
    if (s.items) {
      html += '<ul>';
      s.items.forEach(function(item) {
        html += '<li>' + escapeHtml(item) + '</li>';
      });
      html += '</ul>';
    }

    // text 多段
    if (s.text) html += '<p>' + escapeHtml(s.text).replace(/\n/g, '<br>') + '</p>';
    if (s.text2) html += '<p>' + escapeHtml(s.text2).replace(/\n/g, '<br>') + '</p>';
    if (s.text3) html += '<p>' + escapeHtml(s.text3).replace(/\n/g, '<br>') + '</p>';
    if (s.text4) html += '<p>' + escapeHtml(s.text4).replace(/\n/g, '<br>') + '</p>';

    // panels 卡片布局（2×2）
    if (s.panels) {
      html += '<div class="panel-grid">';
      s.panels.forEach(function(p) {
        var colorClass = 'panel-' + (p.color || 'blue');
        html += '<div class="panel-card ' + colorClass + '">';
        html += '<div class="panel-header">';
        html += '<span class="panel-icon">' + escapeHtml(p.icon || '') + '</span>';
        html += '<span class="panel-title">' + escapeHtml(p.title || '') + '</span>';
        html += '</div>';
        html += '<div class="panel-body">';
        if (p.points && p.points.length) {
          html += '<ul>';
          p.points.forEach(function(pt) {
            html += '<li>' + safeHtml(pt) + '</li>';
          });
          html += '</ul>';
        } else if (p.content) {
          html += '<p>' + safeHtml(p.content) + '</p>';
        }
        html += '</div></div>';
      });
      html += '</div>';
    }

    // h3 小标题
    if (s.h3) html += '<h3>' + escapeHtml(s.h3) + '</h3>';

    // warn 警告框
    if (s.warn) html += '<div class="warn-box">' + escapeHtml(s.warn).replace(/\n/g, '<br>') + '</div>';

    // desc 说明框
    if (s.desc) html += '<div class="desc-box">' + escapeHtml(s.desc).replace(/\n/g, '<br>') + '</div>';

    // highlight 高亮框
    if (s.highlight) html += '<div class="highlight-box">' + safeHtml(s.highlight) + '</div>';

    // table 表格
    if (s.table) {
      html += '<table><thead><tr>';
      s.table.headers.forEach(function(h) {
        html += '<th>' + escapeHtml(h) + '</th>';
      });
      html += '</tr></thead><tbody>';
      s.table.rows.forEach(function(row) {
        html += '<tr>';
        row.forEach(function(cell) {
          html += '<td>' + escapeHtml(cell) + '</td>';
        });
        html += '</tr>';
      });
      html += '</tbody></table>';
    }

    // code 代码块
    if (s.code) html += buildCode(s.code);
    if (s.code2) html += buildCode(s.code2);

    // diagram: tree
    if (s.diagram === 'tree' && s.treeData) {
      html += buildTree(s.treeData);
      if (s.features) html += buildFeatures(s.features);
    }

    // diagram: uml
    if (s.diagram === 'uml' && s.umlData) {
      html += '<div class="mermaid-container"><div class="zoom-hint">🔍 滚轮缩放 · 拖拽平移</div><div class="mermaid-loading">⏳ Mermaid 渲染中...</div><pre class="mermaid">'
        + buildUMLMermaidText(s.umlData) + '</pre></div>';
      if (s.desc) html += '<div class="slide-desc" style="margin-top:6px;padding:4px 10px;background:rgba(124,58,237,.06);border-radius:6px;font-size:20px;text-align:center;color:#c4b5fd">' + escapeHtml(s.desc) + '</div>';
    }

    // steps
    if (s.steps) html += buildSteps(s.steps);
  }

  html += '</div>'; // slide-body

  // 底部导航
  if (!isCover) {
    html += '<div class="slide-footer">' +
      '<span class="page-indicator">' + pageNum + ' / ' + slides.length + '</span>' +
      '<div class="footer-nav">' +
      '<button onclick="goTo(' + (idx - 1) + ')" ' + (idx === 0 ? 'disabled' : '') + '>◀ 上一页</button>' +
      '<button onclick="goTo(' + (idx + 1) + ')" ' + (idx === slides.length - 1 ? 'disabled' : '') + '>下一页 ▶</button>' +
      '</div></div>';
  }

  html += '</div>'; // slide
  return html;
}

// ============================================================
//  Audio / Subtitle Engine
// ============================================================
var _audioCtx = null;
var _audio = null;
var _currentSlide = -1;
var _rafId = null;
var _globalAudio = null;
var _playing = false;
var _playStartTime = 0;
var _lastMatchedIdx = -1; // ★ 缓存上次匹配的字幕索引，避免内联样式动画被 RAF 打断

// ===== 加载音频 — 按页号 =====
function getAudioPath(pageNum) {
  return 'voice9/slide_' + ('0' + pageNum).slice(-2) + '.mp3';
}

function loadSlideAudio(pageNum) {
  var audioBtn = document.getElementById('global-audio-btn');
  if (!audioBtn) return;
  audioBtn.textContent = '▶ 讲解';
  audioBtn.title = '播放讲解音频';
  audioBtn.disabled = false;

  // ★ 预先将当前页的第一条字幕填入容器（等播放时直接显示）
  var subText = document.getElementById('subtitle-text');
  if (subText) {
    var sst = window.slideSubtitles || (typeof slideSubtitles !== 'undefined' ? slideSubtitles : null);
    if (sst && sst[pageNum - 1] && sst[pageNum - 1].length > 0) {
      var firstCue = sst[pageNum - 1][0];
      var lines = firstCue.lines || [];
      var html = '';
      for (var j = 0; j < lines.length; j++) {
        html += '<span class="sub-line">' + escapeHtml(lines[j]) + '</span>';
      }
      subText.innerHTML = html;
    } else {
      subText.innerHTML = '';
    }
  }
  _lastMatchedIdx = -1; // ★ 翻页后重置匹配索引，确保下次播放时 DOM 会更新
}

// ===== 音频播放控制 =====
function togglePlay() {
  if (_playing) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function playAudio() {
  var pageNum = _currentSlide + 1;
  var audioPath = getAudioPath(pageNum);

  if (!_audio) {
    _audio = new Audio(audioPath);
    _audio.preload = 'auto';
    _audio.onended = function() {
      _playing = false;
      var btn = document.getElementById('global-audio-btn');
      if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
      var subContainer = document.getElementById('subtitle-container');
      if (subContainer) subContainer.style.display = 'none';
      if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
    };
  } else {
    // ★ 只有切换到不同音频时才重新加载
    if (_audio.src.indexOf(audioPath) === -1 || _audio.src.indexOf('voice9/') === -1) {
      _audio.src = audioPath;
      _audio.currentTime = 0;
    }
    // ★ 相同音频则直接恢复播放，保留当前位置
  }

  var speedBtn = document.querySelector('.speed-btn.active');
  _audio.playbackRate = speedBtn ? parseFloat(speedBtn.getAttribute('data-speed')) : 1.0;

  // 用 Date.now() 计时，避免 Chrome file:// 下 _audio.currentTime 不更新
  // ★ 暂停恢复时根据 _audio.currentTime 校准基准，保证字幕与音频位置同步
  _playStartTime = Date.now() - _audio.currentTime * 1000 / _audio.playbackRate;

  // ★ 先显示字幕容器并启动 RAF，不等待 play() 异步完成
  var subContainer = document.getElementById('subtitle-container');
  if (subContainer) {
    subContainer.style.display = 'block';
    subContainer.style.pointerEvents = 'none';
  }
  if (_rafId) cancelAnimationFrame(_rafId);
  _rafId = requestAnimationFrame(updateSubtitles);

  _audio.play().then(function() {
    _playing = true;
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '⏸ 暂停'; btn.classList.add('playing'); }
  }).catch(function(e) {
    console.warn('Audio play failed:', e);
    _playing = false;
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
    if (subContainer) subContainer.style.display = 'none';
  });
}

function pauseAudio() {
  if (_audio) {
    _audio.pause();
  }
  _playing = false;
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
}

// ===== 字幕更新（RAF驱动，用 Date.now() 计时） =====
function updateSubtitles() {
  if (!_audio || !_playing || _audio.paused) {
    _rafId = requestAnimationFrame(updateSubtitles);
    return;
  }

  // 用挂钟时间推算音频当前进度，兼容 Chrome file:// 协议
  var elapsed = (Date.now() - _playStartTime) / 1000;
  var currentTime = elapsed * _audio.playbackRate;

  var pageIdx = _currentSlide;
  var subText = document.getElementById('subtitle-text');

  // 同时支持 window.slideSubtitles 和直接变量引用
  var sst = window.slideSubtitles;
  if (!sst && typeof slideSubtitles !== 'undefined') {
    sst = slideSubtitles;
  }

  // 查找当前时间对应的字幕
  if (sst && sst[pageIdx]) {
    var cues = sst[pageIdx];
    var matched = null;
    var matchedIdx = -1;
    for (var i = cues.length - 1; i >= 0; i--) {
      if (currentTime >= cues[i].start) {
        matched = cues[i];
        matchedIdx = i;
        break;
      }
    }
    if (matched) {
      // ★ 只有索引发生变化时才更新 DOM，避免 RAF 频繁刷新破坏动画
      if (matchedIdx !== _lastMatchedIdx) {
        _lastMatchedIdx = matchedIdx;
        var lines = matched.lines || [];
        var html = '';
        for (var j = 0; j < lines.length; j++) {
          html += '<span class="sub-line">' + escapeHtml(lines[j]) + '</span>';
        }
        if (subText) subText.innerHTML = html;
      }
    }
    // ★ 不匹配时不清除文字，保持之前的内容（预填或旧匹配）
  }

  _rafId = requestAnimationFrame(updateSubtitles);
}

// ===== 设置播放速度 =====
function setSpeed(speedStr) {
  try {
    document.querySelectorAll('.speed-btn').forEach(function(btn) {
      btn.classList.remove('active');
    });
    var target = document.querySelector('.speed-btn[data-speed="' + speedStr + '"]');
    if (target) target.classList.add('active');
    if (_audio) {
      _audio.playbackRate = parseFloat(speedStr);
    }
  } catch(e) {
    console.warn('setSpeed error:', e);
  }
}

// ===== 绑定音频控制按钮事件 =====
document.addEventListener('DOMContentLoaded', function() {
  var audioBtn = document.getElementById('global-audio-btn');
  if (audioBtn) audioBtn.addEventListener('click', togglePlay);

  document.querySelectorAll('.speed-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      setSpeed(this.getAttribute('data-speed'));
    });
  });

  // 键盘快捷键
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      goTo(_currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goTo(_currentSlide - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(slides.length - 1);
    }
  });
});

// ============================================================
//  renderAllSlides — 渲染所有页面
// ============================================================
function renderAllSlides() {
  var container = document.getElementById('slides');
  if (!container) return;
  var html = '';
  for (var i = 0; i < slides.length; i++) {
    html += buildSlideHtml(i);
  }
  container.innerHTML = html;
  setTimeout(function() { renderMermaidSlide(0); }, 100);
  goTo(0);
  window._slidesReady = true;
}

// ============================================================
//  goTo — 页面跳转
// ============================================================
function goTo(idx) {
  if (idx < 0 || idx >= slides.length || idx === _currentSlide) return;

  // 暂停音频
  if (_playing) pauseAudio();

  var container = document.getElementById('slides');
  var oldSlide = container.querySelector('.slide.active');
  var newSlide = container.querySelector('.slide[data-idx="' + idx + '"]');

  if (oldSlide) {
    oldSlide.classList.remove('active');
    oldSlide.style.transform = '';
    oldSlide.style.opacity = '';
  }
  if (newSlide) {
    newSlide.classList.add('active');
  }

  _currentSlide = idx;

  // 触发 Mermaid 渲染（延迟确保 DOM 就绪）
  setTimeout(function() { renderMermaidSlide(idx); }, 50);

  // 触发面板卡片入场动效
  setTimeout(function() {
    if (newSlide) {
      var grid = newSlide.querySelector('.panel-grid');
      if (grid) grid.classList.add('animate');
    }
  }, 60);

  // 更新进度条
  var progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    progressBar.style.width = ((idx + 1) / slides.length * 100) + '%';
  }

  // 检查音频
  loadSlideAudio(idx + 1);

  // 隐藏字幕
  var subContainer = document.getElementById('subtitle-container');
  if (subContainer) subContainer.style.display = 'none';
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
  // 注入 panel 卡片样式（仅在 HTML 未定义时添加）
  if (!document.getElementById('panel-styles')) {
    var ps = document.createElement('style');
    ps.id = 'panel-styles';
    ps.textContent = [
      '/* ===== Panel 卡片网格布局（2×2） ===== */',
      '.panel-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:8px 0}',
      '',
      '/* 卡片基座 — 玻璃拟态 + 渐变边框 */',
      '.panel-card{position:relative;background:rgba(255,255,255,.035);border-radius:12px;padding:14px 16px;overflow:hidden;transition:all .3s cubic-bezier(.4,0,.2,1)}',
      '/* 微妙的渐变内边框（伪元素） */',
      '.panel-card::before{content:"";position:absolute;inset:0;border-radius:12px;padding:1px;background:linear-gradient(135deg,rgba(255,255,255,.10),rgba(255,255,255,.02),rgba(255,255,255,.05));-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;opacity:.7;transition:opacity .3s}',
      '.panel-card:hover{background:rgba(255,255,255,.06);transform:translateY(-2px)}',
      '.panel-card:hover::before{opacity:1}',
      '',
      '/* 左侧色条 — 使用渐变+发光 */',
      '.panel-card::after{content:"";position:absolute;left:0;top:12%;bottom:12%;width:3px;border-radius:2px;opacity:.85;transition:all .3s}',
      '.panel-card:hover::after{top:6%;bottom:6%;opacity:1}',
      '.panel-red::after{background:linear-gradient(180deg,#ef4444,#f87171);box-shadow:0 0 8px rgba(239,68,68,.3)}',
      '.panel-yellow::after{background:linear-gradient(180deg,#eab308,#facc15);box-shadow:0 0 8px rgba(234,179,8,.3)}',
      '.panel-blue::after{background:linear-gradient(180deg,#3b82f6,#60a5fa);box-shadow:0 0 8px rgba(59,130,246,.3)}',
      '.panel-purple::after{background:linear-gradient(180deg,#a855f7,#c084fc);box-shadow:0 0 8px rgba(168,85,247,.3)}',
      '.panel-green::after{background:linear-gradient(180deg,#22c55e,#4ade80);box-shadow:0 0 8px rgba(34,197,94,.3)}',
      '',
      '/* 标题行 — 图标 + 标题 */',
      '.panel-card .panel-header{display:flex;align-items:center;gap:10px;margin-bottom:10px;padding-left:6px}',
      '.panel-card .panel-icon{font-size:28px;line-height:1;filter:drop-shadow(0 1px 3px rgba(0,0,0,.3))}',
      '.panel-card .panel-title{font-size:19px;font-weight:700;letter-spacing:.3px}',
      '',
      '/* 标题颜色 */',
      '.panel-red .panel-title{color:#fca5a5}',
      '.panel-yellow .panel-title{color:#fde047}',
      '.panel-blue .panel-title{color:#93c5fd}',
      '.panel-purple .panel-title{color:#c4b5fd}',
      '.panel-green .panel-title{color:#86efac}',
      '',
      '/* 正文内容 */',
      '.panel-card .panel-body{font-size:16px;line-height:1.6;color:#b8b8d0;padding-left:6px}',
      '.panel-card .panel-body p{margin:0;text-align:justify}',
      '.panel-card .panel-body strong{color:#f0f0ff;font-weight:700}',
      '.panel-card .panel-body em{color:#aaaaff;font-style:italic}',
      '.panel-card .panel-body code{background:rgba(124,58,237,.15);color:#c4b5fd;padding:1px 6px;border-radius:4px;font-size:14px;white-space:nowrap}',
      '',
      '/* 列表项 — 自定义标记 */',
      '.panel-card .panel-body ul{margin:3px 0 0;padding-left:0;list-style:none}',
      '.panel-card .panel-body li{position:relative;padding-left:18px;margin-bottom:6px;font-size:15px;line-height:1.55;color:#b0b0c8}',
      '.panel-card .panel-body li:last-child{margin-bottom:0}',
      '.panel-card .panel-body li::before{content:"▸";position:absolute;left:0;color:rgba(255,255,255,.2);font-size:14px}',
      '.panel-red .panel-body li::before{color:#f87171}',
      '.panel-yellow .panel-body li::before{color:#facc15}',
      '.panel-blue .panel-body li::before{color:#60a5fa}',
      '.panel-purple .panel-body li::before{color:#c084fc}',
      '',
      '/* 高亮横幅 */',
      '.slide-body .panel-highlight{margin:10px 0 0;padding:10px 14px;background:linear-gradient(135deg,rgba(124,58,237,.12),rgba(168,85,247,.06));border:1px solid rgba(124,58,237,.18);border-radius:10px;font-size:16px;color:#c8b8f0;text-align:center;font-weight:500;letter-spacing:.2px}',
      '.slide-body .panel-highlight strong{color:#ddd0ff}',
      '',
      '/* 卡片入场动效 — 交错出现 */',
      '.panel-grid.animate .panel-card{opacity:0;transform:translateY(12px);animation:panelIn .4s cubic-bezier(.2,.9,.4,1) forwards}',
      '.panel-grid.animate .panel-card:nth-child(1){animation-delay:.0s}',
      '.panel-grid.animate .panel-card:nth-child(2){animation-delay:.1s}',
      '.panel-grid.animate .panel-card:nth-child(3){animation-delay:.18s}',
      '.panel-grid.animate .panel-card:nth-child(4){animation-delay:.26s}',
      '@keyframes panelIn{to{opacity:1;transform:translateY(0)}}',
      '',
      '/* ===== Mermaid 缩放拖拽 ===== */',
      '.mermaid-container{overflow:hidden;position:relative;border-radius:8px;min-height:320px}',
      '.mermaid-container .mermaid{cursor:grab;transform-origin:0 0;user-select:none;-webkit-user-select:none;touch-action:none}',
      '.mermaid-container .mermaid:active{cursor:grabbing}',
      '.mermaid-container .mermaid svg{display:block;max-width:none!important}'
    ].join('\n');
    document.head.appendChild(ps);
  }
  renderAllSlides();
});