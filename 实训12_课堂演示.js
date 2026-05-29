// ============================================================
//  幻灯片数据 —— 实训12：多线程编程——火车站售票系统
// ============================================================
console.log('🟢 JS文件开始执行: 时间戳=' + Date.now());
try {
  window._slidesReady = false;
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🚂 实训12：多线程编程——火车站售票系统',
    subtitle: '基于 Java Thread + Runnable + synchronized 的并发售票模拟',
    meta: '⏱ 240分钟 | 🎓 Java面向对象编程实训',
    tagline: '"一锁解千愁，三窗不乱票"',
    badge: '📦 实训项目12',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 掌握两种线程创建方式：继承 Thread 与实现 Runnable',
      '✅ 理解线程的 5 种生命周期状态（新建→就绪→运行→阻塞→终止）',
      '✅ 用 Thread.sleep() 控制线程执行节奏，模拟并发场景',
      '✅ 识别竞态条件（Race Condition）导致的重复票/超卖/负数票三种异常',
      '✅ 用 synchronized 同步代码块解决线程安全问题',
      '✅ 理解不加锁 vs 加锁的对比分析——从"混乱"到"有序"的工程思维'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    storyCards: [
      { icon: '🚉', title: '现状问题', text: '2026年春运，长沙火车站售票系统频频出现"一票多卖"故障——同一张票被卖给多个乘客、票卖完了还在卖、甚至出现负数票！' },
      { icon: '🔍', title: '根因分析', text: '刘组长发现这是典型的多线程竞态条件问题：3个售票窗口（线程）同时操作共享票池，没有同步机制保护。' },
      { icon: '💡', title: '实验方案', text: '在实验室搭建简化版售票模拟系统：3个窗口销售50张票。先不加锁"复现问题"，再加锁"解决问题"，直观对比。' },
      { icon: '👨‍💻', title: '你的角色', text: '初级Java开发工程师，240分钟内完成多线程售票系统的编码与对比测试，提交实训报告。' }
    ],
    highlight: '🌟 不加锁 = 三个窗口抢同一个票箱，手忙脚乱丢票数不清 → 加锁 = 三个窗口轮流用票箱，钥匙交给谁谁操作，账目清清楚楚'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['Thread 类继承', '创建线程', 'OddPrinter／EvenPrinter 继承 Thread 重写 run()'],
        ['Runnable 接口', '创建线程', 'TicketSeller 实现 Runnable，3个窗口共享实例'],
        ['start() 方法', '启动线程', '调用 start() 创建新线程，不能调 run()！'],
        ['Thread.sleep()', '线程休眠', 'sleep(10) 让奇偶交替，sleep(50) 让竞态更明显'],
        ['synchronized', '同步锁', 'synchronized(this) 包裹检查-卖票-减票三步为原子操作'],
        ['多线程对比', '工程实践', '不加锁版 vs 加锁版：同一套代码，加一把锁就稳定了']
      ]
    },
    warn: '⚠️ 本实训必须对比不加锁和加锁两种方案——只有对比才能理解 synchronized 的价值！'
  },
  // ====== 第5页：知识点① 线程的两种创建方式 ======
  {
    title: '📖 知识点①：线程的两种创建方式',
    h3: '方式一：继承 Thread',
    code: 'class OddPrinter extends Thread {\n    @Override\n    public void run() {\n        for (int i = 1; i <= 100; i += 2) {\n            System.out.println("奇数: " + i);\n        }\n    }\n}\n// 启动\nnew OddPrinter().start();',
    h4: '方式二：实现 Runnable',
    text2: 'Runnable 的优点：Java 单继承，接口更灵活；多个 Thread 可共用同一 Runnable 实例实现数据共享',
    code2: 'class TicketSeller implements Runnable {\n    @Override\n    public void run() {\n        // 售票逻辑\n    }\n}\n// 启动（共享实例）\nTicketSeller seller = new TicketSeller();\nnew Thread(seller).start();',
    desc: '💡 Thread 适合独立线程（奇偶打印），Runnable 适合共享数据的场景（3个窗口共享票池）'
  },
  // ====== 第6页：知识点② 线程生命周期 ======
  {
    title: '📖 知识点②：线程生命周期（5种状态）',
    h3: '新建(New) → 就绪(Runnable) → 运行(Running) → 阻塞(Blocked) → 终止(Terminated)',
    text: '核心流转：start() 使新建→就绪，CPU调度使就绪→运行，run()结束→终止。sleep()/竞争锁失败→阻塞→等待结束后→就绪',
    table: {
      headers: ['状态', '触发条件', '说明'],
      rows: [
        ['新建', 'new Thread()', '线程对象已创建，尚未启动'],
        ['就绪', 'start() / sleep结束 / 获取锁', '等待 CPU 调度执行'],
        ['运行', 'CPU 调度选中', '正在执行 run() 中的代码'],
        ['阻塞', 'sleep() / 竞争锁失败 / wait()', '暂时停止执行，条件满足后回就绪'],
        ['终止', 'run() 结束 / 未捕获异常', '线程生命周期结束，不能重新 start()']
      ]
    },
    warn: '⚠️ run() 结束后的线程不能重新 start()——会抛 IllegalThreadStateException！'
  },
  // ====== 第7页：知识点③ Thread.sleep() ======
  {
    title: '📖 知识点③：Thread.sleep() 方法',
    h3: '让当前线程从运行状态进入阻塞状态，指定时间后回到就绪状态',
    text: '• Thread.sleep(毫秒) 让线程休眠指定毫秒数\n• 必须在 run() 内部用 try-catch 包裹 InterruptedException\n• sleep() 不释放已持有的锁（与 wait() 不同）\n• sleep(0) 相当于 yield()，让出 CPU 但不阻塞',
    table: {
      headers: ['休眠时间', '效果'],
      rows: [
        ['10ms', '奇偶交替打印——每个数字打印后短暂让出 CPU'],
        ['50ms', '模拟出票耗时，让竞态条件更容易出现（重复票/负数票）'],
        ['0ms', '相当于 yield()，让出 CPU 但不休眠'],
        ['不写 sleep()', '线程可能连续执行很久才被切换']
      ]
    },
    warn: '⚠️ sleep() 在同步块内部时不释放锁！sleep 在 synchronized 块内 = 其他线程干等'
  },
  // ====== 第8页：知识点④ 竞态条件 ======
  {
    title: '📖 知识点④：竞态条件（Race Condition）',
    h3: '多个线程同时访问共享资源，结果依赖于线程的精确执行顺序（非确定性）',
    table: {
      headers: ['现象', '表现', '原因'],
      rows: [
        ['🔴 重复票', '两行输出显示"剩余 49"', '两个线程同时读到 tickets=50，都减到了 49'],
        ['🔴 超卖', '总输出行数 > 50', '多个线程同时进入 while 循环，各自减了一次'],
        ['🔴 负数票', '输出"剩余 -1"', 'while(tickets>0) 检查通过后，多个线程都执行了 --tickets']
      ]
    },
    text2: '三个必要条件：① 共享资源（tickets 被多线程共享）② 非原子操作（检查→打印→减票三步不连续）③ 调度非确定（线程切换在任意时刻发生）',
    warn: '⚠️ 不加锁版跑第一次可能看不到问题——多运行几次！sleep(50) 让竞态条件更容易出现'
  },
  // ====== 第9页：知识点⑤ synchronized ======
  {
    title: '📖 知识点⑤：synchronized 同步机制',
    h3: '保证同一时刻只有一个线程能进入被保护的代码块——其他线程必须等待锁释放',
    text: '• 锁对象必须是 3 个线程共享的同一个 Runnable 实例\n• break 必须在同步块内部——否则无法退出循环\n• sleep() 必须在同步块外部——锁内休眠导致"伪多线程"',
    table: {
      headers: ['对比项', '同步代码块', '同步方法'],
      rows: [
        ['写法', 'synchronized (this) { ... }', 'private synchronized void sell() { ... }'],
        ['锁范围', '仅包裹必要代码（粒度细）', '整个方法（粒度粗）'],
        ['锁对象', '显式指定（this / 其它对象）', '隐式为 this'],
        ['推荐', '✅ 大部分场景', '方法只有几行时适用']
      ]
    },
    desc: '💡 加锁版的三个关键点：锁共享对象 / break 在锁内 / sleep 在锁外'
  },
  // ====== 第10页：知识点⑥ 锁的粒度选择 ======
  {
    title: '📖 知识点⑥：锁的粒度选择',
    h3: '❌ 粒度太粗：锁住整个 run()',
    code: 'public void run() {\n    synchronized (this) {  // ← 一个线程获得锁后执行完整循环\n        while (tickets > 0) {\n            // 卖票...\n        }\n    }\n}\n// 效果：仅 1 个窗口卖完全部 50 张票，其他窗口没机会',
    h4: '✅ 正确做法：每次循环加解锁',
    code2: 'public void run() {\n    while (true) {\n        synchronized (this) {  // ← 每次循环都要抢锁\n            if (tickets <= 0) break;\n            // 卖票... 三步原子操作\n        }                      // ← 锁在此释放\n        Thread.sleep(50);      // sleep 在锁外\n    }\n}\n// 效果：3 个窗口轮流卖票，公平有序',
    warn: '⚠️ 锁的粒度原则：尽量小，只锁真正需要保护的代码'
  },
  // ====== 第11页：功能结构 ======
  {
    title: '📋 系统功能结构',
    text: '整个程序围绕 6 个核心功能展开，分奇偶打印练习→不加锁售票(复现问题)→加锁售票(解决问题)→对比分析四个阶段',
    diagram: 'tree',
    treeData: {
      name: '🚂 多线程售票系统',
      children: [
        { name: 'F01 奇偶打印', desc: 'Thread继承练习', priority: 'green' },
        { name: 'F02 不加锁售票', desc: 'Runnable共享票池', priority: 'high' },
        { name: 'F03 线程休眠', desc: 'sleep模拟出票耗时', priority: 'mid' },
        { name: 'F04 发现安全问题', desc: '识别重复/超卖/负数', priority: 'high' },
        { name: 'F05 加锁售票', desc: 'synchronized解决', priority: 'high' },
        { name: 'F06 对比分析', desc: '不加锁vs加锁', priority: 'mid' }
      ]
    },
    features: [
      { name: '① F01 奇偶打印', desc: 'OddPrinter/EvenPrinter 继承 Thread，打印1-100，sleep(10) 让两个线程交替输出' },
      { name: '② F02 不加锁售票', desc: 'TicketSeller 实现 Runnable，3个窗口(new Thread(seller)) 共享同一票池，无同步机制' },
      { name: '③ F03 线程休眠', desc: '每卖出一张票 Thread.sleep(50) 模拟出票耗时，降低线程切换速度，让竞态更明显' },
      { name: '④ F04 发现问题', desc: '运行不加锁版 5 次，记录重复票/超卖/负数票出现情况，填写对比表格' },
      { name: '⑤ F05 加锁售票', desc: 'TicketSellerLock 用 synchronized(this) 包裹检查-打印-减票三步，确保原子性' },
      { name: '⑥ F06 对比分析', desc: '不加锁版输出混乱(重复/超卖/负数) vs 加锁版有序递减(50→0)，截图+数据对比' }
    ],
    highlight: '6 个功能分四个阶段：基础练习 → 复现问题 → 解决问题 → 对比总结'
  },
  // ====== 第12页：UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'OddPrinter', type: 'entity',
          stereotype: 'Thread',
          fields: [],
          methods: ['+run() void'] },
        { name: 'EvenPrinter', type: 'entity',
          stereotype: 'Thread',
          fields: [],
          methods: ['+run() void'] },
        { name: 'TicketSeller', type: 'business',
          stereotype: 'Runnable',
          fields: ['-int tickets'],
          methods: ['+run() void'] },
        { name: 'TicketSellerLock', type: 'business',
          stereotype: 'Runnable',
          fields: ['-int tickets'],
          methods: ['+run() void'] },
        { name: 'OddEvenTest', type: 'client',
          fields: [],
          methods: ['+main(String[]) void'] },
        { name: 'TicketSystem', type: 'client',
          fields: [],
          methods: ['+main(String[]) void'] },
        { name: 'TicketSystemLock', type: 'client',
          fields: [],
          methods: ['+main(String[]) void'] },
        { name: 'Thread', type: 'jdk',
          fields: [],
          methods: ['+start() void', '#run() void'] },
        { name: 'Runnable', type: 'jdk',
          stereotype: 'interface',
          fields: [],
          methods: ['+run() void'] }
      ],
      relations: [
        { from: 'OddPrinter', to: 'Thread', arrow: '--|>' },
        { from: 'EvenPrinter', to: 'Thread', arrow: '--|>' },
        { from: 'TicketSeller', to: 'Runnable', arrow: '..|>' },
        { from: 'TicketSellerLock', to: 'Runnable', arrow: '..|>' },
        { from: 'OddEvenTest', to: 'OddPrinter', arrow: '-->', label: '创建' },
        { from: 'OddEvenTest', to: 'EvenPrinter', arrow: '-->', label: '创建' },
        { from: 'TicketSystem', to: 'TicketSeller', arrow: '-->', label: '创建线程' },
        { from: 'TicketSystemLock', to: 'TicketSellerLock', arrow: '-->', label: '创建线程' }
      ]
    },
    desc: 'OddPrinter/EvenPrinter → 继承 Thread | TicketSeller/TicketSellerLock → 实现 Runnable | 三层架构：实体→业务→客户端'
  },
  // ====== 第13页：类职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '职责', '关键成员'],
      rows: [
        ['OddPrinter', '线程类', '继承 Thread，打印奇数 1-99', 'run() + sleep(10)'],
        ['EvenPrinter', '线程类', '继承 Thread，打印偶数 2-100', 'run() + sleep(10)'],
        ['OddEvenTest', '测试类', '启动奇偶两个线程', 'odd.start() / even.start()'],
        ['TicketSeller', '线程类', '实现 Runnable，不加锁售票', 'tickets=50 / while / --tickets'],
        ['TicketSellerLock', '线程类', '实现 Runnable，synchronized 加锁', 'synchronized(this) + break'],
        ['TicketSystem', '主控类', '3个线程共享票池，观察竞态', 'new Thread(seller, "窗口-1") × 3'],
        ['TicketSystemLock', '主控类', '3个线程加锁售票，观察有序', 'synchronized + sleep在锁外']
      ]
    },
    highlight: '💡 同一个业务逻辑（售票），不加锁和加锁的区别只在于有没有 synchronized'
  },
  // ====== 第14页：实验步骤总览 ======
  {
    title: '🗺 编码实验步骤（共 5 步）',
    steps: [
      { title: '创建项目', desc: 'IDEA 新建 MultiThreadTrain 项目，包 com.train' },
      { title: '奇偶打印（Thread继承）', desc: 'OddPrinter + EvenPrinter + OddEvenTest，理解线程创建和启动' },
      { title: '不加锁售票（Runnable）', desc: 'TicketSeller + TicketSystem，观察竞态条件' },
      { title: '加锁售票（synchronized）', desc: 'TicketSellerLock + TicketSystemLock，对比效果' },
      { title: '对比分析 + 截图', desc: '5次运行对比、无锁vs加锁并排、提交报告' }
    ],
    highlight: '💡 编码有序进行：先继承后接口 → 先不加锁后加锁 → 先观察后总结'
  },
  // ====== 第15页：编码步骤详解（奇偶打印） ======
  {
    title: '📄 步骤2：奇偶交替打印（Thread 继承方式）',
    h3: 'OddPrinter / EvenPrinter / OddEvenTest',
    text: '• OddPrinter 继承 Thread，run() 中 for 循环打印 1-99 的奇数\n• EvenPrinter 继承 Thread，run() 中 for 循环打印 2-100 的偶数\n• 每次循环 Thread.sleep(10) 让出 CPU，实现"交替"效果\n• OddEvenTest 中分别 start() 两个线程，观察并发执行',
    code: '// OddPrinter.java\npublic class OddPrinter extends Thread {\n    @Override\n    public void run() {\n        for (int i = 1; i <= 100; i += 2) {\n            System.out.println(getName() + ": " + i);\n            try { Thread.sleep(10); }\n            catch (InterruptedException e) { e.printStackTrace(); }\n        }\n    }\n}\n\n// OddEvenTest.java\npublic class OddEvenTest {\n    public static void main(String[] args) {\n        OddPrinter odd = new OddPrinter();\n        EvenPrinter even = new EvenPrinter();\n        odd.setName("奇数线程");\n        even.setName("偶数线程");\n        odd.start();\n        even.start();\n        System.out.println("main 线程结束");\n    }\n}',
    warn: '⚠️ 必须调 start() 而不是 run()！调 run() = 主线程顺序执行，不会创建新线程'
  },
  // ====== 第16页：不加锁售票 ======
  {
    title: '📄 步骤3~4：不加锁售票 TicketSeller + TicketSystem',
    h3: '不加锁版——展示竞态条件',
    text: '• TicketSeller 实现 Runnable，实例变量 tickets=50 被3个线程共享\n• while(tickets>0) 检查和 --tickets 减操作不是原子的——这就是问题根源\n• 每次卖出后 sleep(50) 模拟出票耗时，让竞态条件更容易出现',
    code: '// TicketSeller.java（不加锁）\npublic class TicketSeller implements Runnable {\n    private int tickets = 50;\n    @Override\n    public void run() {\n        while (tickets > 0) {\n            System.out.println(\n                Thread.currentThread().getName()\n                + " 卖出一张票，剩余 " + (--tickets));\n            try { Thread.sleep(50); }\n            catch (InterruptedException e) { e.printStackTrace(); }\n        }\n    }\n}\n\n// TicketSystem.java\npublic class TicketSystem {\n    public static void main(String[] args) {\n        TicketSeller seller = new TicketSeller();\n        new Thread(seller, "窗口-1").start();\n        new Thread(seller, "窗口-2").start();\n        new Thread(seller, "窗口-3").start();\n    }\n}',
    text2: '预期问题：重复票（"剩余 49"出现两次）、超卖（>50行）、负数票（"剩余 -1"）。如果没出现，多运行几次！',
    warn: '⚠️ 必须 new Thread(seller, "窗口-X") 用同一个 seller 对象！如果各自 new TicketSeller()，每个线程有独立的票池（3×50=150张票），就看不到竞态问题了'
  },
  // ====== 第17页：加锁售票 ======
  {
    title: '📄 步骤5：加锁版 TicketSellerLock + TicketSystemLock',
    h3: '加锁版——synchronized 解决线程安全',
    text: '• synchronized(this) 包裹"检查→打印→减票"三步，变成原子操作\n• break 必须写在同步块内部——否则无法退出循环\n• Thread.sleep(50) 放在同步块外部——休眠时不持有锁，其他窗口可以抢锁',
    code: '// TicketSellerLock.java（加锁版）\npublic class TicketSellerLock implements Runnable {\n    private int tickets = 50;\n    @Override\n    public void run() {\n        while (true) {\n            synchronized (this) {\n                if (tickets <= 0) break;\n                System.out.println(\n                    Thread.currentThread().getName()\n                    + " 卖出一张票，剩余 " + (--tickets));\n            }  // ← 锁在此释放\n            try { Thread.sleep(50); }\n            catch (InterruptedException e) { e.printStackTrace(); }\n        }\n    }\n}\n\n// TicketSystemLock.java\npublic class TicketSystemLock {\n    public static void main(String[] args) {\n        TicketSellerLock seller = new TicketSellerLock();\n        new Thread(seller, "窗口-1").start();\n        new Thread(seller, "窗口-2").start();\n        new Thread(seller, "窗口-3").start();\n    }\n}',
    warn: '⚠️ 加锁版输出恰好 50 行，票数从 49 递减到 0，无重复无负数'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '🧪 测试要求与用例（共 7 个）',
    table: {
      headers: ['用例', '类型', '操作', '预期结果'],
      rows: [
        ['TC-01', '冒烟', '运行 OddEvenTest', '奇偶线程都输出数据，main 先结束'],
        ['TC-02', '功能', '检查前20行交替性', '奇偶交叉出现，无连续10行同类型'],
        ['TC-03', '稳定', '加锁版连续运行3次', '每次总行数=50，无异常'],
        ['TC-04', '对比', '无锁版运行5次记录', '5次结果各不相同，出现重复/负数票'],
        ['TC-05', '对比', '无锁vs加锁并排截图', '无锁版混乱 vs 加锁版有序递减'],
        ['TC-06', '探究', '修改sleep时长(0/10/50/200)', 'sleep越长，竞态条件越明显'],
        ['TC-07', '探究', 'sleep在锁内vs锁外', '锁内→1个窗口卖全部；锁外→3窗口轮流']
      ]
    },
    highlight: '💡 TC-06 和 TC-07 是探究测试——通过动手改代码理解竞态条件的本质'
  },
  // ====== 第19页：提交要求 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📁 源码文件：OddPrinter/EvenPrinter/OddEvenTest/TicketSeller/TicketSystem/TicketSellerLock/TicketSystemLock（包名 com.train）',
      '📸 运行截图：奇偶交替输出 + 不加锁版(含重复/负数票) + 加锁版(50→0) + 5次对比表 + 无锁vs加锁并排 + sleep影响分析',
      '📄 实训报告：项目概述 → UML类图 → 核心代码 → 截图验证 → 探究测试分析 → 心得体会（400~600字）',
      '🏆 进阶挑战①：使用 Lock 接口（ReentrantLock）替代 synchronized',
      '🏆 进阶挑战②：使用 AtomicInteger 实现无锁计数器——理解 CAS 原理',
      '🏆 进阶挑战③：生产者-消费者模型（BlockingQueue）——经典多线程设计模式',
      '📅 截止时间：当天 23:59 | 文件命名：{学号}_{姓名}_实训12.docx'
    ],
    highlight: '💡 进阶挑战选做，每完成一个加 5 分'
  }
];

