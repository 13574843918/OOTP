
// ============================================================
//  幻灯片数据 — 实训7：文件处理工具
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '📦 实训7：文件处理工具',
    subtitle: '基于文件IO的日记管理系统',
    meta: '⏱ 180分钟 | 🎓 Java面向对象编程实训',
    tagline: '"🌊 让数据在文件中流动 —— 文件IO从入门到实践"',
    badge: '📦 实训项目7',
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
    title: '📖 项目背景',
    text: '🏫 2026年"数字化校园"建设在全国高校深入推进，学生日常信息管理逐渐从纸质记录转向电子化管理。但大多数同学仍依赖纸质笔记本或零散的 .txt 文件来记录信息——没有统一的查看和管理工具，数据散落各处，备份更是无从谈起。',
    text2: '📊 校学生会在调研中发现：① 约 72% 的同学用零散记事本记录课堂笔记和日记；② 超 4 成同学曾因误删或设备故障丢失过重要文件；③ 所有受访者都没有定期备份的习惯。',
    text3: '📋 学生会据此发起"校园数字笔记"计划，作为试点项目，你需要开发一套基于 Java 文件 IO 的控制台版个人日记管理系统——实现日记的撰写、查看、备份和日志记录功能。',
    text4: '🎯 你作为校学生会初级Java开发工程师，被分配到"数字笔记"项目组。需要在 180 分钟内，用 File、Scanner、PrintWriter 等 java.io 核心类，完成一个完整的日记管理原型系统，涵盖 6 个核心功能。',
    highlight: '🌟 核心产出物：可运行的日记管理系统 + 完整的文件操作轨迹（日志）'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠️ 技术栈一览',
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
    title: '📘 知识点①：File 类',
    h3: 'File 对象是路径的抽象表示——不直接读写内容，但提供元数据操作',
    text: '核心方法：exists() → 是否存在；length() → 文件大小(字节)；lastModified() → 最后修改时间(long 时间戳，需格式化)；mkdirs() → 创建目录\n\n💡 理解关键：new File("xxx") 只是创建对象，不访问磁盘。只有调用 exists()、length() 等方法时才会真正访问磁盘。',
    code: 'File file = new File("diary.txt");\nSystem.out.println("是否存在: " + (file.exists() ? "✅ 是" : "❌ 否"));\nif (file.exists()) {\n    System.out.println("文件大小: " + file.length() + " 字节");\n    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n    System.out.println("最后修改: " + sdf.format(new Date(file.lastModified())));\n}',
    warn: '⚠️ 先调用 exists() 再调用 length()！不存在的文件 length() 返回 0（而不是抛异常）',
    desc: '💡 路径分隔符用 File.separator 保证跨平台兼容'
  },
  // ====== 第6页：知识点② Scanner读取文件 ======
  {
    title: '📘 知识点②：Scanner 读取文本文件',
    h3: 'Scanner 不仅能读键盘输入——传入 File 对象，就能逐行读文件',
    text: '方法套路：① new Scanner(new File("xxx")) → ② while(scan.hasNextLine()){ scan.nextLine() } → ③ scan.close()\n\n构造函数抛出 FileNotFoundException——必须 try-catch 或在方法签名 throws',
    code: 'Scanner scan = new Scanner(new File("diary.txt"));\nint lineNum = 1;\nwhile (scan.hasNextLine()) {\n    System.out.println("第 " + lineNum + " 行: " + scan.nextLine());\n    lineNum++;\n}\nscan.close();',
    warn: '⚠️ 读取完成后必须 close()！忘记关闭会导致资源泄漏，文件被锁定',
    desc: '💡 本实训中 readDiary() 和 showLog() 都使用 Scanner 读取文件'
  },
  // ====== 第7页：知识点③ PrintWriter写入文件 ======
  {
    title: '📘 知识点③：PrintWriter 写入文本文件',
    h3: 'PrintWriter 提供 println() 方法，比 FileWriter 更方便',
    text: 'PrintWriter 包装 FileWriter：new PrintWriter(new FileWriter("xxx"))\n\n默认覆盖模式：文件存在则清空后写入\n追加模式需传入 true：new FileWriter("xxx", true)\n\n必须调用 flush() + close()！',
    code: '// 覆盖写入（默认）\nPrintWriter pw = new PrintWriter(new FileWriter("diary.txt"));\npw.println("第一行日记内容");\npw.println("第二行日记内容");\npw.flush();\npw.close();\n\n// 追加写入\nPrintWriter pw2 = new PrintWriter(new FileWriter("diary.txt", true));\npw2.println("追加的新内容");\npw2.flush();\n',
    warn: '⚠️ 忘记 flush() → 内容可能丢失！忘记写 true → 覆盖而不是追加！',
    desc: '💡 本实训中 writeDiary() 用 PrintWriter，backupDiary() 用 Scanner 读 + PrintWriter 写组合'
  },
  // ====== 第8页：知识点④ try-catch 异常处理 ======
  {
    title: '📘 知识点④：try-catch 异常处理',
    h3: '文件IO必须处理两个受检异常：FileNotFoundException + IOException',
    text: 'FileNotFoundException：Scanner 构造时文件不存在\nIOException：写入失败（磁盘满、权限不足）\n\n防御式编程：操作前先用 exists() 检查文件是否存在。如果文件不存在，直接 return 提示用户，不再继续执行。',
    code: 'File file = new File("diary.txt");\nif (!file.exists()) {\n    System.out.println("❌ 日记文件不存在");\n    return;  // 防御式编程\n}\ntry (Scanner scan = new Scanner(file)) {\n    while (scan.hasNextLine()) {\n        System.out.println(scan.nextLine());\n    }\n} catch (FileNotFoundException e) {\n    System.out.println("❌ 文件不存在：" + e.getMessage());\n}',
    warn: '⚠️ 空 catch 块(catch(...){})会吞掉异常！至少打印 e.getMessage()',
    desc: '💡 防御式编程：先检查再操作，比 try-catch 捕获异常更优雅'
  },
  // ====== 第9页：知识点⑤ 追加写入模式 ======
  {
    title: '📘 知识点⑤：追加写入模式',
    h3: 'FileWriter(file, true) —— 第二个参数 true 开启追加',
    text: '默认 FileWriter 是覆盖模式（false），每次打开文件清空原内容\n追加模式 true 在文件末尾继续写入，原内容保留\n\n本实训中两处使用追加模式：\n• 写日记——每次写入追加到 diary.txt 末尾\n• 记录日志——每次操作追加到 log.txt',
    code: '// 追加写入日志\nprivate void log(String action) {\n    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n    String timestamp = sdf.format(new Date());\n    try (PrintWriter pw = new PrintWriter(new FileWriter(LOG_FILE, true))) {\n        pw.println("[" + timestamp + "] " + action);\n    } catch (IOException e) {\n        System.out.println("⚠️ 日志写入失败：" + e.getMessage());\n    }\n}\n\n// 运行结果：日志文件内容\n// [2026-03-15 14:29:55] ✏️ 写日记\n// [2026-03-15 14:30:25] 📂 备份日记 → backup/xxx.txt',
    warn: '⚠️ 追加 vs 覆盖：传 true 是追加！忘记传参数默认为 false 会覆盖！',
    desc: '💡 log() 方法使用追加模式，每次操作自动记录时间戳'
  },
  // ====== 第10页：知识点⑥~⑦（合并）try-with-resources + 路径操作 ======
  {
    title: '📘 知识点⑥~⑦：自动关闭 + 目录操作（了解）',
    h3: '⑥ try-with-resources：自动关闭流资源（无需手动 close()）',
    text: 'try(声明资源) { ... } — try 结束后自动调用资源的 close() 方法\n\n多个资源用分号分隔：try (Scanner s = new Scanner(f); PrintWriter p = new PrintWriter(...))',
    code: '// try-with-resources 自动关闭——backupDiary() 中使用\nFile source = new File(DIARY_FILE);\nFile target = new File(BACKUP_DIR + File.separator + "backup.txt");\n\n// 创建目录（如不存在）\nFile backupDir = new File(BACKUP_DIR);\nif (!backupDir.exists()) {\n    backupDir.mkdirs();\n}\n\n// 同时操作两个文件资源\n// Scanner 读取原文件 + PrintWriter 写入目标文件\ntry (Scanner reader = new Scanner(source);\n     PrintWriter writer = new PrintWriter(new FileWriter(target))) {\n    while (reader.hasNextLine()) {\n        writer.println(reader.nextLine());\n    }\n    writer.flush();\n}',
    warn: '⚠️ ⑦ 文件路径：用 File.separator 代替硬编码 / 或 \\，跨平台通用',
    desc: '💡 try-with-resources 比 try-catch-finally 更简洁，Java 7+ 推荐'
  },
  // ====== 第11页：功能结构 ======
  {
    title: '🏗️ 系统功能结构',
    text: '整个日记管理系统围绕 3 大模块、6 个功能展开：',
    diagram: 'tree',
    treeData: {
      name: '📂 日记管理系统',
      children: [
        {
          name: '⚡ 核心功能模块',
          desc: '高优先级 · 必做',
          children: [
            { name: 'F01 查看文件信息', desc: 'showFileInfo()' },
            { name: 'F02 读取日记内容', desc: 'readDiary()-Scanner' },
            { name: 'F03 写日记', desc: 'writeDiary()-PrintWriter' }
          ]
        },
        {
          name: '🛡️ 辅助功能模块',
          desc: '中优先级',
          children: [
            { name: 'F04 备份日记', desc: 'backupDiary()-文件复制' },
            { name: 'F05 查看操作日志', desc: 'showLog()-读取log.txt' }
          ]
        },
        {
          name: '⚙️ 系统功能',
          desc: '低优先级',
          children: [
            { name: 'F06 退出系统', desc: 'exit' }
          ]
        }
      ]
    },
    features: [
      { name: 'F01 🔍 查看文件信息', desc: 'File.exists() 检查是否存在 + File.length() 大小 + Date(lastModified()) 最后修改时间', priority: 'high', module: '核心功能' },
      { name: 'F02 📖 读取日记', desc: 'Scanner 逐行读取 diary.txt，每行加行号前缀，末尾打印时间戳分隔线', priority: 'high', module: '核心功能' },
      { name: 'F03 ✏️ 写日记', desc: 'PrintWriter 追加写入，支持多行输入（END 结束），写入后自动记录日志', priority: 'high', module: '核心功能' },
      { name: 'F04 💾 备份日记', desc: 'Scanner 读原文件 + PrintWriter 写目标文件，文件名带时间戳，自动创建 backup/ 目录', priority: 'mid', module: '辅助功能' },
      { name: 'F05 📜 查看操作日志', desc: 'Scanner 读取 log.txt，显示所有历史操作记录（时间戳 + 操作描述）', priority: 'mid', module: '辅助功能' },
      { name: 'F06 🚪 退出', desc: 'System.out.println("再见！") + return 退出循环', priority: 'high', module: '系统功能' }
    ],
    highlight: '💡 3 + 2 + 1 = 6 个功能，F01~F03为核心必须完成'
  },
  // ====== 第12页：UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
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
    title: '📐 类设计（下）— 职责说明',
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
    highlight: '🏗️ 三层架构：UI层（FileDemo）→ 业务层（DiaryManager）→ IO层（java.io标准库）'
  },
  // ====== 第14页：实验步骤总览 ======
  {
    title: '📋 实验流程（共 8 步）',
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
    title: '📝 编码步骤①：建包 + DiaryManager 框架 + 常量',
    h3: 'Step1~2：创建项目 → DiaryManager.java 类框架 + 3个常量',
    text: '包结构：com.diary（所有类都在这个包下）\n\n三个常量统一管理文件路径，后续所有方法都引用这些常量：\n  • DIARY_FILE("diary.txt") → 日记数据文件\n  • LOG_FILE("log.txt") → 操作日志文件\n  • BACKUP_DIR("backup") → 备份目录名\n\n💡 为什么用 static final 常量？\n  • 代码中所有文件名统一引用，修改路径只需改一处\n  • 避免字符串散落在各个方法中导致维护困难\n  • final 保证常量不会被意外修改\n\n📌 后续步骤将逐个实现 showFileInfo()、readDiary() 等方法',
    code: 'package com.diary;\n\nimport java.io.*;\nimport java.text.SimpleDateFormat;\nimport java.util.Date;\nimport java.util.Scanner;\n\npublic class DiaryManager {\n    private static final String DIARY_FILE = "diary.txt";\n    private static final String LOG_FILE = "log.txt";\n    private static final String BACKUP_DIR = "backup";\n\n    // F01~F05 方法将在后续步骤中逐个实现 ↓\n}',
    highlight: '📌 3个常量 = 文件路径统一管理，新增文件路径也按此模式添加'
  },
  // ====== 第16页：编码步骤② showFileInfo + readDiary ======
  {
    title: '📝 编码步骤②：showFileInfo() + readDiary()',
    h3: 'Step3~4：File 元数据检查 + Scanner 文件读取',
    text: 'showFileInfo() 三步套路：\n  ① new File(DIARY_FILE) 创建文件对象\n  ② file.exists() 先检查文件是否存在\n  ③ 若存在 → file.length() 获取大小 + file.lastModified() 获取时间\n\nreadDiary() 防御式编程四步：\n  ① 先用 exists() 检查 → 不存在直接 return，不再执行\n  ② try(Scanner scan = new Scanner(file)) 自动资源管理\n  ③ while(scan.hasNextLine()) 逐行读取，加行号前缀显示\n  ④ 不需要手动 close() → try-with-resources 自动释放\n\n📌 关键区别：showFileInfo() 操作文件元数据（File类的 exists/length/lastModified），不读内容；readDiary() 读取文件内容（Scanner 逐行读取）',
    code: 'public void showFileInfo() {\n    File file = new File(DIARY_FILE);\n    System.out.println("是否存在: " + (file.exists() ? "✅是" : "❌否"));\n    if (file.exists()) {\n        System.out.println("文件大小: " + file.length() + " 字节");\n        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");\n        System.out.println("最后修改: " + sdf.format(new Date(file.lastModified())));\n    }\n}',
    code2: 'public void readDiary() {\n    File file = new File(DIARY_FILE);\n    if (!file.exists()) { System.out.println("❌ 文件不存在"); return; }\n    try (Scanner scan = new Scanner(file)) {     // 自动关闭\n        int n = 1;\n        while (scan.hasNextLine())\n            System.out.println("第" + (n++) + "行: " + scan.nextLine());\n    } catch (FileNotFoundException e) {\n        System.out.println("❌ 读取失败");\n    }\n}',
    highlight: '📌 showFileInfo() = File元数据 | readDiary() = Scanner读内容，两个方法测试前都先检查文件是否存在'
  },
  // ====== 第17页：编码步骤③ writeDiary + backup+log + FileDemo ======
  {
    title: '📝 编码步骤③：writeDiary + backup + log + FileDemo 菜单',
    h3: 'Step5~7：PrintWriter 写入 → 文件复制 → 控制台菜单',
    text: 'Step5 writeDiary()：PrintWriter + FileWriter 写入\n  • new PrintWriter(new FileWriter(DIARY_FILE, append)) → append=true 追加模式\n  • pw.println(content) 写入内容 → pw.flush() 刷新缓冲\n  • 写完后调用 log("✏️ 写日记") 自动记录操作日志\n\nStep6 backupDiary()：Scanner 读 + PrintWriter 写 = 文件复制\n  • 检查原文件是否存在 → 不存在提前 return\n  • 自动创建 backup/ 目录：new File(BACKUP_DIR).mkdirs()\n  • 用 try(Scanner;PrintWriter) 同时管理两个资源\n  • 文件名带时间戳：diary_20260315_143025.txt\n\nStep7 FileDemo 主菜单：while(true) + switch-case 循环\n  • new DiaryManager() 创建业务对象\n  • scanner.nextInt() 读取数字选择 → 注意后面要 nextLine() 消耗换行\n  • case 1~5 调用 manager 的 5 个方法 → case 0 退出',
    code: '// === Step5: writeDiary() 追加写入 ===\npublic void writeDiary(String content, boolean append) {\n    try (PrintWriter pw = new PrintWriter(\n            new FileWriter(DIARY_FILE, append))) {\n        pw.println(content);\n        pw.println("--- " + sdf.format(new Date()) + " ---");\n        pw.flush();\n        log("✏️ 写日记");\n    } catch (IOException e) {\n        System.out.println("❌ 写入失败：" + e.getMessage());\n    }\n}\n\n// === Step6a: backupDiary() 文件复制+时间戳 ===\npublic void backupDiary() {\n    File source = new File(DIARY_FILE);\n    if (!source.exists()) { System.out.println("❌ 日记不存在"); return; }\n    new File(BACKUP_DIR).mkdirs();  // 自动创建目录\n    String ts = new SimpleDateFormat("yyyyMMdd_HHmmss\").format(new Date());\n    File target = new File(BACKUP_DIR + File.separator +\n                           "diary_\" + ts + \".txt\");\n    try (Scanner r = new Scanner(source);          // 读源文件\n         PrintWriter w = new PrintWriter(new FileWriter(target))) {\n        while (r.hasNextLine()) w.println(r.nextLine());\n        w.flush();\n        log("📦 备份日记 → \" + target.getPath());\n    } catch (IOException e) {\n        System.out.println("❌ 备份失败");\n    }\n}\n\n// === Step6b: log() 追加写入日志 ===\nprivate void log(String action) {\n    String ts = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss\").format(new Date());\n    try (PrintWriter pw = new PrintWriter(\n            new FileWriter(LOG_FILE, true))) {     // true=追加\n        pw.println("[\" + ts + \"] \" + action);\n        pw.flush();\n    } catch (IOException e) {\n        System.out.println("⚠️ 日志写入失败");\n    }\n}',
    code2: '// === Step7: FileDemo.java 主菜单 ===\npublic class FileDemo {\n    private DiaryManager manager = new DiaryManager();\n    private Scanner scanner = new Scanner(System.in);\n\n    public void start() {\n        while (true) {\n            printMenu();\n            int choice = scanner.nextInt();\n            scanner.nextLine();  // 消耗换行符！\n            switch (choice) {\n                case 1 -> manager.showFileInfo();   // F01\n                case 2 -> manager.readDiary();      // F02\n                case 3 -> handleWriteDiary();       // F03\n                case 4 -> manager.backupDiary();    // F04\n                case 5 -> manager.showLog();        // F05\n                case 0 -> { System.out.println("再见！"); return; }\n            }\n        }\n    }\n    private void printMenu() {\n        System.out.println("1.📄查看文件  2.📖读日记");\n        System.out.println("3.✏️写日记    4.📦备份");\n        System.out.println("5.📋查看日志  0.🚪退出");\n    }\n    public static void main(String[] args) {\n        new FileDemo().start();\n    }\n}',
    warn: '⚠️ scanner.nextInt() 后必须 scanner.nextLine() 消耗换行符，否则下一次 nextInt() 读到空串',
    highlight: '📌 三步连贯：writeDiary 写入 → backupDiary 备份 → log 自动记录，FileDemo 菜单串联所有功能'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '🧪 系统测试要求（共 10 个测试用例）',
    h3: '手动运行 FileDemo.main() 验证各功能——控制台观察输出',
    table: {
      headers: ['用例', '测试名称', '类型', '操作', '预期结果'],
      rows: [
        ['TC-02', '文件信息—文件未创建', '🔶 boundary', '启动后按1', '显示"不存在: ❌ 否"'],
        ['TC-03', '写日记—正常写入', '✅ normal', '按3→输入内容→END', '日记文件创建，内容正确'],
        ['TC-04', '读取日记—正常读取', '✅ normal', '按2', '逐行显示日记内容带行号'],
        ['TC-08', '备份日记—正常备份', '✅ normal', '按4', 'backup/ 目录+时间戳文件'],
        ['TC-10', '综合流程测试', '🔄 integration', '写→读→追加→备份→日志→退出', '全流程无报错']
      ]
    },
    warn: '⚠️ 特别关注：文件未创建时的边界场景（TC-02），验证防御式编程是否生效！',
    highlight: '🎯 通过标准：10/10 用例全部通过，控制台无红色异常堆栈'
  },
  // ====== 第19页：提交要求 + 进阶挑战 ======
  {
    title: '📤 提交要求 + 进阶挑战',
    items: [
      '⏰ 截止时间: 当天 23:59',
      '📄 提交格式: 学号_姓名_实训7.docx / .pdf（仅提交实训报告）',
      '',
      '📋 实训报告包含:',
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
  }
];
window._slidesData = slides;

