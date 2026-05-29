
// ============================================================
//  幻灯片数据 — 实训8：Swing图形界面入门
//  共 21 页（覆盖4课时）
//  编码顺序建议：F01 → F02 → F04 → F03 → F05
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🖥️ 实训8：Swing图形界面入门',
    subtitle: '基于Java Swing的桌面UI工具集',
    meta: '⏱ 240分钟 | 🎓 Java面向对象编程实训',
    tagline: '"从控制台走向窗口世界——你的第一个桌面应用"',
    badge: '🖥️ 实训项目8',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 用 JFrame 创建第一个桌面窗口',
      '✅ 掌握 JButton + ActionListener 事件驱动编程',
      '✅ 用 JLabel / JTextField / JPasswordField 构建界面组件',
      '✅ 理解 FlowLayout 布局管理器的排列规则',
      '✅ 用 JOptionPane 实现消息弹窗交互',
      '✅ 掌握 try-catch 处理 NumberFormatException 异常',
      '✅ 能独立完成从空白窗口到加法计算器的5个Demo开发'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    text: '🏫 2026年"智慧校园"建设在全国高校深入推进，学生信息管理系统正从控制台界面加速向图形用户界面（GUI）升级。无论是课程作业提交、课堂签到打卡、校园卡查询，还是社团活动报名，图形化操作界面早已成为师生的基础使用预期——但大多数校内实训课程仍停留在 System.out.println 的黑白控制台阶段。',
    text2: '📊 教务系统调研数据显示：① 约 81% 的大一新生反映"控制台操作太枯燥，没有成就感"；② 超 6 成学生在第一次看到图形界面 Demo 后才能理解"什么是事件驱动"；③ 在近两届程序设计竞赛中，引入 GUI 展示的作品平均得分高出纯控制台作品 23%。',
    text3: '🪟 Java Swing 是 Java 标准库（javax.swing 包）的一部分，从 JDK 1.2（1998年）起就内置在 JDK 中，无需安装任何第三方库。它是 Java 生态中最经典、文档最完善的桌面 GUI 工具包，也是学习"事件驱动编程""组件化开发"的最佳入门框架。',
    text4: '👨‍💻 你作为校学生会 · 初级Java开发工程师，被分配到"校园数字平台"UI 开发组。需要在 240 分钟内，完成从"第一个空白窗口"到"加法计算器"的 5 个 Swing 图形界面程序（F01→F05），向项目负责人提交可独立运行的源码包和实训报告。',
    highlight: '🌟 从控制台到窗口——这是你跨越"黑白编程"迈向"图形化开发"的第一步！'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['JDK 17+ (Swing)', 'GUI框架', 'javax.swing 包，内置无需额外安装'],
        ['JFrame', '窗口容器', '创建桌面窗口，容纳所有Swing组件'],
        ['JLabel + JButton', '展示与交互', '显示文字和可点击按钮'],
        ['JTextField', '文本输入', '接收用户键盘输入的单行文本框'],
        ['FlowLayout', '布局管理', '组件从左到右自动排列'],
        ['JOptionPane', '弹窗工具', '消息提示/警告/错误弹窗'],
        ['ActionListener', '事件监听', '按钮点击事件响应的回调机制']
      ]
    },
    warn: '⚠️ 核心考点：ActionListener 匿名内部类写法 + 事件驱动编程思维'
  },
  // ====== 第5页：知识点① JFrame窗口创建 ======
  {
    title: '📖 知识点①：JFrame 窗口创建',
    h3: 'JFrame 是 Swing 中最顶层的窗口容器，代表一个桌面应用程序窗口',
    text: '创建窗口五要素：\n① 创建 JFrame 对象 → ② 设置标题 setTitle() → ③ 设置大小 setSize()\n④ 设置关闭行为 setDefaultCloseOperation() → ⑤ 显示窗口 setVisible(true)\n强调：setVisible(true) 必须最后调用！默认不可见！',
    code: 'JFrame frame = new JFrame("我的第一个Swing窗口");\nframe.setSize(400, 300);\nframe.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\nframe.setLocationRelativeTo(null);  // 居中\nframe.setVisible(true);              // 显示（必须最后调用）',
    warn: '⚠️ 三大易错：① 忘记 setVisible(true) 窗口不显示；② 忘记 EXIT_ON_CLOSE 关闭后进程残留；③ 先 setVisible 后 add 组件导致不显示',
    desc: '💡 关联 Demo：F01 创建第一个窗口。setLocationRelativeTo(null) 让窗口居中，这是一个好习惯！'
  },
  // ====== 第6页：知识点② JLabel + JButton + ActionListener ======
  {
    title: '📖 知识点②：JLabel + JButton + ActionListener',
    h3: '标签显示文字，按钮触发事件——这是Swing交互的核心模式',
    text: 'JLabel 用于显示静态文本，支持 setText() 动态修改。\nJButton 是可点击按钮，通过 addActionListener() 注册事件监听器。\nActionListener 是接口，匿名内部类实现 actionPerformed() 方法。\n当按钮被点击，Swing 框架自动调用 actionPerformed()——这是观察者模式！',
    code: 'JLabel label = new JLabel("你好，Swing！");\nJButton btn = new JButton("点击我");\n\nbtn.addActionListener(new ActionListener() {\n    @Override\n    public void actionPerformed(ActionEvent e) {\n        label.setText("按钮被点击了！");\n    }\n});',
    warn: '⚠️ @Override 注解不能省！省了就失去编译检查；不要在 actionPerformed 中写 Thread.sleep()，会卡死界面',
    desc: '💡 关联 Demo：F02 按钮与标签互动。事件驱动编程是GUI的精髓！'
  },
  // ====== 第7页：知识点③ JTextField + JOptionPane ======
  {
    title: '📖 知识点③：JTextField + JOptionPane',
    h3: '文本框接收用户输入，弹窗给出交互反馈',
    text: 'JTextField 创建时指定列数（可见字符宽度），getText() 获取输入内容（返回 String）。\nJOptionPane 提供静态方法 showMessageDialog() 弹出消息框。\n第一个参数传父窗口实现模态（必须关弹窗才能操作原窗口）。\n消息类型：INFORMATION / WARNING / ERROR / PLAIN',
    code: 'JTextField tf = new JTextField(15);\nString input = tf.getText().trim();  // 获取输入\n\nJOptionPane.showMessageDialog(frame,\n    "欢迎，" + username + "！",\n    "登录成功",\n    JOptionPane.INFORMATION_MESSAGE);',
    warn: '⚠️ getText() 返回 String，要参与数学运算必须先解析！parseDouble() 前必须 trim() 去空格',
    desc: '💡 关联 Demo：F03 简单登录界面。双参数弹窗：父窗口 + 消息内容即可'
  },
  // ====== 第8页：知识点④ FlowLayout + JPasswordField ======
  {
    title: '📖 知识点④：FlowLayout 布局 + JPasswordField 密码框',
    h3: '流式布局让组件自动排列，密码框让输入内容隐藏显示',
    text: 'FlowLayout 是最简单的布局管理器，组件按添加顺序从左到右排列，一行满了自动换到下一行。\nJFrame 默认是 BorderLayout，必须显式 setLayout(new FlowLayout()) 才能顺序添加！\nJPasswordField 是 JTextField 的子类，输入内容显示为圆点，取值用 getPassword() 返回 char[]。',
    code: '// FlowLayout 设置\nframe.setLayout(new FlowLayout());\nframe.setLayout(new FlowLayout(FlowLayout.LEFT, 10, 10));  // 左对齐，间距10\n\n// JPasswordField\nJPasswordField pf = new JPasswordField(15);\nchar[] pwd = pf.getPassword();  // 注意是 char[] 不是 String！',
    warn: '⚠️ 不设置布局直接 add 多个组件 → 后添加的会覆盖前面的（BorderLayout 特性）',
    desc: '💡 关联 Demo：F03 登录界面 + F02~F05 全部使用 FlowLayout'
  },
  // ====== 第9页：知识点⑤ 异常处理 + 线程安全 ======
  {
    title: '📖 知识点⑤：异常处理 + 线程安全',
    h3: 'try-catch 保护输入解析，SwingUtilities 保证线程安全',
    text: 'Double.parseDouble() 将字符串转为 double，如果输入不是数字会抛 NumberFormatException。\n必须用 try-catch 捕获，防止程序崩溃。\nSwing 组件必须在事件调度线程（EDT）中创建和修改，用 SwingUtilities.invokeLater() 提交任务。\n（本实训中 main 直接调用，invokeLater 为拓展了解）',
    code: '// 异常处理 — 加法计算器的核心防御\n try {\n    double num1 = Double.parseDouble(tfNum1.getText().trim());\n    double num2 = Double.parseDouble(tfNum2.getText().trim());\n    double sum = num1 + num2;\n    lblResult.setText(String.format("%.2f", sum));\n} catch (NumberFormatException ex) {\n    JOptionPane.showMessageDialog(frame,\n        "请输入有效的数字！", "输入错误",\n        JOptionPane.ERROR_MESSAGE);\n}',
    warn: '⚠️ NumberFormatException 是未受检异常（RuntimeException），编译器不会强制处理，但运行时必须捕获！',
    desc: '💡 关联 Demo：F05 加法计算器——try-catch + JOptionPane 是标准防御组合'
  },
  // ====== 第10页：知识点⑥ main方法 + 控制台菜单构建 ======
  {
    title: '📖 知识点⑥：程序入口 + 控制台菜单',
    h3: 'main 方法中构建控制台菜单，通过 Scanner 选择运行哪个Demo',
    text: '6个静态方法，通过控制台菜单调用不同的 demoXxx()。\n包装到 SwingUtilities.invokeLater() 中确保线程安全。\nScanner 读取用户选择 → switch 分发 → 调用对应的 Demo 方法。\n编码顺序建议：F01(窗口) → F02(按钮) → F04(计数器) → F03(登录) → F05(计算器)',
    code: 'public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    System.out.println("=== Swing 图形界面入门 ===\\n");\n    System.out.println("1. 第一个窗口  2. 按钮与标签");\n    System.out.println("3. 登录界面    4. 计数器");\n    System.out.println("5. 加法计算器  0. 退出");\n    int choice = sc.nextInt();\n    switch (choice) {\n        case 1 -> SwingUtilities.invokeLater(\n            () -> demoFirstWindow());\n        case 2 -> SwingUtilities.invokeLater(\n            () -> demoButtonLabel());\n        // ...\n    }\n}',
    warn: '⚠️ 不同窗口同时打开可能造成 EDT 混乱，建议一次只运行一个 Demo（注释掉其他调用）',
    desc: '💡 SwingUtilities.invokeLater() 保证 Swing 组件在 EDT 线程创建，避免界面渲染问题'
  },
  // ====== 第11页：功能结构（树形图） ======
  {
    title: '📋 系统功能结构',
    text: '整个程序围绕 5 个核心功能展开，按难度递增分为 3 个优先级：',
    diagram: 'tree',
    treeData: {
      name: '🖥️ Swing图形界面入门',
      children: [
        { name: '🪟 F01 创建窗口', desc: 'JFrame基础 — 400×300', priority: 'high' },
        { name: '🔘 F02 按钮+标签', desc: 'JButton + ActionListener', priority: 'high' },
        { name: '🔐 F03 登录界面', desc: 'JTextField + JOptionPane', priority: 'mid' },
        { name: '🔢 F04 计数器', desc: '状态变量 + 实时刷新', priority: 'mid' },
        { name: '🧮 F05 加法计算器', desc: '多组件 + 异常处理', priority: 'mid' }
      ]
    },
    features: [
      { name: '① 🪟 创建第一个窗口', desc: '创建 JFrame，设置标题/大小/关闭行为/居中/可见，窗口 400×300 像素', priority: 'high' },
      { name: '② 🔘 按钮与标签互动', desc: '点击按钮触发 ActionListener，通过 setText() 改变 JLabel 文字内容', priority: 'high' },
      { name: '③ 🔐 简单登录界面', desc: '用户名输入 + 密码框 + 登录弹窗，用户名空时弹出警告框', priority: 'mid' },
      { name: '④ 🔢 计数器实现', desc: 'int 变量标记状态，每次点击 +1，实时更新 JLabel 显示', priority: 'mid' },
      { name: '⑤ 🧮 加法计算器', desc: '两个 JTextField 输入数字，Double.parseDouble() 解析，try-catch 处理非法输入', priority: 'mid' }
    ],
    highlight: '💡 P0（红色）为必须完成，P1（黄色）为选做但推荐，P2 为进阶'
  },
  // ====== 第12页：类设计（上）— UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'SwingDemo', type: 'entity',
          fields: [],
          methods: [
            { sig: '+main(String[])$ void', note: '程序入口' },
            { sig: '+demoFirstWindow()$ void', note: 'F01 创建窗口' },
            { sig: '+demoButtonLabel()$ void', note: 'F02 按钮+标签' },
            { sig: '+demoLogin()$ void', note: 'F03 登录界面' },
            { sig: '+demoCounter()$ void', note: 'F04 计数器' },
            { sig: '+demoCalculator()$ void', note: 'F05 加法计算器' }
          ]
        },
        { name: 'JFrame (JDK)', type: 'business',
          fields: [
            { sig: '+setTitle(String)', note: '设置标题' },
            { sig: '+setSize(int,int)', note: '设置宽高' },
            { sig: '+setVisible(boolean)', note: '显示/隐藏' },
            { sig: '+add(Component)', note: '添加组件' },
            { sig: '+setLayout(LayoutManager)', note: '设置布局' }
          ],
          methods: []
        },
        { name: 'JButton (JDK)', type: 'client',
          fields: [
            { sig: '+JButton(String)', note: '创建按钮' },
            { sig: '+addActionListener(ActionListener)', note: '注册事件' }
          ],
          methods: []
        },
        { name: 'JLabel / JTextField (JDK)', type: 'client',
          fields: [
            { sig: '+setText(String)', note: '设置/修改文字' },
            { sig: '+getText() String', note: '获取输入内容' }
          ],
          methods: []
        }
      ],
      calls: [
        { from: 'SwingDemo', to: 'JFrame', desc: '创建窗口' },
        { from: 'SwingDemo', to: 'JButton', desc: '创建按钮' },
        { from: 'SwingDemo', to: 'JLabel/JTextField', desc: '创建组件' }
      ]
    },
    desc: 'SwingDemo 作为展示者，创建所有 JDK 组件（依赖关系），JFrame 持有所有子组件（组合关系）'
  },
  // ====== 第13页：类设计（下）— 职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '角色', '职责', '核心方法'],
      rows: [
        ['SwingDemo', '展示者', '控制台菜单 + 5个独立Demo', 'main + 5个demoXxx()'],
        ['JFrame', '窗口容器', '桌面窗口，容纳所有组件', 'setTitle/setSize/add/setVisible'],
        ['JLabel', '文本展示', '显示静态或动态文本', 'setText/getText'],
        ['JButton', '交互按钮', '可点击按钮，触发事件', 'addActionListener'],
        ['JTextField', '文本输入', '接收键盘输入', 'getText/setText'],
        ['JOptionPane', '弹窗工具', '消息/警告/错误弹出框', 'showMessageDialog']
      ]
    },
    highlight: '💡 SwingDemo → 创建组件 → JFrame 持有（组合关系）→ 事件回调 ActionListener（观察者模式）'
  },
  // ====== 第14页：实验步骤总览 ======
  {
    title: '📋 实验流程（共 8 步）',
    text: '从简到难策略：先创建项目框架 → 逐步骤实现5个Demo → 最终用菜单统一调用验证',
    steps: [
      { title: '① 项目创建与包', desc: 'IDEA → New Project → 包 com.swingdemo → SwingDemo 类', time: '5min' },
      { title: '② SwingDemo框架', desc: '类声明 + main方法 + 6个demoXxx()方法声明 + Scanner菜单', time: '10min' },
      { title: '③ F01 第一个窗口', desc: 'JFrame创建：setTitle/setSize/setDefaultCloseOperation/setVisible', time: '15min' },
      { title: '④ F02 按钮与标签', desc: 'JButton + ActionListener + JLabel 事件驱动编程入门', time: '25min' },
      { title: '⑤ F04 计数器', desc: 'int状态变量 + 按钮点击+1 + setText()实时刷新显示', time: '25min' },
      { title: '⑥ F03 登录界面', desc: 'JTextField + JPasswordField + JOptionPane 模态弹窗', time: '25min' },
      { title: '⑦ F05 加法计算器', desc: '综合运用：文本框+按钮+try-catch 异常处理+JOptionPane', time: '25min' },
      { title: '⑧ 运行验证', desc: 'main菜单选择1~5逐个运行5个Demo，验证全部功能', time: '10min' }
    ],
    highlight: '⏱ 总计：140min | 编码步骤详见后续页面（步骤③~⑦各对应一页）'
  },
  // ====== 第15页：编码步骤① — 项目创建 + F01 第一个窗口 ======
  {
    title: '💻 编码步骤①：项目创建 + F01 第一个窗口',
    h3: '步骤1：创建项目（10min）— IDEA → New Project → 包 com.swingdemo → SwingDemo 类',
    text: '步骤2：F01 创建第一个窗口（20min）\n• 添加 demoFirstWindow() 静态方法\n• 创建 JFrame → setTitle → setSize → setDefaultCloseOperation → setLocationRelativeTo(null) → setVisible(true)\n• 这是 Swing 入门的"Hello World"',
    code: 'package com.swingdemo;\n\nimport javax.swing.*;\n\npublic class SwingDemo {\n    public static void main(String[] args) {\n        // 调用 Demo 方法\n        demoFirstWindow();\n    }\n\n    public static void demoFirstWindow() {\n        JFrame frame = new JFrame("我的第一个Swing窗口");\n        frame.setSize(400, 300);\n        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        frame.setLocationRelativeTo(null);\n        frame.setVisible(true);\n    }\n}',
    warn: '⚠️ 导入语句 import javax.swing.*; 不能省！JFrame 在 javax.swing 包中',
    desc: '💡 运行后你会看到一个 400×300 的窗口，标题栏显示"我的第一个Swing窗口"，居中显示，点击关闭按钮程序退出'
  },
  // ====== 第16页：编码步骤②（上）— F02 按钮与标签 ======
  {
    title: '💻 编码步骤②（上）：F02 按钮与标签',
    h3: '步骤3：F02 按钮与标签互动（30min）— 事件驱动编程的核心',
    text: '核心模式：创建组件 → 注册监听器 → 事件响应\nJFrame 默认 BorderLayout，必须 setLayout(new FlowLayout())！\n按钮 addActionListener 传入匿名内部类，点击自动触发 actionPerformed',
    code: 'public static void demoButtonLabel() {\n    JFrame frame = new JFrame("按钮与标签");\n    frame.setSize(400, 200);\n    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n    frame.setLayout(new FlowLayout());  // 必须设置！\n\n    JLabel label = new JLabel("你好，Swing！");\n    JButton btn = new JButton("点击我");\n\n    btn.addActionListener(new ActionListener() {\n        @Override\n        public void actionPerformed(ActionEvent e) {\n            label.setText("按钮被点击了！");\n        }\n    });\n\n    frame.add(label);\n    frame.add(btn);\n    frame.setVisible(true);\n}',
    warn: '⚠️ @Override 注解不能省！省了就失去编译检查；不要在 actionPerformed 中写 Thread.sleep()，会卡死界面',
    desc: '💡 关联知识点②（第6页）：JLabel + JButton + ActionListener。事件驱动编程是GUI的精髓！'
  },
  // ====== 第17页：编码步骤②（下）— F04 计数器 ======
  {
    title: '💻 编码步骤②（下）：F04 计数器',
    h3: '步骤4：F04 计数器（30min）— 状态变量 + 实时刷新',
    text: '用 int 变量标记计数状态，每次点击 +1，通过 setText() 实时更新 JLabel 显示。\n注意：局部变量在匿名内部类中需用数组封装（或声明为成员变量），因为 Java 要求被匿名内部类引用的局部变量必须是 final 的。',
    code: 'public static void demoCounter() {\n    JFrame frame = new JFrame("计数器");\n    frame.setSize(300, 150);\n    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n    frame.setLayout(new FlowLayout(FlowLayout.CENTER, 20, 30));\n\n    int[] count = {0};  // 数组封装变量\n    JLabel label = new JLabel("当前值：0");\n    label.setFont(new Font("微软雅黑", Font.BOLD, 28));\n\n    JButton btn = new JButton("+1");\n    btn.addActionListener(new ActionListener() {\n        @Override\n        public void actionPerformed(ActionEvent e) {\n            count[0]++;\n            label.setText("当前值：" + count[0]);\n        }\n    });\n\n    frame.add(label);\n    frame.add(btn);\n    frame.setVisible(true);\n}',
    warn: '⚠️ 匿名内部类访问局部变量——Java 8 前必须 final，Java 8+ 隐式 final，用数组绕开不可变限制',
    desc: '💡 F04 比 F03 简单，所以先做 F04 再回头做 F03——从简到难的策略思维'
  },
  // ====== 第18页：编码步骤③（上）— F03 登录界面 ======
  {
    title: '💻 编码步骤③（上）：F03 登录界面',
    h3: '步骤5：F03 登录界面（30min）— 用户名+密码+JOptionPane弹窗',
    text: 'JTextField + JPasswordField 收集信息，判断用户名非空→弹窗，空→警告\nJOptionPane 模态弹窗会让用户必须先关弹窗才能继续操作',
    code: 'public static void demoLogin() {\n    JFrame frame = new JFrame("登录界面");\n    frame.setSize(300, 200);\n    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n    frame.setLayout(new FlowLayout(10, 15));\n\n    JTextField tfUser = new JTextField(15);\n    JPasswordField pfPass = new JPasswordField(15);\n    JButton btnLogin = new JButton("登录");\n\n    btnLogin.addActionListener(new ActionListener() {\n        @Override\n        public void actionPerformed(ActionEvent e) {\n            String username = tfUser.getText().trim();\n            if (username.isEmpty()) {\n                JOptionPane.showMessageDialog(frame,\n                    "请输入用户名！", "提示",\n                    JOptionPane.WARNING_MESSAGE);\n            } else {\n                JOptionPane.showMessageDialog(frame,\n                    "欢迎，" + username + "！", "登录成功",\n                    JOptionPane.INFORMATION_MESSAGE);\n            }\n        }\n    });\n    frame.add(new JLabel("用户名："));\n    frame.add(tfUser);\n    frame.add(new JLabel("密  码："));\n    frame.add(pfPass);\n    frame.add(btnLogin);\n    frame.setVisible(true);\n}',
    warn: '⚠️ getText() 返回 String，参与运算前必须 trim() 去空格',
    desc: '💡 关联知识点③（第7页）+ 知识点④（第8页）：JTextField + JOptionPane + JPasswordField'
  },
  // ====== 第19页：编码步骤③（下）— F05 加法计算器 ======
  {
    title: '💻 编码步骤③（下）：F05 加法计算器',
    h3: '步骤6：F05 加法计算器（30min）— 综合运用 + try-catch 异常处理，5个Demo中最复杂的',
    text: '两个 JTextField 输入数字 → Double.parseDouble() 解析 → try-catch 捕获异常 → JOptionPane 报错提示\n异常处理是必修重点！NumberFormatException 如果不捕获，程序会直接崩溃',
    code: 'public static void demoCalculator() {\n    JFrame frame = new JFrame("加法计算器");\n    frame.setSize(400, 150);\n    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n    frame.setLayout(new FlowLayout(10, 30));\n\n    JTextField tf1 = new JTextField(8);\n    JTextField tf2 = new JTextField(8);\n    JLabel lblResult = new JLabel("?");\n    lblResult.setFont(new Font("微软雅黑", Font.BOLD, 24));\n\n    JButton btn = new JButton("相加");\n    btn.addActionListener(new ActionListener() {\n        @Override\n        public void actionPerformed(ActionEvent e) {\n            try {\n                double n1 = Double.parseDouble(tf1.getText().trim());\n                double n2 = Double.parseDouble(tf2.getText().trim());\n                lblResult.setText(String.format("%.2f", n1 + n2));\n            } catch (NumberFormatException ex) {\n                JOptionPane.showMessageDialog(frame,\n                    "请输入有效的数字！", "输入错误",\n                    JOptionPane.ERROR_MESSAGE);\n            }\n        }\n    });\n    frame.add(tf1);\n    frame.add(new JLabel("  +  "));\n    frame.add(tf2);\n    frame.add(new JLabel("  =  "));\n    frame.add(lblResult);\n    frame.add(btn);\n    frame.setVisible(true);\n}',
    warn: '⚠️ NumberFormatException 是必考重点！try-catch + JOptionPane 是标准防御组合',
    desc: '💡 F05 是所有知识点的综合运用：JFrame + JTextField + JLabel + ActionListener + FlowLayout + try-catch + JOptionPane'
  },
  // ====== 第20页：测试要求 ======
  {
    title: '🧪 测试要求（共 8 个用例）',
    table: {
      headers: ['用例ID', '名称', '类型', '关联Demo', '预期结果'],
      rows: [
        ['TC-01', '窗口创建与属性', '🔵 正常', 'F01', '400×300，标题正确，关闭退出'],
        ['TC-02', '按钮改变标签', '🔵 正常', 'F02', '点击后标签变为"按钮被点击了！"'],
        ['TC-03', '登录正常流程', '🔵 正常', 'F03', '输入用户名→弹出"欢迎"信息框'],
        ['TC-04', '用户名为空', '🟡 边界', 'F03', '不输入用户名→弹出"请输入用户名"警告'],
        ['TC-05', '计数器连续点击', '🔵 正常', 'F04', '点击5次后显示数字 5'],
        ['TC-06', '计算器正常相加', '🔵 正常', 'F05', '3.5+2.7 显示 6.20'],
        ['TC-07', '计算器输入非数字', '🔴 异常', 'F05', '输入"abc"→弹出错误提示，程序不崩溃'],
        ['TC-08', '计算器输入空值', '🟡 边界', 'F05', '空输入→弹出错误提示']
      ]
    },
    warn: '⚠️ TC-07 和 TC-08 最关键！异常处理能力是区分优秀和及格的分水岭',
    desc: '💡 通过标准：P0功能(F01-F02)全部通过 + P1功能(F03-F04)基本通过 + P2功能(F05)异常正确处理'
  },
  // ====== 第21页：提交要求 + 进阶挑战 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📁 源码文件：SwingDemo.java（包声明 package com.swingdemo;）',
      '📦 压缩包命名：{学号}_{姓名}_实训8.zip',
      '📸 运行截图：5个Demo每个至少1张 + F03登录弹窗 + F05错误提示 = 7张截图',
      '📄 实验报告：基本信息→实训目标→关键代码→运行截图→问题记录→进阶挑战→自我评价',
      '🏆 ⭐ 挑战① 美化计算器：修改字体/颜色/背景，让界面更好看',
      '🏆 ⭐⭐ 挑战② 多功能计算器：增加 - × ÷ 按钮，支持四则运算',
      '🏆 ⭐⭐⭐ 挑战③ 背景色切换器：添加"换色"按钮，随机改变窗口背景色'
    ],
    highlight: '💡 进阶挑战选做，每完成一个加 5 分！挑战③最具技术含量，推荐尝试'
  }
];