// ============================================================
//  渲染引擎 & 工具函数
// ============================================================
function escapeHtml(text) {
  if (!text) return '';
  return String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function buildFeatures(groups, order) {
  if (!groups || groups.length === 0) return '';
  var html = '<ul class="features-list">';
  groups.forEach(function(g) {
    html += '<li><span class="feat-name">' + escapeHtml(g.name) + '</span><span class="feat-desc">' + escapeHtml(g.desc) + '</span></li>';
  });
  return html + '</ul>';
}

function buildSteps(stepsArr) {
  if (!stepsArr) return '';
  var html = '<ul class="steps-list">';
  stepsArr.forEach(function(step, i) {
    html += '<li><span class="step-num">' + (i + 1) + '</span><div class="step-body"><div class="step-title">' + escapeHtml(step.title) + '</div><div class="step-desc">' + escapeHtml(step.desc) + '</div></div></li>';
  });
  return html + '</ul>';
}

function buildCode(codeText) {
  if (!codeText) return '';
  var lines = codeText.split('\n');
  var html = '<div data-hl="code-block">';
  var startLn = 1;
  lines.forEach(function(line, i) {
    var ln = startLn + i;
    html += '<div data-hl="cl"><span data-hl="ln">' + ln + '</span><span data-hl="lc">' + hl(escapeHtml(line)) + '</span></div>';
  });
  return html + '</div>';
}

function hl(text) {
  if (!text) return '';
  var r = text;
  r = r.replace(/"([^"]*)"/g, '<span data-hl="str">"$1"</span>');
  r = r.replace(/'([^']*)'/g, '<span data-hl="str">\'$1\'</span>');
  r = r.replace(/(\/\/.*)/g, '<span data-hl="cm">$1</span>');
  r = r.replace(/\b(\d+\.?\d*)\b/g, '<span data-hl="num">$1</span>');
  r = r.replace(/\b(abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|return|short|static|strictfp|super|switch|synchronized|this|throw|throws|transient|try|void|volatile|while|true|false|null|var)\b/g, '<span data-hl="kw">$1</span>');
  r = r.replace(/\b(String|System|Thread|Runnable|Scanner|Integer|Double|Boolean|ArrayList|List|Arrays|Collections|Iterator|Math|Object|Override|SuppressWarnings|InterruptedException)\b/g, '<span data-hl="tp">$1</span>');
  r = r.replace(/\b(main|print|println|printf|format|equals|toString|hashCode|compareTo|getName|setName|start|run|sleep|interrupt|currentThread|getAndDecrement)\b/g, '<span data-hl="fn">$1</span>');
  return r;
}