// ============================================================
//  逐字稿 — 每页AI配音讲解词（共19页，索引0~18对应第1~19页）
// ============================================================
var slideScripts = [
  // 第1页：封面
  '同学们好，欢迎来到今天的实训课程。大家有没有想过一个问题：我们在控制台里辛辛苦苦写了一段程序，运行结果出来之后，关掉控制台，那些数据就全没了，对吧？那有没有什么办法能把数据永久地保存下来呢？答案就是——文件操作。今天我们要学习的内容就是实训七——基于文件IO的日记管理系统。在这个实训里，我们会用到Java里面几个非常核心的类，包括File类、Scanner、PrintWriter，还有异常处理相关的知识。整个实训会带领大家从零开始，一步步完成一个完整的控制台日记管理程序。我特别想强调的是，文件操作是Java开发中最基础也是最实用的技能之一，几乎每一个Java程序员每天都会用到。好啦，废话不多说，我们正式开始今天的课程。',

  // 第2页：课程目标
  '好，这一页是本次课的学习目标，一共有六个。来，我们一个一个看。第一个目标：掌握File类的使用。File类能帮我们查看文件的元数据，比如说文件是否存在、文件有多大、什么时候修改过——这些信息在实际项目中非常常用。第二个目标：使用Scanner读取文本文件。大家之前用Scanner主要是从键盘读取输入，但今天我们会发现，传入一个File对象，Scanner就能逐行读取文件内容，非常方便。第三个目标：使用PrintWriter写入文本文件。这里要特别注意理解覆盖模式和追加模式的区别，很多同学就是在这里踩了坑。第四个目标：熟练使用try-catch处理异常。文件操作中可能会遇到各种意外，比如说文件不存在、磁盘空间不足，try-catch就是用来处理这些情况的。第五个目标：理解防御式编程的思想。简单来说就是四个字——先检查，再操作。在打开文件之前，先检查文件存不存在，而不是等出错了再处理。第六个目标：掌握三层架构的设计思想。把UI层、业务层和数据层分离开来，这样的代码结构更清晰、更容易维护。好，六个目标就是这样，大家要有针对性地去掌握。',

  // 第3页：项目背景
  '在动手写代码之前，我们先来聊聊这个项目的背景。现在是二零二六年，数字化校园建设正在全国高校如火如荼地推进，学生的日常管理也逐渐从纸质转向了电子化。但是，我们做了一次调研，发现了一个很有意思的现象：大多数同学还是习惯用零散的记事本文件来记录信息——今天记一个备忘录，明天写一个待办事项，文件散落在桌面上，没有统一的管理工具。更严重的问题是备份。校学生会做过一个调查，大约百分之七十二的同学都在使用记事本记录笔记，而超过四成的同学曾经因为误删或者硬盘故障丢失过重要文件。百分之四十啊，这个比例相当高了。所以学生会发起了校园数字笔记计划，号召同学们开发自己的日记管理工具。你的任务呢，就是基于Java的文件IO技术，开发一套简单但是实用的日记管理系统，让你能方便地查看文件信息、写日记、读日记，还能一键备份。听起来是不是挺有意思的？好，我们来看看具体怎么做。',

  // 第4页：技术栈总览
  '好，这一页是整个实训的技术栈概览。一共涉及六个核心技术点，不多，但每一个都很重要。第一个，File类，你可以把它理解成文件和路径的操作员，它能帮我们检查文件是否存在、获取文件大小、创建目录等等。第二个，Scanner，这个大家其实不陌生了，之前我们用它在控制台读取键盘输入，今天它还有另外一个身份——文件读取器。第三个，PrintWriter，这是Java提供给我们的便捷写入工具，打印数据到文件就像输出到控制台一样简单，提供println方法。第四个，try-catch，它是Java异常处理机制的基石。文件操作中可能会出现各种意外情况，比如文件不存在、磁盘满了、权限不够，try-catch就是用来安全处理这些意外的。第五个，追加写入模式，通过在FileWriter构造函数的第二个参数传入true来实现，写日记和记录日志的时候会用到。第六个，try-with-resources，这是Java七引入的一个非常实用的语法糖，能在代码块结束时自动关闭资源，省去手动close的麻烦。这六个技术点会贯穿整个实训，大家一定要熟练掌握。好，接下来我们一个一个来看。',

  // 第5页：知识点① File类
  '先来看第一个知识点——File类。File类在java点io包下面，它是文件和目录路径名的抽象表示。这里有一个非常关键的概念，大家一定要理解：new File只是创建了一个路径对象，它不会访问磁盘，也不会检查文件到底存不存在。我打个比方，就好像你在快递单上写了一个收件地址，但快递还没有发出去，你写的只是一个地址，不代表那个地址真的有东西。只有当你调用了File对象的具体方法时，才会触发真正的磁盘操作。举个例子，调用exists方法，Java虚拟机会去磁盘上看看这个路径到底有没有对应的文件。调用length方法，返回文件大小，单位是字节。调用lastModified，返回文件最后修改时间的时间戳，大家可以用SimpleDateFormat把它格式化成我们看得懂的日期。还有mkdirs方法，注意是带s的，可以创建多级目录，比如a斜杠b斜杠c，而mkdir只能创建一级目录。另外还有isFile和isDirectory，用来区分是文件还是目录。掌握这些方法，你就拥有了操作文件系统的基本能力。好，这是第一个知识点。',

  // 第6页：知识点② 使用Scanner读取文件
  '接下来看第二个知识点——使用Scanner读取文件。Scanner这个类大家之前用过，最常见的方式就是从标准输入读取：new Scanner传入System点in，对吧？但Scanner的能力远不止于此。它的构造函数可以接受一个File对象，然后它就会把文件内容当作数据源，逐行进行读取。标准用法分为三步，大家要记牢。第一步，创建Scanner对象，把File对象传进去。这里要注意了，这个构造函数会抛出FileNotFoundException，所以必须用try-catch把它包起来，否则编译器会报错，因为FileNotFoundException是一个受检异常。第二步，进入一个while循环，用hasNextLine方法判断是否还有下一行，如果有，就用nextLine方法读取当前这一行的内容。第三步，读取完毕之后，调用close方法关闭Scanner，释放系统资源。我给大家总结一下这个三步流程：创建、循环读取、关闭。大家在写任何文件读取操作的时候，都可以套用这个模板。好，这是第二个知识点。',

  // 第7页：知识点③ 使用PrintWriter写入文件
  '第三个知识点——PrintWriter写入文件。PrintWriter是Java提供的一个非常方便的字符输出流，它对FileWriter进行了包装，提供了我们最喜欢的println方法。什么意思呢？就是说，向文件写入内容可以像在控制台输出一样简单，调用println就行了，它会自动在末尾加上换行符。PrintWriter的构造函数可以直接接受一个File对象，也可以接受一个文件路径的字符串。但是有一点要特别注意：默认情况下，每次创建PrintWriter时，它会清空文件原有的内容再开始写入，这叫覆盖模式。那如果我不想覆盖，想往文件的末尾追加内容，怎么办呢？那就需要用另外一个构造函数了：new PrintWriter，然后传入new FileWriter，文件路径，然后true。这个true就是开启追加模式的开关。还有一点非常重要，写入操作完成之后，一定要先调用flush方法刷新缓冲区，再调用close方法关闭流。我见过很多初学者犯的错误，就是忘记调用flush，结果数据看起来写入了，但实际上还留在内存缓冲区里，程序一退出，数据就丢了。所以一定要养成好习惯：写完数据，先flush，再close。',

  // 第8页：知识点④ try-catch异常处理
  '第四个知识点——try-catch异常处理。在Java的文件IO操作中，有两个受检异常是我们必须处理的，逃不掉的。第一个是FileNotFoundException，当文件不存在的时候，Scanner和FileInputStream这些类的构造函数都会抛出这个异常。第二个是IOException，当我们对文件进行读写操作的时候，如果出现了IO错误，比如说磁盘损坏、权限不够、文件被其他程序占用等等，就会抛出IOException。Java的编译器对受检异常是非常严格的，它要求我们必须在代码中显式地处理，要么用try-catch捕获并处理，要么在方法签名上用throws关键字继续往上抛。另外呢，我想跟大家分享一个非常重要的编程理念，叫做防御式编程。什么意思呢？就是在做文件操作之前，先用File类的exists方法检查一下文件是否存在，如果不存在，就直接给出友好的提示信息，而不是贸然打开一个不存在的文件，等着它抛出异常。大家想想，这两种方式哪种更好？显然是前者。防御式编程的核心理念就是：与其在运行时发生错误，不如在操作之前就主动规避风险。这是一个非常非常重要的编程素养，希望大家能记住。',

  // 第9页：知识点⑤ 追加写入模式详解
  '第五个知识点——追加写入模式。刚才在讲PrintWriter的时候我们提到过，FileWriter有两种工作模式，一种是覆盖，一种是追加。默认情况下是覆盖模式，也就是说每次创建一个新的FileWriter，它会先把文件原本的内容清空，然后从头开始写。而追加模式呢，就是在构造函数的第二个参数传入true，表示在文件末尾接着写，原有的内容会被保留下来。在我们这个日记管理系统中，有两个典型的场景需要使用追加模式。第一个是写日记功能：每次用户写一篇新日记，新的内容应该追加到diary点txt的末尾，而不是把之前写的日记给覆盖掉，不然用户写一条之前的就没了，那肯定不行。第二个是日志记录：每次用户执行一个操作，比如查看了文件信息、读了一篇日记，都要在log点txt中追加一条日志记录，包括操作类型和操作发生的时间。这两种都是非常典型的追加写入的应用场景。大家在实际开发中要根据需求来判断用覆盖还是追加，选错了模式可能会造成数据的丢失哦。',

  // 第10页：知识点⑥ try-with-resources
  '第六个知识点——try-with-resources自动资源管理。这个特性是Java七引入的，非常实用。在传统的IO操作中，我们必须在finally块中手动关闭资源，代码写起来又长又啰嗦，而且很容易遗漏。我给大家举个例子，传统写法是这样的：先try，然后在finally里面调用close。但如果多个资源都要关闭，代码就会变得很臃肿。try-with-resources的语法就优雅多了：在try关键字后面的括号里声明一个或多个资源，这些资源必须实现了AutoCloseable接口。当try代码块执行完毕之后，不管正常结束还是中途抛出异常，这些资源都会被自动关闭，而且关闭的顺序和声明的顺序相反。如果有多个资源，用分号隔开就行了。这样做的好处非常明显：代码更简洁了，不会忘记关闭资源了，异常处理也更安全了。不过要提醒大家，不是所有对象都能放在try-with-resources的括号里的，只有那些实现了AutoCloseable接口的类才可以。另外，在文件路径处理方面，建议大家使用File点separator或者File点separatorChar来代替硬编码的斜杠或者反斜杠，这样代码可以自动适应Windows和Linux不同的路径分隔符，真正做到一次编写、到处运行。好，技术知识点就全部讲完了。',

  // 第11页：功能结构总览
  '好，技术知识点全部讲完了，我们来整体看一下这个系统的功能结构。这一页展示的是一个功能脑图，大家可以看到，整个系统围绕三大模块来展开，一共包含六个功能。核心模块有三个。第一个是文件信息查看，功能是检查diary点txt文件是否存在、文件有多大、什么时候修改过。第二个是读取日记，打开diary点txt文件，把里面的内容读出来，显示在控制台上。第三个是写日记，用户输入日记内容，然后以追加模式写入到diary点txt中。辅助模块有两个：一个是备份日记，把diary点txt复制一份，文件名的末尾带上当前的日期，方便区分。另一个是查看日志，把log点txt里的操作记录显示出来。此外还有一个系统功能，就是退出程序。核心功能是必须要完成的，辅助功能呢，作为选做内容，学有余力的同学可以深入尝试。大家可以看到，这个功能结构虽然简单，但它体现了非常清晰的模块化设计思想，每个功能都独立、职责单一，这正是好代码的共性。好，接下来我们看看类图。',

  // 第12页：UML类图
  '接下来我们看UML类图。这张图展示了系统的整体架构，看起来可能有点抽象，但别担心，我来给大家一一拆解。大家可以看到，图中主要涉及五个元素。先看左边，是FileDemo类，它位于UI层，也就是用户界面层，主要负责菜单的展示、接收用户的输入、以及把用户的操作指令分发给对应的功能模块。它的核心是一个run方法，里面是一个while循环配合switch语句来实现功能的导航。再看中间，是DiaryManager类，它位于业务层，封装了所有的文件IO操作。它对外暴露了六个静态方法，分别对应我们前面讲到的六个功能。注意，是静态方法哦，这样调用起来很方便，不需要创建对象。再看右边，是Java标准库中的三个核心类：File、Scanner和PrintWriter，它们属于IO层，也就是数据层。这三层之间的关系是怎样的呢？FileDemo调用DiaryManager，DiaryManager再调用标准库的File、Scanner和PrintWriter来完成具体的文件操作。这就是一个非常经典的三层架构设计，核心思想就是：各层各司其职，上层依赖下层。大家以后做任何Java项目，都可以用这个思路来组织代码，会让你的代码结构非常清晰。',

  // 第13页：类职责详解
  '这一页是类职责的详细说明，我们来深入看一下。先来说DiaryManager，它是整个系统的业务核心，封装了六项文件操作。每一项操作都是一个静态方法，这样的设计便于调用，不需要实例化对象，直接用类名点方法名就可以了。DiaryManager内部会创建File、Scanner、PrintWriter这些对象来完成具体的操作。它负责处理所有的IO异常，也就是说，调用DiaryManager的人不需要关心文件操作的底层细节，只需要调用方法，传入参数，然后拿结果就行了。再来看FileDemo，它是表现层的类，负责和用户打交道。它有一个main方法作为程序的入口，还有一个run方法实现主循环。在run方法里面，它先打印出功能菜单，然后用Scanner读取用户输入的选项数字，再用switch语句根据用户的选择去调用DiaryManager中对应的静态方法。注意，FileDemo本身不直接操作文件，它只负责把用户说的事情告诉DiaryManager。那么三层架构的核心思想是什么呢？就是职责分离。DiaryManager不需要知道用户是怎么输入的，它只关心文件怎么操作。FileDemo也不需要知道文件是怎么读写的，它只关心怎么跟用户对话。这样一来，每一层的修改都不会影响到其他层，代码的可维护性就大大提高了。希望大家通过这个实训，能真正理解三层架构的精髓。',

  // 第14页：实验流程
  '这一页是实验流程，一共八个步骤，我建议总用时控制在一百三十分钟左右。第一步，创建项目和包结构，五分钟。打开你的IDE，新建一个Java项目，然后在src目录下创建com点diary这个包。第二步，编写框架定义常量，十分钟。完成DiaryManager的类结构，定义好三个文件路径常量：日记文件路径、日志文件路径、备份目录的路径。第三步，实现文件信息查看功能，十五分钟。在DiaryManager中编写showFileInfo方法，使用File类来获取文件的元数据。第四步，实现读取日记功能，二十分钟。编写readDiary方法，使用Scanner逐行读取diary点txt的内容。第五步，实现写日记功能，二十五分钟。编写writeDiary方法，使用PrintWriter以追加模式写入。第六步，实现备份和日志功能，二十五分钟。编写backupDiary和log方法，实现文件的复制和操作记录的追加。第七步，实现菜单交互，二十分钟。在FileDemo中编写run方法，实现菜单循环和功能分发。第八步，运行测试和验证，十分钟。运行程序，逐一验证所有功能是否都能正常工作。建议大家按照这个顺序一步一步来，不要跳步，每一步完成之后确认没有问题再进入下一步。',

  // 第15页：编码步骤① 搭建框架
  '好，现在进入实操环节。我们来看第一步——搭建框架。首先，在你的IDE中创建一个新的Java项目，然后在src目录下创建包，包名叫com点diary。接下来，在这个包中创建两个Java类，一个是DiaryManager，一个是FileDemo。先编写DiaryManager的框架。在类的第一行导入需要用到的类，包括java点io点File、java点io点PrintWriter、java点io点FileWriter、java点io点Scanner，还有java点io点IOException，以及java点text点SimpleDateFormat和java点util点Date。然后在类中定义三个静态常量：DIARY_FILE、LOG_FILE和BACKUP_DIR，分别表示日记文件的路径、日志文件的路径和备份目录的路径。这里我特别想强调一下：一定要把文件路径定义成常量，而不是在每个方法里面硬编码字符串。这样做有什么好处呢？如果以后要修改文件路径，只需要改常量定义这一处就行了，所有用到的地方都会自动更新。这就是我们编程中常说的一条重要原则——DRY原则，全称是Don\'t Repeat Yourself，不要重复自己。好，框架搭好之后，我们就可以开始实现具体的功能了。',

  // 第16页：编码步骤② 信息查看与日记读取
  '第二步，实现文件信息查看和日记读取这两个功能。我们先看showFileInfo方法。这个方法的作用是查看diary点txt的元数据信息。具体怎么写呢？第一步，创建一个File对象，把DIARY_FILE常量传进去。第二步，调用File对象的exists方法，判断文件是否存在。如果不存在，直接输出提示信息说文件还不存在，然后return返回。如果存在，就继续调用length方法获取文件的大小，调用lastModified方法获取文件的最后修改时间，然后把这些信息格式化输出到控制台。再看readDiary方法。这个方法采用的就是我们前面讲过的防御式编程思路。首先用File的exists方法检查文件是否存在，如果不存在，提示用户请先写一篇日记再读取，然后返回。如果存在，就用try-with-resources创建一个Scanner，然后在while循环中用hasNextLine判断、用nextLine读取，逐行把日记的内容输出到控制台。注意，这里用的是try-with-resources，所以不需要手动调用close方法，资源会在try代码块执行完毕之后自动释放。使用try-with-resources比传统的try-catch-finally写法要简洁很多，而且更安全，不会因为忘记关闭资源而导致资源泄漏。好，这两个方法实现之后，大家可以先编译测试一下。',

  // 第17页：编码步骤③ 完整实现与菜单
  '第三步，完成剩余功能的实现。先写writeDiary方法，这个方法接收用户输入的日记内容作为参数。使用PrintWriter，注意要使用追加模式，也就是new PrintWriter，里面传入new FileWriter，参数是DIARY_FILE常量和true。调用println写入内容，然后调用flush刷新缓冲区，再调用close关闭流。然后是backupDiary方法，这个方法用来备份日记。首先生成一个带时间戳的备份文件名，比如diary_2026_05_27点txt这种格式。然后用Scanner读取源文件diary点txt的内容，再用PrintWriter写入到目标备份文件中，这样就实现了文件复制。接下来是log方法，它接收一个操作描述作为参数，获取当前时间，然后以追加模式写入到log点txt中。最后是FileDemo类的run方法，这是程序的入口逻辑。使用一个while循环，保证程序不会只执行一次就退出。在循环内部，先打印功能菜单，然后使用Scanner读取用户输入的选项数字。这里有一个小陷阱要提醒大家：在调用nextInt读取数字之后，一定要再调用一次nextLine来消耗掉输入缓冲区的换行符，否则下一次调用nextLine会直接读到空字符串，程序就会跳过输入，表现得很奇怪。很多同学的程序都出过这个问题。之后用switch语句根据用户的选择，调用DiaryManager中对应的方法，当用户输入0时，输出感谢信息，然后break跳出循环，程序就结束了。',

  // 第18页：测试要求
  '这一页是测试要求。本轮测试一共包含十个测试用例，需要大家手动运行FileDemo程序来逐一验证。我们先来看前五个用例。用例一：首次查看文件信息。这时候diary点txt还没有创建，系统应该提示文件不存在，而不是抛出异常。用例二：首次读取日记。同样文件不存在，应该给出友好的提示信息。用例三：写一条新日记，然后确认内容能够正确写入到文件中。用例四：再次查看文件信息，这时候文件应该已经存在了，大小和修改时间应该正确显示。用例五：读取日记，确认刚才写入的内容能够正确读出来。好，再看后五个用例。用例六：追加第二条日记，确认新内容追加到了文件的末尾，而不是覆盖了之前写的第一条。用例七：再次读取日记，确认两条内容都能正确显示。用例八：执行备份功能，然后检查备份目录下面是不是有新的备份文件生成。用例九：查看日志文件，确认每次操作都有对应的日志记录。用例十：输入0退出程序，确认程序能正常结束，不会卡住或者报错。特别提醒大家，要注意边界场景的测试——文件不存在的时候、文件内容为空的时候、还有连续多次写入的情况，这些最容易暴露出程序的问题。通过的标准是十个用例全部通过，控制台没有出现红色的异常堆栈信息。',

  // 第19页：提交要求与进阶挑战
  '最后，我们来看提交的要求和进阶挑战。关于提交时间，截止日期是课程当天晚上的二十三点五十九分，也就是午夜之前。请大家通过学习平台提交作业，文件名的格式是学号加姓名加实训七，中间用下划线连接。实训报告需要包含以下几个部分：第一部分是项目概述，简单介绍你的项目是做什么的。第二部分是类的设计说明，说清楚每个类的作用以及它们之间的关系。第三部分是核心功能的代码展示，贴上关键方法的代码。第四部分是运行截图，展示程序运行的效果。第五部分是实训总结，谈谈你在实训过程中学到了什么、遇到了什么困难、是怎么解决的。特别提醒，运行截图要有代表性，要覆盖程序运行前、运行中、运行后各个阶段的界面。除了基本要求之外，还有三个进阶挑战供学有余力的同学选择完成。挑战一：实现删除日记文件的功能，调用File类的delete方法就可以了，很简单。挑战二：实现统计日记字数的功能，读取文件内容之后计算字符数。挑战三：实现简易的加密日记功能，把内容做一个简单的位移加密，比如每个字符的ASCII码加一个固定值，然后再写入文件。虽然不难，但是很有意思。最后送给大家一句话：文件IO是Java开发的基础技能，它不只是简单的读写操作，更是数据安全和持久化的基石。掌握了文件操作，你就拥有了让数据在程序运行结束之后依然存活的能力。好啦，本次实训课到这里就结束了，谢谢大家，我们下次再见。'
];