// ============================================================
//  escapeHtml — 防止 XSS
// ============================================================
function escapeHtml(str) {
  if (typeof str !== 'string') return String(str);
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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
  var types = 'String|System|Scanner|JFrame|JLabel|JButton|JTextField|JPasswordField|JOptionPane|ActionListener|ActionEvent|Double|Integer|Font|Color|Dimension|FlowLayout|BorderLayout|GridLayout|SwingUtilities|NumberFormatException|Exception|RuntimeException|Object|Component|Container|JPanel|JMenuBar|JMenu|JMenuItem|List|ArrayList|Iterator|Arrays|Collections|Math|StringBuilder|StringBuffer';
  escaped = escaped.replace(new RegExp('\\b(' + types + ')\\b', 'g'), '<span data-hl="tp">$1</span>');
  // ⑥ 注解 @Override
  escaped = escaped.replace(/@(\w+)/g, '<span data-hl="fn">@$1</span>');
  // ⑦ 方法调用（xxx( 中的 xxx）
  escaped = escaped.replace(/\b([a-z_]\w*)\s*\(/g, '<span data-hl="fn">$1</span>(');
  // ⑧ 运算符（用占位符保护已有HTML标签，防止正则匹配 data-hl 中的 - 和 =）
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
    var css = child.priority === 'high' ? 'rd' : child.priority === 'mid' ? 'yw' : 'gr';
    html += '<div class="branch"><div class="node ' + css + '">' +
      '<span class="fn">' + escapeHtml(child.name) + '</span>';
    if (child.desc) html += '<span class="fp">' + escapeHtml(child.desc) + '</span>';
    if (child.desc2) html += '<span class="fp">' + escapeHtml(child.desc2) + '</span>';
    html += '</div></div>';
  });
  html += '</div></div>';
  return html;
}