function buildStoryCards(cards) {
  if (!cards) return '';
  var html = '<div class="story-cards">';
  cards.forEach(function(c) {
    html += '<div class="story-card"><div class="card-icon">' + (c.icon || '') + '</div><div class="card-title">' + escapeHtml(c.title) + '</div><div class="card-text">' + escapeHtml(c.text) + '</div></div>';
  });
  return html + '</div>';
}

function buildTree(data) {
  function renderNode(n) {
    var html = '<div class="tree-node' + (n.priority ? ' priority-' + n.priority : '') + '"><div class="tree-node-name">' + escapeHtml(n.name) + '</div>';
    if (n.desc) html += '<div class="tree-node-desc">' + escapeHtml(n.desc) + '</div>';
    if (n.children && n.children.length > 0) {
      html += '<div class="tree-children">';
      n.children.forEach(function(c) { html += renderNode(c); });
      html += '</div>';
    }
    return html + '</div>';
  }
  return '<div class="tree-container">' + renderNode(data) + '</div>';
}

function buildUMLMermaidText(data) {
  if (!data || !data.classes) return 'classDiagram\n    class Empty {}';
  var lines = ['classDiagram'];
  data.classes.forEach(function(cls) {
    lines.push('    class ' + cls.name + ' {');
    // 注：<<stereotype>> 必须放在类体内部，不能跟在类名后面
    // Mermaid v10 不支持 class Name <<stereotype>> { ... } 这种内联写法
    if (cls.stereotype) {
      lines.push('        <<' + cls.stereotype.replace(/<</g, '').replace(/>>/g, '').trim() + '>>');
    }
    if (cls.fields) cls.fields.forEach(function(f) { lines.push('        ' + f); });
    if (cls.methods) cls.methods.forEach(function(m) { lines.push('        ' + m); });
    lines.push('    }');
  });
  if (data.relations) {
    data.relations.forEach(function(r) {
      var relLine = '    ' + r.from + ' ' + r.arrow + ' ' + r.to;
      if (r.label) relLine += ' : ' + r.label;
      lines.push(relLine);
    });
  }
  return lines.join('\n');
}