// 字幕数据由 voice7/slide_subtitles.js 提供（加载自 slideSubtitles 全局变量）
var slideSubtitles = window.slideSubtitles || [];

const container = document.getElementById('slides');
let current = 0;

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
  var isGrid = stepsArr.length >= 6;
  var gridClass = isGrid ? ' steps-grid' : '';
  let html = '<div class="steps-flow' + gridClass + '">';
  stepsArr.forEach(function(s, i) {
    var num = s.num || (i + 1);
    var color = stepColors[i % stepColors.length];
    var border = stepBorder[i % stepBorder.length];
    var style = isGrid
      ? 'border-top-color:' + border + ';background:' + color
      : 'border-color:' + border + ';background:' + color;
    html += '<div class="step-card" style="' + style + '">'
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
  function priorityClass(desc) {
    if (!desc) return 'mid';
    if (desc.indexOf('高') !== -1 || desc.indexOf('必做') !== -1) return 'high';
    if (desc.indexOf('低') !== -1) return 'low';
    return 'mid';
  }
  function escape(s) { return escapeHtml(s || ''); }
  var h = '<div class="d-tree">';
  // Root
  h += '<div class="d-root">' + escape(data.name) + '</div>';
  // Children (branches)
  if (data.children && data.children.length) {
    h += '<div class="d-branches">';
    data.children.forEach(function(b) {
      var pc = b.priority || priorityClass(b.desc);
      h += '<div class="d-branch ' + pc + '">';
      // Module card
      h += '<div class="d-module">';
      h += '<span class="d-mod-name">' + escape(b.name) + '</span>';
      if (b.desc) h += '<span class="d-mod-desc">' + escape(b.desc) + '</span>';
      h += '</div>';
      // Feature items
      if (b.children && b.children.length) {
        h += '<div class="d-items">';
        b.children.forEach(function(c) {
          h += '<div class="d-item">';
          h += '<span class="d-item-name">' + escape(c.name) + '</span>';
          if (c.desc) h += '<span class="d-item-desc">' + escape(c.desc) + '</span>';
          h += '</div>';
        });
        h += '</div>';
      }
      h += '</div>';
    });
    h += '</div>';
  }
  h += '</div>';
  return h;
}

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
      lines.push('        ' + sig);
    });
    // 方法：简化参数列表（去掉参数名只保留类型）
    cls.methods.forEach(function(m) {
      var sig = m.sig;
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
  console.log('[UML] Generated Mermaid text:\n' + fullText);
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
    }).catch(function(e) {
      if (loadingEl) loadingEl.style.display = 'none';
      showMermaidError(slide, container, e.message || '渲染异常');
    });
  }

  function showMermaidError(slide, container, msg) {
    var errEl = slide.querySelector('.mermaid-error');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.className = 'mermaid-error';
      container.parentNode.insertBefore(errEl, container.nextSibling);
    }
    errEl.innerHTML = '⚠️ Mermaid 渲染失败：' + msg
      + '<br><small>源文本：</small><pre style="font-size:13px;text-align:left;max-height:120px;overflow:auto;background:rgba(255,0,0,.1);padding:6px;border-radius:4px;margin-top:4px">'
      + escapeHtml(container.textContent || '') + '</pre>';
    errEl.style.display = 'block';
  }

  // Mermaid 可能还没加载好，重试最多 5 次
  if (typeof mermaid === 'undefined') {
    var retries = 0;
    var timer = setInterval(function() {
      retries++;
      if (typeof mermaid !== 'undefined' || retries >= 5) {
        clearInterval(timer);
        doRender();
      }
    }, 1000);
    return;
  }
  doRender();
}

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
  if (s.diagram === 'uml' && s.umlData) {
    body = body + '<div class="mermaid-container"><div class="zoom-hint">🔍 滚轮缩放 · 拖拽平移</div><div class="mermaid-loading">⏳ Mermaid 渲染中...</div><pre class="mermaid">'
      + buildUMLMermaidText(s.umlData) + '</pre></div>';
  }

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