// ============================================================
//  buildFeatures — 渲染功能详情列表
// ============================================================
function buildFeatures(features) {
  var html = '<div class="features">';
  (features || []).forEach(function(f) {
    var css = f.priority === 'high' ? 'rd' : f.priority === 'mid' ? 'yw' : 'gr';
    html += '<div class="feat ' + css + '">' +
      '<div class="fn">' + escapeHtml(f.name) + '</div>' +
      '<div class="fd">' + escapeHtml(f.desc || '') + '</div>' +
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
    html += '<div class="step">' +
      '<div class="sn">' + escapeHtml(s.title) + '</div>' +
      '<div class="sd">' + escapeHtml(s.desc) + '</div>';
    if (s.time) html += '<div class="stime">' + escapeHtml(s.time) + '</div>';
    html += '</div>';
  });
  html += '</div>';
  return html;
}

// ============================================================
//  buildUMLMermaidText — 生成 Mermaid classDiagram 文本
// ============================================================
function buildUMLMermaidText(data) {
  if (!data || !data.classes) return '';
  var lines = ['classDiagram'];
  data.classes.forEach(function(cls) {
    var name = cls.name.replace(/\s*\(JDK\)/g, '').replace(/\//g, '_');
    lines.push('    class ' + name + ' {');
    if (cls.name.indexOf('(JDK)') !== -1) {
      lines.push('        <<JDK>>');
    }
    // fields
    cls.fields.forEach(function(f) {
      var sig = f.sig || f;
      if (sig.indexOf('(') !== -1) {
        // 方法签名放入 fields 区 → 作为构造/方法显示
        sig = sig.replace(/\$/g, ' ');
        lines.push('        ' + sig);
      } else {
        lines.push('        ' + sig);
      }
    });
    // methods
    cls.methods.forEach(function(m) {
      var sig = m.sig || m;
      sig = sig.replace(/\$/g, ' ');
      // 简化参数列表（去掉参数名只保留类型）
      sig = sig.replace(/\(([^)]*)\)/g, function(match, params) {
        if (!params.trim()) return '()';
        var types = params.split(',').map(function(p) {
          return p.trim().split(/\s+/)[0].replace(/\[\]/g, '');
        });
        return '(' + types.join(',') + ')';
      });
      lines.push('        ' + sig);
    });
    lines.push('    }');
  });
  if (data.calls) {
    data.calls.forEach(function(c) {
      var from = c.from.replace(/\s*\(JDK\)/g, '').replace(/\//g, '_');
      var to = c.to.replace(/\s*\(JDK\)/g, '').replace(/\//g, '_');
      lines.push('    ' + from + ' --> ' + to + ' : ' + c.desc);
    });
  }
  var fullText = lines.join('\n');
  console.log('[UML] Mermaid text:\n' + fullText);
  return fullText || 'classDiagram\n    class Test {\n        +String name\n    }';
}

// ============================================================
//  renderMermaidSlide — 渲染 Mermaid 图表
// ============================================================
var _mermaidInitialized = false;

function renderMermaidSlide(slideIdx) {
  var s = slides[slideIdx];
  if (!s || s.diagram !== 'uml' || !s.umlData) return;
  var slide = document.getElementById('slide-' + slideIdx);
  if (!slide) return;
  var container = slide.querySelector('.mermaid-container .mermaid');
  if (!container || container.dataset.rendered === '1') return;
  container.dataset.rendered = '1';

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
    var text = buildUMLMermaidText(s.umlData);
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

// ============================================================
//  buildSlideHtml — 根据幻灯片数据生成 HTML
// ============================================================
var current = 0;
var container = document.getElementById('slides');

function buildSlideHtml(idx) {
  var s = slides[idx];
  if (!s) return '';

  // 粒子效果
  var particles = '<div class="particles">' +
    '<div class="p"></div><div class="p"></div><div class="p"></div>' +
    '<div class="p"></div><div class="p"></div><div class="p"></div>' +
    '<div class="p"></div><div class="p"></div></div>';

  var body = '';

  // 封面
  if (s.type === 'cover') {
    var html = '<div class="slide slide-cover active" id="slide-' + idx + '">' + particles +
      '<div class="progress-bar" style="width:' + ((idx + 1) / slides.length * 100).toFixed(1) + '%"></div>';
    if (s.badge) html += '<div class="cover-badge">' + escapeHtml(s.badge) + '</div>';
    html += '<div class="slide-title">' + escapeHtml(s.title) + '</div>' +
      '<div class="slide-sub">' + escapeHtml(s.subtitle || '') + '</div>' +
      '<div class="slide-meta">' + escapeHtml(s.meta || '') + '</div>';
    if (s.tagline) html += '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>';
    html += '</div></div>';
    return html;
  }

  // 通用布局
  // items
  if (s.items) {
    body += '<ul>';
    s.items.forEach(function(item) { body += '<li>' + escapeHtml(item) + '</li>'; });
    body += '</ul>';
  }

  // text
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
    s.table.headers.forEach(function(h) { body += '<th>' + escapeHtml(h) + '</th>'; });
    body += '</tr>';
    s.table.rows.forEach(function(row) {
      body += '<tr>';
      row.forEach(function(cell) { body += '<td>' + escapeHtml(cell) + '</td>'; });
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

  // 图表（prepend）
  if (s.diagram === 'tree' && s.treeData) body = buildTree(s.treeData) + body;
  if (s.diagram === 'tree' && s.features) body = body + buildFeatures(s.features);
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

// ============================================================
//  音频播放 & 字幕同步引擎（技能3）
// ============================================================
var audioEl = null;
var subtitles = [];
var rafSubIdx = 0;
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

  // 隐藏字幕容器
  var subContainer = document.querySelector('.subtitle-container');
  if (subContainer) subContainer.classList.remove('show');

  audioEl = new Audio('voice8/slide_' + String(pageNum).padStart(2, '0') + '.mp3');
  audioEl.preload = 'metadata';
  audioEl.playbackRate = currentSpeed;
  audioEl.addEventListener('ended', function() {
    var subContainer = document.querySelector('.subtitle-container');
    if (subContainer) subContainer.classList.remove('show');
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  });

  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
}

function updateSubtitles() {
  if (!audioEl || audioEl.paused) return;
  var currentTime = audioEl.currentTime;
  var subs = subtitles;
  var newIdx = rafSubIdx;
  for (var i = subs.length - 1; i >= 0; i--) {
    if (currentTime >= subs[i].start) { newIdx = i; break; }
  }
  while (newIdx + 1 < subs.length && currentTime >= subs[newIdx + 1].start) { newIdx++; }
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
    // 显示字幕容器
    var subContainer = document.querySelector('.subtitle-container');
    if (subContainer) subContainer.classList.add('show');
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
  if (btn) { e.preventDefault(); e.stopPropagation(); togglePlay(); return; }
  var speedBtn = e.target.closest('.speed-btn');
  if (speedBtn) { e.preventDefault(); e.stopPropagation(); setSpeed(parseFloat(speedBtn.getAttribute('data-speed'))); return; }
});

// ============================================================
//  渲染 & 导航
// ============================================================
function renderAllSlides() {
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
document.addEventListener('keydown', function(e) {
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
  var navBtn = e.target.closest('.nav-btn');
  if (!navBtn || navBtn.disabled) return;
  if (navBtn.dataset.action === 'prev') goTo(current - 1);
  else if (navBtn.dataset.action === 'next') goTo(current + 1);
});

renderAllSlides();
window._slidesReady = true;
