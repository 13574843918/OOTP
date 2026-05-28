
// ============================================================
//  幻灯片数据 — 实训7：文件处理工具
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '� 实训7：文件处理工具',
    subtitle: '基于文件IO的日记管理系统',
    meta: '⏱ 180分钟 | 🎓 Java面向对象编程实训',
    tagline: '"� 让数据在文件中流动 —— 文件IO从入门到实践"',
    badge: '� 实训项目7',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 用 File 类操作文件元数据——exists/length/lastModified',
      '✅ 用 Scanner 读取文本文件，逐行解析内容',
      '✅ 用 PrintWriter 写入文本文件，掌握追加写入模式',
      '✅ 用 try-catch 处理 FileNotFoundException 和 IOException',
      '✅ 理解"防御式编程"——操作前先检查文件是否存在',
      '✅ 掌握三层架构：UI层 ↔ 业务层 ↔ IO层分离设计'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '� 项目背景',
    text: '🏫 2026年"数字化校园"建设在全国高校深入推进，学生日常信息管理逐渐从纸质记录转向电子化管理。但大多数同学仍依赖纸质笔记本或零散的 .txt 文件来记录信息——没有统一的查看和管理工具，数据散落各处，备份更是无从谈起。',
    text2: '� 校学生会在调研中发现：① 约 72% 的同学用零散记事本记录课堂笔记和日记；② 超 4 成同学曾因误删或设备故障丢失过重要文件；③ 所有受访者都没有定期备份的习惯。',
    text3: '� 学生会据此发起"校园数字笔记"计划，作为试点项目，你需要开发一套基于 Java 文件 IO 的控制台版个人日记管理系统——实现日记的撰写、查看、备份和日志记录功能。',
    text4: '🎯 你作为校学生会初级Java开发工程师，被分配到"数字笔记"项目组。需要在 180 分钟内，用 File、Scanner、PrintWriter 等 java.io 核心类，完成一个完整的日记管理原型系统，涵盖 6 个核心功能。',
    highlight: '🌟 核心产出物：可运行的日记管理系统 + 完整的文件操作轨迹（日志）'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '� 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['File 类', '文件元数据', '检查文件是否存在/大小/最后修改时间，创建目录'],
        ['Scanner 文件读取', '读取文件', '逐行读取 diary.txt 和 log.txt 内容'],
        ['PrintWriter 写入', '写入文件', '写日记、文件复制、追加日志到 log.txt'],
        ['try-catch 异常', '异常处理', '处理 FileNotFoundException 和 IOException'],
        ['追加写入模式', '文件追加', 'FileWriter(file, true) 追加写日记和日志'],
        ['try-with-resources', '自动关闭', 'try(Scanner;PrintWriter) 自动释放资源']
      ]
    },
    warn: '⚠️ 核心考点：文件IO操作前先检查、操作后关闭、异常必须捕获'
  },
  // ====== 第5页：知识点① File类 ======
  {
    title: '� 知识点①：File 类',
    h3: 'File 对象是路径的抽象表示——不直接读写内容，但提供元数据操作',
    text: '核心方法：exists() → 是否存在；length() → 文件大小(字节)；lastModified() → 最后修改时间(long 时间戳，需格式化)；mkdirs() → 创建目录\n\n� 理解关键：new File("xxx") 只是创建对象，不访问磁盘。只有调用 exists()、length() 等方法时才会真正访问磁盘。',
    code: 'File file = new File("diary.txt");\nSystem.out.println("是否存在: " + (file.exists() ? "✅ 是" : "❌ 否"));\nif (file.exists()) {\n    System.out.println("文件大小: " + file.length() + " 字节");\n    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n    System.out.println("最后修改: " + sdf.format(new Date(file.lastModified())));\n}',
    warn: '⚠️ 先调用 exists() 再调用 length()！不存在的文件 length() 返回 0（而不是抛异常）',
    desc: '� 路径分隔符用 File.separator 保证跨平台兼容'
  },
  // ====== 第6页：知识点② Scanner读取文件 ======
  {
    title: '� 知识点②：Scanner 读取文本文件',
    h3: 'Scanner 不仅能读键盘输入——传入 File 对象，就能逐行读文件',
    text: '方法套路：① new Scanner(new File("xxx")) → ② while(scan.hasNextLine()){ scan.nextLine() } → ③ scan.close()\n\n构造函数抛出 FileNotFoundException——必须 try-catch 或在方法签名 throws',
    code: 'Scanner scan = new Scanner(new File("diary.txt"));\nint lineNum = 1;\nwhile (scan.hasNextLine()) {\n    System.out.println("第 " + lineNum + " 行: " + scan.nextLine());\n    lineNum++;\n}\nscan.close();',
    warn: '⚠️ 读取完成后必须 close()！忘记关闭会导致资源泄漏，文件被锁定',
    desc: '� 本实训中 readDiary() 和 showLog() 都使用 Scanner 读取文件'
  },
  // ====== 第7页：知识点③ PrintWriter写入文件 ======
  {
    title: '� 知识点③：PrintWriter 写入文本文件',
    h3: 'PrintWriter 提供 println() 方法，比 FileWriter 更方便',
    text: 'PrintWriter 包装 FileWriter：new PrintWriter(new FileWriter("xxx"))\n\n默认覆盖模式：文件存在则清空后写入\n追加模式需传入 true：new FileWriter("xxx", true)\n\n必须调用 flush() + close()！',
    code: '// 覆盖写入（默认）\nPrintWriter pw = new PrintWriter(new FileWriter("diary.txt"));\npw.println("第一行日记内容");\npw.println("第二行日记内容");\npw.flush();\npw.close();\n\n// 追加写入\nPrintWriter pw2 = new PrintWriter(new FileWriter("diary.txt", true));\npw2.println("追加的新内容");\npw2.flush();\n",
    warn: '⚠️ 忘记 flush() → 内容可能丢失！忘记写 true → 覆盖而不是追加！',
    desc: '� 本实训中 writeDiary() 用 PrintWriter，backupDiary() 用 Scanner 读 + PrintWriter 写组合'
  },
  // ====== 第8页：知识点④ try-catch 异常处理 ======
  {
    title: '� 知识点④：try-catch 异常处理',
    h3: '文件IO必须处理两个受检异常：FileNotFoundException + IOException',
    text: 'FileNotFoundException：Scanner 构造时文件不存在\nIOException：写入失败（磁盘满、权限不足）\n\n防御式编程：操作前先用 exists() 检查文件是否存在。如果文件不存在，直接 return 提示用户，不再继续执行。',
    code: 'File file = new File("diary.txt");\nif (!file.exists()) {\n    System.out.println("❌ 日记文件不存在");\n    return;  // 防御式编程\n}\ntry (Scanner scan = new Scanner(file)) {\n    while (scan.hasNextLine()) {\n        System.out.println(scan.nextLine());\n    }\n} catch (FileNotFoundException e) {\n    System.out.println("❌ 文件不存在：" + e.getMessage());\n}',
    warn: '⚠️ 空 catch 块(catch(...){})会吞掉异常！至少打印 e.getMessage()',
    desc: '� 防御式编程：先检查再操作，比 try-catch 捕获异常更优雅'
  },
  // ====== 第9页：知识点⑤ 追加写入模式 ======
  {
    title: '� 知识点⑤：追加写入模式',
    h3: 'FileWriter(file, true) —— 第二个参数 true 开启追加',
    text: '默认 FileWriter 是覆盖模式（false），每次打开文件清空原内容\n追加模式 true 在文件末尾继续写入，原内容保留\n\n本实训中两处使用追加模式：\n• 写日记——每次写入追加到 diary.txt 末尾\n• 记录日志——每次操作追加到 log.txt',
    code: '// 追加写入日志\nprivate void log(String action) {\n    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n    String timestamp = sdf.format(new Date());\n    try (PrintWriter pw = new PrintWriter(new FileWriter(LOG_FILE, true))) {\n        pw.println("[" + timestamp + "] " + action);\n    } catch (IOException e) {\n        System.out.println("⚠️ 日志写入失败：" + e.getMessage());\n    }\n}\n\n// 运行结果：日志文件内容\n// [2026-03-15 14:29:55] ✏️ 写日记\n// [2026-03-15 14:30:25] � 备份日记 → backup/xxx.txt',
    warn: '⚠️ 追加 vs 覆盖：传 true 是追加！忘记传参数默认为 false 会覆盖！',
    desc: '� log() 方法使用追加模式，每次操作自动记录时间戳'
  },
  // ====== 第10页：知识点⑥~⑦（合并）try-with-resources + 路径操作 ======
  {
    title: '� 知识点⑥~⑦：自动关闭 + 目录操作（了解）',
    h3: '⑥ try-with-resources：自动关闭流资源（无需手动 close()）',
    text: 'try(声明资源) { ... } — try 结束后自动调用资源的 close() 方法\n\n多个资源用分号分隔：try (Scanner s = new Scanner(f); PrintWriter p = new PrintWriter(...))',
    code: '// try-with-resources 自动关闭——backupDiary() 中使用\nFile source = new File(DIARY_FILE);\nFile target = new File(BACKUP_DIR + File.separator + "backup.txt");\n\n// 创建目录（如不存在）\nFile backupDir = new File(BACKUP_DIR);\nif (!backupDir.exists()) {\n    backupDir.mkdirs();\n}\n\n// 同时操作两个文件资源\n// Scanner 读取原文件 + PrintWriter 写入目标文件\ntry (Scanner reader = new Scanner(source);\n     PrintWriter writer = new PrintWriter(new FileWriter(target))) {\n    while (reader.hasNextLine()) {\n        writer.println(reader.nextLine());\n    }\n    writer.flush();\n}',
    warn: '⚠️ ⑦ 文件路径：用 File.separator 代替硬编码 / 或 \\，跨平台通用',
    desc: '� try-with-resources 比 try-catch-finally 更简洁，Java 7+ 推荐'
  },
  // ====== 第11页：功能结构 ======
  {
    title: '� 系统功能结构',
    text: '整个日记管理系统围绕 3 大模块、6 个功能展开：',
    diagram: 'tree',
    treeData: {
      name: '� 日记管理系统',
      children: [
        {
          name: '� 核心功能模块',
          desc: '高优先级 · 必做',
          children: [
            { name: 'F01 查看文件信息', desc: 'showFileInfo()' },
            { name: 'F02 读取日记内容', desc: 'readDiary()-Scanner' },
            { name: 'F03 写日记', desc: 'writeDiary()-PrintWriter' }
          ]
        },
        {
          name: '� 辅助功能模块',
          desc: '中优先级',
          children: [
            { name: 'F04 备份日记', desc: 'backupDiary()-文件复制' },
            { name: 'F05 查看操作日志', desc: 'showLog()-读取log.txt' }
          ]
        },
        {
          name: '� 系统功能',
          desc: '低优先级',
          children: [
            { name: 'F06 退出系统', desc: 'exit' }
          ]
        }
      ]
    },
    features: [
      { name: 'F01 � 查看文件信息', desc: 'File.exists() 检查是否存在 + File.length() 大小 + Date(lastModified()) 最后修改时间', priority: 'high', module: '核心功能' },
      { name: 'F02 � 读取日记', desc: 'Scanner 逐行读取 diary.txt，每行加行号前缀，末尾打印时间戳分隔线', priority: 'high', module: '核心功能' },
      { name: 'F03 ✏️ 写日记', desc: 'PrintWriter 追加写入，支持多行输入（END 结束），写入后自动记录日志', priority: 'high', module: '核心功能' },
      { name: 'F04 � 备份日记', desc: 'Scanner 读原文件 + PrintWriter 写目标文件，文件名带时间戳，自动创建 backup/ 目录', priority: 'mid', module: '辅助功能' },
      { name: 'F05 � 查看操作日志', desc: 'Scanner 读取 log.txt，显示所有历史操作记录（时间戳 + 操作描述）', priority: 'mid', module: '辅助功能' },
      { name: 'F06 � 退出', desc: 'System.out.println("再见！") + return 退出循环', priority: 'high', module: '系统功能' }
    ],
    highlight: '� 3 + 2 + 1 = 6 个功能，F01~F03为核心必须完成'
  },
  // ====== 第12页：UML类图 ======
  {
    title: '� 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'DiaryManager', type: 'business',
          fields: [
            { sig: '-static final String DIARY_FILE', note: '日记文件路径' },
            { sig: '-static final String LOG_FILE', note: '日志文件路径' },
            { sig: '-static final String BACKUP_DIR', note: '备份目录名' }
          ],
          methods: [
            { sig: '+showFileInfo() void', note: '查看文件信息' },
            { sig: '+readDiary() void', note: '读取日记内容' },
            { sig: '+writeDiary(String content, boolean append) void', note: '写入/追加日记' },
            { sig: '+backupDiary() void', note: '备份日记' },
            { sig: '+showLog() void', note: '查看操作日志' },
            { sig: '-log(String action) void', note: '记录操作日志' }
          ]
        },
        { name: 'FileDemo', type: 'client',
          fields: [
            { sig: '-DiaryManager manager', note: '业务对象' },
            { sig: '-Scanner scanner', note: '键盘输入' }
          ],
          methods: [
            { sig: '+FileDemo()', note: '构造：初始化' },
            { sig: '+start() void', note: '启动菜单循环' },
            { sig: '-printMenu() void', note: '打印菜单' },
            { sig: '-handleWriteDiary() void', note: '处理写日记' },
            { sig: '+main(String[] args) void', note: '程序入口' }
          ]
        },
        { name: 'File', type: 'interface',
          stereotype: '<<java.io>>',
          fields: [],
          methods: [
            { sig: '+File(String pathname)', note: '构造文件对象' },
            { sig: '+exists() boolean', note: '判断是否存在' },
            { sig: '+length() long', note: '文件大小' },
            { sig: '+lastModified() long', note: '最后修改时间' },
            { sig: '+mkdirs() boolean', note: '创建目录' }
          ]
        },
        { name: 'Scanner', type: 'interface',
          stereotype: '<<java.io>>',
          fields: [],
          methods: [
            { sig: '+Scanner(File source)', note: '构造文件扫描器' },
            { sig: '+hasNextLine() boolean', note: '是否还有下一行' },
            { sig: '+nextLine() String', note: '读取下一行' }
          ]
        },
        { name: 'PrintWriter', type: 'interface',
          stereotype: '<<java.io>>',
          fields: [],
          methods: [
            { sig: '+PrintWriter(Writer out)', note: '构造打印写入器' },
            { sig: '+println(String s) void', note: '写入一行' },
            { sig: '+flush() void', note: '刷新缓冲区' }
          ]
        }
      ],
      calls: [
        { from: 'FileDemo', to: 'DiaryManager', desc: '调用' },
        { from: 'DiaryManager', to: 'File', desc: '使用' },
        { from: 'DiaryManager', to: 'Scanner', desc: '读取' },
        { from: 'DiaryManager', to: 'PrintWriter', desc: '写入' }
      ]
    },
    desc: 'FileDemo(UI层) → DiaryManager(业务层) → java.io 标准库(IO层)'
  },
  // ====== 第13页：类职责说明 ======
  {
    title: '� 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '类型', '职责'],
      rows: [
        ['DiaryManager', '业务层', '核心业务类', '封装所有文件IO操作：查看/读取/写入/备份/日志'],
        ['FileDemo', '表现层', 'UI测试类', '控制台菜单导航、用户输入处理、循环交互'],
        ['File', 'IO层', '标准库类', '文件路径抽象：exists/length/lastModified/mkdirs'],
        ['Scanner', 'IO层', '标准库类', '文件读取：逐行扫描 diary.txt / log.txt'],
        ['PrintWriter', 'IO层', '标准库类', '文件写入：写日记内容 + 追加日志记录']
      ]
    },
    highlight: '� 三层架构：UI层（FileDemo）→ 业务层（DiaryManager）→ IO层（java.io标准库）'
  },
  // ====== 第14页：实验步骤总览 ======
  {
    title: '� 实验流程（共 8 步）',
    text: '自底向上策略：先建项目 → 编写业务类方法 → UI菜单 → 验证',
    steps: [
      { num: '①', name: '创建项目与包', desc: 'FileIO_实训7 + com.diary 包', time: '5min' },
      { num: '②', name: 'DiaryManager框架', desc: '类声明 + 3个final常量(DIARY_FILE/LOG_FILE/BACKUP_DIR)', time: '10min' },
      { num: '③', name: 'showFileInfo()', desc: 'File类：exists/length/lastModified 检查文件元数据', time: '15min' },
      { num: '④', name: 'readDiary()', desc: 'Scanner 逐行读取 diary.txt + try-catch 异常处理', time: '20min' },
      { num: '⑤', name: 'writeDiary()', desc: 'PrintWriter + FileWriter 写入/追加日记内容', time: '25min' },
      { num: '⑥', name: 'backup+log', desc: 'Scanner读+PrintWriter写(文件复制) + 追加日志记录', time: '25min' },
      { num: '⑦', name: 'FileDemo菜单', desc: 'while(true) + switch-case 菜单 + 6个功能入口', time: '20min' },
      { num: '⑧', name: '运行验证', desc: '测试日志：写→读→追加→备份→日志→退出', time: '10min' }
    ],
    highlight: '⏱ 总计：130min | 编码步骤详见后续页面'
  },
  // ====== 第15页：编码步骤① 建包+DiaryManager框架 ======
  {
    title: '� 编码步骤①：建包 + DiaryManager 框架 + 常量',
    h3: 'Step1~2：创建项目 → DiaryManager.java 类框架 + 3个常量',
    text: '包结构：com.diary（所有类都在这个包下）\n\n三个常量：DIARY_FILE("diary.txt")、LOG_FILE("log.txt")、BACKUP_DIR("backup")\n\n后续所有方法都以 final 常量引用文件路径，便于维护',
    code: 'package com.diary;\n\nimport java.io.*;\nimport java.text.SimpleDateFormat;\nimport java.util.Date;\nimport java.util.Scanner;\n\npublic class DiaryManager {\n    private static final String DIARY_FILE = "diary.txt";\n    private static final String LOG_FILE = "log.txt";\n    private static final String BACKUP_DIR = "backup";\n\n    // F01: 查看文件信息\n    public void showFileInfo() { ... }\n\n    // F02: 读取日记内容\n    public void readDiary() { ... }\n\n    // F03: 写日记\n    public void writeDiary(String content, boolean append) { ... }\n\n    // F04: 备份日记\n    public void backupDiary() { ... }\n\n    // F05: 查看日志\n    public void showLog() { ... }\n\n    // 私有日志方法\n    private void log(String action) { ... }\n}',
    highlight: '� final 常量 = 固定不变，统一管理文件路径，修改只需改一处'
  },
  // ====== 第16页：编码步骤② showFileInfo + readDiary ======
  {
    title: '� 编码步骤②：showFileInfo() + readDiary()',
    h3: 'Step3~4：File 元数据检查 + Scanner 文件读取',
    text: 'showFileInfo() 关键点：先用 exists() 检查文件是否存在，再读取 size 和时间\nreadDiary() 关键点：防御式编程——文件不存在直接 return，用 try-with-resources 自动关闭',
    code: '// === Step3: showFileInfo() ===\npublic void showFileInfo() {\n    File file = new File(DIARY_FILE);\n    System.out.println("文件路径: " + file.getPath());\n    System.out.println("是否存在: " + (file.exists() ? "✅ 是" : "❌ 否"));\n    if (file.exists()) {\n        System.out.println("文件大小: " + file.length() + " 字节");\n        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n        System.out.println("最后修改: " + sdf.format(new Date(file.lastModified())));\n    }\n}',
    code2: '// === Step4: readDiary() 防御式编程 ===\npublic void readDiary() {\n    File file = new File(DIARY_FILE);\n    if (!file.exists()) {\n        System.out.println("❌ 日记文件不存在");\n        return;  // 防御式：先检查，提前返回\n    }\n    System.out.println("� ====== 日记内容 ======");\n    int lineNum = 1;\n    try (Scanner scan = new Scanner(file)) {\n        while (scan.hasNextLine()) {\n            System.out.println("第 " + lineNum + " 行: " + scan.nextLine());\n            lineNum++;\n        }\n    } catch (FileNotFoundException e) {\n        System.out.println("❌ 读取失败：" + e.getMessage());\n    }\n    System.out.println("==========================");\n}',
    warn: '⚠️ readDiary() 必须先用 exists() 检查再操作——防御式编程！',
    desc: '� try-with-resources = 自动 close()，不再需要 finally 手动关闭'
  },
  // ====== 第17页：编码步骤③ writeDiary + backup+log + FileDemo ======
  {
    title: '� 编码步骤③：writeDiary + backup+log + FileDemo 菜单',
    h3: 'Step5~7：PrintWriter 写入 → 文件复制 → 控制台菜单',
    text: 'writeDiary：PrintWriter + FileWriter 追加写入，内容后追加时间戳分隔线\nbackupDiary：Scanner 读 + PrintWriter 写 = 文件复制，文件名带时间戳\nlog：追加模式记录每次操作到 log.txt',
    code: '// === Step5: writeDiary() 追加写入 ===\npublic void writeDiary(String content, boolean append) {\n    try (PrintWriter pw = new PrintWriter(new FileWriter(DIARY_FILE, append))) {\n        pw.println(content);\n        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n        pw.println("--- " + sdf.format(new Date()) + " ---");\n        pw.flush();\n        System.out.println("✅ 日记已保存！");\n        log("✏️ 写日记");\n    } catch (IOException e) {\n        System.out.println("❌ 写入失败：" + e.getMessage());\n    }\n}\n\n// === Step6: backupDiary() 文件复制 ===\npublic void backupDiary() {\n    File source = new File(DIARY_FILE);\n    if (!source.exists()) {\n        System.out.println("❌ 日记文件不存在，请先写日记！");\n        return;\n    }\n    File backupDir = new File(BACKUP_DIR);\n    if (!backupDir.exists()) backupDir.mkdirs();\n    \n    SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd_HHmmss");\n    String ts = sdf.format(new Date());\n    File target = new File(BACKUP_DIR + File.separator + "diary_" + ts + ".txt");\n    \n    try (Scanner reader = new Scanner(source);\n         PrintWriter writer = new PrintWriter(new FileWriter(target))) {\n        while (reader.hasNextLine()) {\n            writer.println(reader.nextLine());\n        }\n        writer.flush();\n        System.out.println("✅ 备份成功！ 备份文件: " + target.getPath());\n        log("� 备份日记 → " + target.getPath());\n    } catch (IOException e) {\n        System.out.println("❌ 备份失败：" + e.getMessage());\n    }\n}\n\n// === 私有 log() 追加日志 ===\nprivate void log(String action) {\n    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n    String ts = sdf.format(new Date());\n    try (PrintWriter pw = new PrintWriter(new FileWriter(LOG_FILE, true))) {\n        pw.println("[" + ts + "] " + action);\n        pw.flush();\n    } catch (IOException e) {\n        System.out.println("⚠️ 日志写入失败：" + e.getMessage());\n    }\n}',
    code2: '// === Step7: FileDemo.java 菜单 ===\npublic class FileDemo {\n    private DiaryManager manager = new DiaryManager();\n    private Scanner scanner = new Scanner(System.in);\n\n    public void start() {\n        System.out.println("� 欢迎使用个人日记管理系统！");\n        while (true) {\n            printMenu();\n            int choice = scanner.nextInt();\n            scanner.nextLine();  // 消耗换行\n            switch (choice) {\n                case 1 -> manager.showFileInfo();\n                case 2 -> manager.readDiary();\n                case 3 -> handleWriteDiary();\n                case 4 -> manager.backupDiary();\n                case 5 -> manager.showLog();\n                case 0 -> { System.out.println("再见！"); return; }\n                default -> System.out.println("❌ 输入错误");\n            }\n        }\n    }\n    private void printMenu() {\n        System.out.println("\\\\n═══════════ 主菜单 ═══════════");\n        System.out.println("1. � 查看文件信息  2. � 读取日记");\n        System.out.println("3. ✏️ 写日记        4. � 备份日记");\n        System.out.println("5. � 查看操作日志  0. � 退出");\n        System.out.println("═══════════════════════════════");\n        System.out.print("请选择操作（0-5）: ");\n    }\n    public static void main(String[] args) { new FileDemo().start(); }\n}',
    warn: '⚠️ 注意：scanner.nextInt() 后必须调用 scanner.nextLine() 消耗换行符！',
    desc: '� backupDiary 使用 try-with-resources 同时管理两个流资源（Scanner + PrintWriter）'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '🧪 系统测试要求（共 10 个测试用例）',
    h3: '手动运行 FileDemo.main() 验证各功能——控制台观察输出',
    table: {
      headers: ['用例', '测试名称', '类型', '操作', '预期结果'],
      rows: [
        ['TC-02', '文件信息—文件未创建', '� boundary', '启动后按1', '显示"不存在: ❌ 否"'],
        ['TC-03', '写日记—正常写入', '� normal', '按3→输入内容→END', '日记文件创建，内容正确'],
        ['TC-04', '读取日记—正常读取', '� normal', '按2', '逐行显示日记内容带行号'],
        ['TC-08', '备份日记—正常备份', '� normal', '按4', 'backup/ 目录+时间戳文件'],
        ['TC-10', '综合流程测试', '� integration', '写→读→追加→备份→日志→退出', '全流程无报错']
      ]
    },
    warn: '⚠️ 特别关注：文件未创建时的边界场景（TC-02），验证防御式编程是否生效！',
    highlight: '� 通过标准：10/10 用例全部通过，控制台无红色异常堆栈'
  },
  // ====== 第19页：提交要求 + 进阶挑战 ======
  {
    title: '� 提交要求 + 进阶挑战',
    items: [
      '� 截止时间: 当天 23:59',
      '� 提交格式: 学号_姓名_实训7.docx / .pdf（仅提交实训报告）',
      '',
      '� 实训报告包含:',
      '  ① 项目概述与需求分析——日记管理系统功能需求及文件IO操作目标',
      '  ② 类设计与UML类图——DiaryManager + FileDemo 类结构',
      '  ③ 核心代码片段——showFileInfo / readDiary / writeDiary / backupDiary',
      '  ④ 运行结果验证——控制台截图（至少展示4个功能）',
      '  ⑤ 文件验证截图——diary.txt、log.txt、backup/ 目录截图',
      '  ⑥ 实训总结与心得体会',
      '',
      '🏆 进阶挑战(选做，每完成一个加5分):',
      '  ⭐ 挑战1: 删除日记文件——File.delete() 实现删除功能',
      '  ⭐⭐ 挑战2: 统计日记字数——遍历文件统计总字符数（不含空格）',
      '  ⭐⭐⭐ 挑战3: 加密日记本——异或(XOR)加密，写入加密，读取解密'
    ],
    highlight: '� 进阶挑战展示工程能力——文件IO不只是读写，更是数据安全的基础！'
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
  if (Array.isArray(groups)) {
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
  if (Array.isArray(codeText)) codeText = codeText.join('\n');
  function hl(text) {
    var tokens = [];
    var i = 0;
    while (i < text.length) {
      if (text.substr(i, 2) === '//') {
        tokens.push({t:'cm', v:text.substr(i)});
        break;
      }
      if (text[i] === '"') {
        var end = i + 1;
        while (end < text.length && text[end] !== '"') { if (text[end] === '\\') end++; end++; }
        if (end < text.length) end++;
        tokens.push({t:'str', v:text.substr(i, end - i)});
        i = end;
        continue;
      }
      if (/[0-9]/.test(text[i]) && (i === 0 || /[^a-zA-Z_]/.test(text[i-1]))) {
        var end = i;
        while (end < text.length && /[0-9.]/.test(text[end])) end++;
        tokens.push({t:'num', v:text.substr(i, end - i)});
        i = end;
        continue;
      }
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
          'File':1,'PrintWriter':1,'FileWriter':1,'SimpleDateFormat':1,'Date':1,
          'DiaryManager':1,'FileDemo':1,'IOException':1,'FileNotFoundException':1
        };
        if (JAVA_KEYWORDS[word]) tokens.push({t:'kw', v:word});
        else if (isFun) tokens.push({t:'fn', v:word});
        else if (JAVA_TYPES[word]) tokens.push({t:'tp', v:word});
        else tokens.push({t:'', v:word});
        i = end;
        continue;
      }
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
      DiaryManager: 'pos-main',
      FileDemo: 'pos-right',
      File: 'pos-left',
      Scanner: 'pos-left',
      PrintWriter: 'pos-left'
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

  requestAnimationFrame(function() {
    var oldSvg = diagram.querySelector('.uml-lines');
    if (oldSvg) oldSvg.remove();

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
    data.classes.forEach(function(cls) {
      methodOwner[cls.name] = cls.name;
    });

    var pairs = [];
    var pairKey = {};
    // Skip arrow drawing for library classes - they don't have position data
    data.calls.forEach(function(r) {
      var fromName = r.from.replace(/\(\)/, '').trim();
      var toName = r.to.replace(/\(\)/, '').trim();
      var fromCls = methodOwner[fromName];
      var toCls = methodOwner[toName];
      if (!fromCls || !toCls || fromCls === toCls) return;
      // Skip connections to library classes (Scanner, PrintWriter) since they don't have position
      if (toCls === 'Scanner' || toCls === 'PrintWriter' || toCls === 'File') return;
      var key = fromCls + '->' + toCls;
      if (!pairKey[key]) {
        pairKey[key] = { from: fromCls, to: toCls, calls: [] };
        pairs.push(pairKey[key]);
      }
      pairKey[key].calls.push(r);
    });
    if (!pairs.length) return;

    var dRect = diagram.getBoundingClientRect();
    var dw = dRect.width, dh = dRect.height;
    if (dw < 10 || dh < 10) return;

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'uml-lines');
    svg.setAttribute('viewBox', '0 0 ' + dw + ' ' + dh);
    svg.setAttribute('width', dw);
    svg.setAttribute('height', dh);
    diagram.appendChild(svg);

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

      var fx = fRect.left - dRect.left, fy = fRect.top - dRect.top;
      var tx = tRect.left - dRect.left, ty = tRect.top - dRect.top;
      var fw = fRect.width, fh = fRect.height;
      var tw = tRect.width, th = tRect.height;

      var startX, startY, endX, endY;
      if (fx + fw <= tx) {
        startX = fx + fw; startY = fy + fh / 2;
        endX = tx; endY = ty + th / 2;
      } else if (tx + tw <= fx) {
        startX = fx; startY = fy + fh / 2;
        endX = tx + tw; endY = ty + th / 2;
      } else {
        startX = fx + fw / 2; startY = fy + fh;
        endX = tx + tw / 2; endY = ty;
      }

      var labelText = '';
      p.calls.forEach(function(c, ci) {
        if (ci > 0) labelText += ' / ';
        labelText += c.desc || c.from;
      });

      var dx = endX - startX;
      var dy = endY - startY;
      var cp = Math.min(60, Math.abs(dx) * 0.4);
      var cp1x = startX + cp;
      var cp1y = startY;
      var cp2x = endX - cp;
      var cp2y = endY;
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

  // text / text2 / text3 / text4
  if (idx === 2) {
    // 项目背景页
    if (s.text)  body += '<p class="bg-incident">' + escapeHtml(s.text).replace(/\\n/g, '<br>') + '</p>';
    if (s.text2) body += '<p class="bg-impact">'   + escapeHtml(s.text2).replace(/\\n/g, '<br>') + '</p>';
    if (s.text3) body += '<p class="bg-review">'   + escapeHtml(s.text3).replace(/\\n/g, '<br>') + '</p>';
    if (s.text4) body += '<p class="bg-action">'   + escapeHtml(s.text4).replace(/\\n/g, '<br>') + '</p>';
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

  // 图表
  if (s.diagram === 'tree' && s.treeData) {
    if (idx === 10) {
      // 第11页：文字在上，树图在下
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
var audioEl = null;
var subtitles = [];
var rafSubIdx = -1;
var isPlaying = false;
var currentSpeed = 1.0;

function loadSlideAudio(pageNum) {
  if (audioEl) {
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    audioEl = null;
  }
  rafSubIdx = -1;
  subtitles = (typeof slideSubtitles !== 'undefined' && slideSubtitles[pageNum - 1]) || [];

  var container = document.getElementById('subtitle-text').closest('.subtitle-container');
  if (container) container.style.display = 'none';
  var display = document.getElementById('subtitle-text');
  if (display) display.innerHTML = '';

  audioEl = new Audio('voice7/slide_' + String(pageNum).padStart(2, '0') + '.mp3');
  audioEl.preload = 'metadata';
  audioEl.playbackRate = currentSpeed;

  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
}

function updateSubtitles() {
  if (!audioEl || !subtitles || subtitles.length === 0) return;

  var currentTime = audioEl.currentTime;
  var subs = subtitles;
  var newIdx = rafSubIdx;

  for (var i = subs.length - 1; i >= 0; i--) {
    if (currentTime >= subs[i].start) {
      newIdx = i;
      break;
    }
  }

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

function setSpeed(speed) {
  currentSpeed = speed;
  if (audioEl) audioEl.playbackRate = speed;
  document.querySelectorAll('#global-speed-group .speed-btn').forEach(function(btn) {
    btn.classList.toggle('active', parseFloat(btn.getAttribute('data-speed')) === speed);
  });
}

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
  setTimeout(function() { drawUMLArrows(0); }, 100);
  loadSlideAudio(1);
}

function goTo(idx) {
  if (idx < 0 || idx >= slides.length) return;
  if (idx === current) return;
  if (container.classList.contains('paging')) return;
  var direction = idx > current ? 1 : -1;
  var oldEl = document.getElementById('slide-' + current);
  var newEl = document.getElementById('slide-' + idx);
  if (!oldEl || !newEl) return;

  container.classList.add('paging');

  newEl.classList.add('active');
  newEl.style.transform = 'translateX(' + (direction * 100) + '%)';
  newEl.style.opacity = '0';

  void newEl.offsetHeight;

  oldEl.style.transform = 'translateX(' + (-direction * 100) + '%)';
  oldEl.style.opacity = '0';
  newEl.style.transform = 'translateX(0)';
  newEl.style.opacity = '1';

  setTimeout(function() {
    oldEl.classList.remove('active');
    oldEl.style.transform = '';
    oldEl.style.opacity = '';
    newEl.style.transform = '';
    newEl.style.opacity = '';
    current = idx;
    container.classList.remove('paging');
    if (_arrowTimer) clearTimeout(_arrowTimer);
    _arrowTimer = setTimeout(function() {
      drawUMLArrows(idx);
      _arrowTimer = null;
    }, 50);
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
window._slidesReady = true;