// === MP3配音 & 字幕同步引擎（edge-tts 生成） ===
var audio = null;           // <audio> 播放器
var subtitles = [];         // 当前页字幕数据
var isPlaying = false;
var currentSpeed = 1.0;
var currentPage = 1;
var rafSubIdx = -1;         // 当前字幕索引
var subAnimId = null;       // rAF handler

// 预加载音频文件（非关键，优化体验）
function preloadMP3(pageNum) {
  if (!audio) {
    audio = document.createElement('audio');
    audio.preload = 'auto';
    audio.addEventListener('timeupdate', onAudioTimeUpdate);
    audio.addEventListener('ended', function() { stopSpeaking(); });
    audio.addEventListener('error', function() {
      // MP3 文件可能不存在，静默忽略
    });
    document.body.appendChild(audio);
  }
  var n = pageNum < 10 ? '0' : '';
  audio.src = 'voice7/slide_' + n + pageNum + '.mp3';
  audio.playbackRate = currentSpeed;
}

function stopSpeaking() {
  if (audio) { audio.pause(); audio.currentTime = 0; }
  if (subAnimId) { cancelAnimationFrame(subAnimId); subAnimId = null; }
  isPlaying = false;
  rafSubIdx = -1;
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  var container = document.getElementById('subtitle-text').closest('.subtitle-container');
  if (container) container.style.display = 'none';
}