var _mermaidInitialized = false;

function renderMermaidSlide(slideIdx) {
  var s = slides[slideIdx];
  if (!s || s.diagram !== 'uml' || !s.umlData) return;
  var slide = document.getElementById('slide-' + slideIdx);
  if (!slide) return;
  // 查找 <pre class="mermaid"> 元素
  var container = slide.querySelector('.mermaid-container > pre.mermaid');
  if (!container || container.dataset.rendered === '1') return;
  container.dataset.rendered = '1';

  // 显示加载中
  var loadingEl = slide.querySelector('.mermaid-loading');
  if (loadingEl) loadingEl.style.display = 'block';

  function doRender() {
    if (typeof mermaid === 'undefined') {
      if (loadingEl) loadingEl.style.display = 'none';
      showMermaidError(slide, container, 'Mermaid 库未加载，请检查网络后刷新');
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
    // 从数据生成 Mermaid 文本（而非从 DOM 读取），确保可靠性
    var text = buildUMLMermaidText(s.umlData);
    console.log('[UML] slide-' + slideIdx + ' text:\n' + text);
    // 同时写入容器备用（方便 error 时显示源文本）
    container.textContent = text;
    mermaid.render('mermaid-svg-' + slideIdx, text).then(function(result) {
      if (loadingEl) loadingEl.style.display = 'none';
      container.innerHTML = result.svg;
      enableMermaidPanZoom(container);
    }).catch(function(e) {
      if (loadingEl) loadingEl.style.display = 'none';
      console.warn('[Mermaid] renderMermaidSlide(' + slideIdx + ') 失败:', e);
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

function enableMermaidPanZoom(container) {
  var svg = container.querySelector('svg');
  if (!svg) return;
  svg.style.maxWidth = '100%'; svg.style.height = 'auto'; svg.style.cursor = 'grab';
  var isPanning = false, startX, startY, tx = 0, ty = 0, scale = 0.5;
  svg.style.transform = 'scale(0.5)'; svg.style.transformOrigin = 'center center';
  svg.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return; isPanning = true; startX = e.clientX - tx; startY = e.clientY - ty; svg.style.cursor = 'grabbing';
  });
  document.addEventListener('mousemove', function(e) {
    if (!isPanning) return; tx = e.clientX - startX; ty = e.clientY - startY;
    svg.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; svg.style.transformOrigin = 'center center';
  });
  document.addEventListener('mouseup', function() { isPanning = false; if (svg) svg.style.cursor = 'grab'; });
  svg.addEventListener('wheel', function(e) {
    e.preventDefault(); var delta = e.deltaY > 0 ? -0.05 : 0.05;
    scale = Math.max(0.2, Math.min(3, scale + delta));
    svg.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; svg.style.transformOrigin = 'center center';
  }, { passive: false });
}

var particles = '<div class="particles"><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div></div>';

function buildSlideHtml(idx) {
  var s = slides[idx];
  var body = '';
  if (s.type === 'cover') {
    return '<div class="slide slide-cover active" id="slide-' + idx + '">' + particles
      + (s.badge ? '<div class="cover-badge">' + escapeHtml(s.badge) + '</div>' : '')
      + '<div class="slide-title">' + escapeHtml(s.title) + '</div>'
      + '<div class="slide-sub">' + escapeHtml(s.subtitle) + '</div>'
      + '<div class="slide-meta">' + escapeHtml(s.meta) + '</div>'
      + (s.tagline ? '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>' : '')
      + '</div>';
  }
  if (s.items) {
    body += '<ul>';
    s.items.forEach(function(item) { if (item === '') body += '<br>'; else body += '<li>' + escapeHtml(item).replace(/\n/g, '<br>') + '</li>'; });
    body += '</ul>';
  }
  if (s.text) body += '<p>' + escapeHtml(s.text).replace(/\n/g, '<br>') + '</p>';
  if (s.text2) body += '<p>' + escapeHtml(s.text2).replace(/\n/g, '<br>') + '</p>';
  if (s.text3) body += '<p>' + escapeHtml(s.text3).replace(/\n/g, '<br>') + '</p>';
  if (s.text4) body += '<p>' + escapeHtml(s.text4).replace(/\n/g, '<br>') + '</p>';
  if (s.text5) body += '<p>' + escapeHtml(s.text5).replace(/\n/g, '<br>') + '</p>';
  if (s.h3) body += '<h3>' + escapeHtml(s.h3).replace(/\n/g, '<br>') + '</h3>';
  if (s.h4) body += '<h4>' + escapeHtml(s.h4).replace(/\n/g, '<br>') + '</h4>';
  if (s.table) {
    body += '<table><tr>';
    s.table.headers.forEach(function(h) { body += '<th>' + escapeHtml(h) + '</th>'; });
    body += '</tr>';
    s.table.rows.forEach(function(row) {
      body += '<tr>';
      row.forEach(function(cell) { body += '<td>' + escapeHtml(cell) + '</td>'; });
      body += '</tr>';
    });
    body += '</table>';
  }
  if (s.code) body += buildCode(s.code);
  if (s.code2) body += buildCode(s.code2);
  if (s.steps) body += buildSteps(s.steps);
  if (s.storyCards) body += buildStoryCards(s.storyCards);
  if (s.warn) body += '<div class="warn-box">' + escapeHtml(s.warn) + '</div>';
  if (s.highlight) body += '<div class="highlight-box">' + escapeHtml(s.highlight) + '</div>';
  if (s.desc) body += '<div class="desc-box">' + escapeHtml(s.desc) + '</div>';
  if (s.diagram === 'tree' && s.treeData) body = buildTree(s.treeData) + body;
  if (s.diagram === 'tree' && s.features) body = body + buildFeatures(s.features);
  if (s.diagram === 'uml' && s.umlData) {
    body = '<div class="mermaid-container"><div class="zoom-hint">🔍 滚轮缩放 · 拖拽平移</div><div class="mermaid-loading">⏳ Mermaid 渲染中...</div><pre class="mermaid">' + buildUMLMermaidText(s.umlData) + '</pre></div>';
    if (s.desc) body += '<div class="slide-desc" style="margin-top:6px;padding:4px 10px;background:rgba(124,58,237,.06);border-radius:6px;font-size:20px;text-align:center;color:#c4b5fd">' + escapeHtml(s.desc) + '</div>';
  }
  return '<div class="slide" id="slide-' + idx + '">' + particles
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
//  音频播放 & 字幕同步引擎
// ============================================================
var audioEl = null;
var subtitles = [];
var subIdx = -1;
var isPlaying = false;
var currentSpeed = 1.0;
var rafId = null;

function updateSubtitles() {
  if (!audioEl || audioEl.paused) { rafId = null; return; }
  var ct = audioEl.currentTime;
  if (!subtitles || subtitles.length === 0) { rafId = requestAnimationFrame(updateSubtitles); return; }
  var newIdx = subIdx;
  for (var i = subtitles.length - 1; i >= 0; i--) {
    if (ct >= subtitles[i].start) { newIdx = i; break; }
  }
  while (newIdx + 1 < subtitles.length && ct >= subtitles[newIdx + 1].start) {
    newIdx++;
  }
  if (newIdx !== subIdx) {
    subIdx = newIdx;
    var container = document.getElementById('subtitle-text');
    if (container) {
      var sub = subtitles[subIdx];
      if (sub) {
        container.innerHTML = sub.lines.map(function(line) {
          return '<span class="sub-line">' + escapeHtml(line) + '</span>';
        }).join('');
        var subContainer = document.querySelector('.subtitle-container');
        if (subContainer) subContainer.style.display = 'block';
      } else {
        container.innerHTML = '';
      }
    }
  }
  rafId = requestAnimationFrame(updateSubtitles);
}

function loadSlideAudio(pageNum) {
  if (audioEl) {
    audioEl.pause();
    audioEl.src = '';
    audioEl.removeAttribute('src');
  }
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  subIdx = -1;
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  if (typeof slideSubtitles !== 'undefined' && slideSubtitles) {
    subtitles = slideSubtitles[pageNum - 1] || [];
  } else {
    subtitles = [];
  }
  var subText = document.getElementById('subtitle-text');
  if (subText) {
    subText.innerHTML = '';
  }
  var container = document.querySelector('.subtitle-container');
  if (container) container.style.display = '';
  var audioPath = 'voice12/slide_' + String(pageNum).padStart(2, '0') + '.mp3';
  if (pageNum >= 1 && pageNum <= slides.length) {
    var audio = new Audio(audioPath);
    audio.preload = 'auto';
    audio.addEventListener('loadedmetadata', function() { if (btn) btn.textContent = '▶ 讲解'; });
    audio.addEventListener('error', function() { if (btn) btn.textContent = '⚠️ 无音频'; document.getElementById('voice-controls').style.display = 'none'; });
    audio.addEventListener('canplaythrough', function() { document.getElementById('voice-controls').style.display = ''; });
    audio.addEventListener('ended', function() { if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); } isPlaying = false; });
    audio.playbackRate = currentSpeed;
    audioEl = audio;
  } else { audioEl = null; }
}

function togglePlay() {
  if (!audioEl) return;
  if (audioEl.paused) {
    isPlaying = true;
    var btn = document.getElementById('global-audio-btn');
    if (btn) btn.classList.add('playing');
    audioEl.play().then(function() {
      rafId = requestAnimationFrame(updateSubtitles);
    }).catch(function(e) { console.warn('播放失败:', e); });
  } else {
    audioEl.pause();
    isPlaying = false;
    var btn = document.getElementById('global-audio-btn');
    if (btn) btn.classList.remove('playing');
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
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
  if (btn) { e.preventDefault(); e.stopPropagation(); togglePlay(); return; }
  var speedBtn = e.target.closest('.speed-btn');
  if (speedBtn) { e.preventDefault(); e.stopPropagation(); setSpeed(parseFloat(speedBtn.getAttribute('data-speed'))); return; }
});

function renderAllSlides() {
  var container = document.getElementById('slides-container');
  var html = '';
  for (var i = 0; i < slides.length; i++) html += buildSlideHtml(i);
  container.innerHTML = html;
  var el = document.getElementById('slide-0');
  if (el) el.classList.add('active');
  current = 0;
  setTimeout(function() { renderMermaidSlide(0); }, 100);
  loadSlideAudio(1);
}

function goTo(idx) {
  if (idx < 0 || idx >= slides.length) return;
  if (idx === current) return;
  var container = document.getElementById('slides-container');
  if (container.classList.contains('paging')) return;
  var direction = idx > current ? 1 : -1;
  var oldEl = document.getElementById('slide-' + current);
  var newEl = document.getElementById('slide-' + idx);
  if (!oldEl || !newEl) return;
  container.classList.add('paging');
  // ★ 先通过 inline style 把新幻灯片定位到屏幕外（此时 display:none，不可见），
  //   再添加 active 类使其变为 display:flex，这样就不会有"先居中再跳转"的闪现帧。
  newEl.style.display = 'flex';
  newEl.style.zIndex = '6';
  newEl.style.transition = 'none';
  newEl.style.transform = 'translate3d(' + (direction * 100) + '%,0,0)';
  newEl.style.opacity = '0';
  void newEl.offsetHeight;
  newEl.classList.add('active');
  newEl.style.display = '';
  newEl.style.transition = '';
  // ② 旧幻灯片退出（过渡自然生效）
  oldEl.style.zIndex = '5';
  oldEl.style.transform = 'translate3d(' + (-direction * 100) + '%,0,0)';
  oldEl.style.opacity = '0';
  // ③ 新幻灯片进入
  newEl.style.transform = 'translate3d(0,0,0)';
  newEl.style.opacity = '1';
  setTimeout(function() {
    oldEl.classList.remove('active');
    oldEl.style.transform = '';
    oldEl.style.opacity = '';
    oldEl.style.zIndex = '';
    newEl.style.transform = '';
    newEl.style.opacity = '';
    newEl.style.zIndex = '';
    current = idx;
    container.classList.remove('paging');
    setTimeout(function() { renderMermaidSlide(idx); }, 50);
    loadSlideAudio(idx + 1);
  }, 350);
}

var current = 0;

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') {
    e.preventDefault();
    if (current < slides.length - 1) goTo(current + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (current > 0) goTo(current - 1);
  } else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
  else if (e.key === 'End') { e.preventDefault(); goTo(slides.length - 1); }
});

document.addEventListener('click', function(e) {
  var btn = e.target.closest('.nav-btn');
  if (!btn || btn.disabled) return;
  if (btn.dataset.action === 'prev') goTo(current - 1);
  else if (btn.dataset.action === 'next') goTo(current + 1);
});

window._slidesReady = true;
renderAllSlides();
console.log('✅ 全部渲染完成');

} catch(e) {
  console.error('❌ JS执行异常:', e);
  document.body.innerHTML = '<div style="color:#f00;background:#fff;padding:20px;font-size:18px;font-family:sans-serif">'
    + '<h2>⚠️ JS 执行出错</h2>'
    + '<p><b>消息:</b> ' + e.message + '</p>'
    + '<p><b>堆栈:</b></p><pre>' + (e.stack || '') + '</pre>'
    + '</div>';
}