function loadSlideAudio(pageNum) {
  stopSpeaking();
  currentPage = pageNum;
  rafSubIdx = -1;

  subtitles = (typeof slideSubtitles !== 'undefined' && slideSubtitles[pageNum - 1]) || [];

  var n = pageNum < 10 ? '0' : '';
  preloadMP3(pageNum);

  var container = document.getElementById('subtitle-text').closest('.subtitle-container');
  if (container) container.style.display = 'none';
  var display = document.getElementById('subtitle-text');
  if (display) display.innerHTML = '';
}

function onAudioTimeUpdate() {
  if (!audio || !subtitles || subtitles.length === 0) return;
  var currentTime = audio.currentTime;
  var newIdx = -1;

  for (var i = subtitles.length - 1; i >= 0; i--) {
    if (currentTime >= subtitles[i].start) { newIdx = i; break; }
  }
  while (newIdx + 1 < subtitles.length && currentTime >= subtitles[newIdx + 1].start) {
    newIdx++;
  }

  if (newIdx !== rafSubIdx) {
    rafSubIdx = newIdx;
    var sub = subtitles[rafSubIdx];
    if (sub) {
      var display = document.getElementById('subtitle-text');
      if (display) {
        var ctn = display.closest('.subtitle-container');
        if (ctn) ctn.style.display = 'block';
        display.innerHTML = sub.lines.map(function(l) {
          return '<span class="sub-line">' + l + '</span>';
        }).join('');
      }
    }
  }
}

function subSyncLoop() {
  if (!isPlaying || !audio || audio.paused) { subAnimId = null; return; }
  onAudioTimeUpdate();
  subAnimId = requestAnimationFrame(subSyncLoop);
}

function togglePlay() {
  if (typeof slideSubtitles === 'undefined' || !slideSubtitles[currentPage - 1]) {
    console.warn('第' + currentPage + '页没有字幕数据');
    return;
  }

  var n = currentPage < 10 ? '0' : '';
  var mp3Path = 'voice7/slide_' + n + currentPage + '.mp3';

  // 如果正在播放 → 暂停
  if (audio && !audio.paused) {
    audio.pause();
    isPlaying = false;
    if (subAnimId) { cancelAnimationFrame(subAnimId); subAnimId = null; }
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
    return;
  }

  // 如果已暂停且已有音频数据 → 继续
  if (audio && audio.paused && audio.src && audio.currentTime > 0 && audio.src.indexOf('slide_' + n + currentPage) > 0) {
    audio.play();
    isPlaying = true;
    subAnimId = requestAnimationFrame(subSyncLoop);
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '⏸ 讲解'; btn.classList.add('playing'); }
    return;
  }

  // 全新播放
  stopSpeaking();

  if (!audio) {
    audio = document.createElement('audio');
    audio.preload = 'auto';
    audio.addEventListener('timeupdate', onAudioTimeUpdate);
    audio.addEventListener('ended', function() { stopSpeaking(); });
    document.body.appendChild(audio);
  }

  audio.src = mp3Path;
  audio.playbackRate = currentSpeed;

  subtitles = slideSubtitles[currentPage - 1] || [];

  var self = this;
  audio.play().then(function() {
    isPlaying = true;
    subAnimId = requestAnimationFrame(subSyncLoop);
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '⏸ 讲解'; btn.classList.add('playing'); }
  }).catch(function(err) {
    console.warn('MP3播放失败:', err);
  });
}

function setSpeed(speed) {
  currentSpeed = speed;
  if (audio) audio.playbackRate = speed;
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
  // 字幕数据由 voice7/slide_subtitles.js 提供
  setTimeout(function() { renderMermaidSlide(0); }, 100);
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
    setTimeout(function() {
      renderMermaidSlide(idx);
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
