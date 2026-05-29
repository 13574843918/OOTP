// ============================================================
//  实训3：购物车管理系统 —— 课堂讲解PPT
//  幻灯片数据 + 渲染引擎 + 音频/字幕同步引擎
// ============================================================

// ============================================================
//  幻灯片数据（共19页）
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '\uD83D\uDED2 实训3：购物车管理系统',
    subtitle: '基于 ArrayList 与泛型的购物车管理',
    meta: '\u23F1 180\u5206\u949F | \uD83C\uDF93 Java\u9762\u5411\u5BF9\u8C61\u7F16\u7A0B\u5B9E\u8BAD',
    tagline: '\u201C\u7528\u52A8\u6001\u96C6\u5408\uFF0C\u7BA1\u597D\u4F60\u7684\u8D2D\u7269\u8F66\u201D',
    badge: '\uD83D\uDCE6 \u5B9E\u8BAD\u9879\u76EE\u4E09',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '\uD83C\uDFAF 本次课，你将学会',
    items: [
      '\u2705 用 ArrayList 代替静态数组，实现动态购物车管理',
      '\u2705 掌握泛型集合的安全类型约束',
      '\u2705 用增强 for 循环遍历 ArrayList 显示商品列表',
      '\u2705 用迭代器 Iterator 安全删除集合元素',
      '\u2705 用 Collections.sort() + Lambda 实现按价格排序',
      '\u2705 理解三层架构（Entity / Service / UI）职责分离',
      '\u2705 独立完成购物车管理系统全流程编码与测试'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '\uD83D\uDCD6 项目背景',
    text: '\uD83C\uDFED 2026年"智慧零售"数字化战略全面推进，长沙市政府出台《数字企业示范区建设方案》。线上购物已成为主流消费方式，消费者对商品查询、购物车管理的实时性要求越来越高，各大电商平台纷纷优化后端订单管理系统。',
    text2: '\uD83D\uDCCB 某初创电商平台主营3C数码产品，目前其购物车模块仍采用静态数组(Item[])管理，存在容量固定、增删操作繁琐低效、遍历查找低效等突出问题，上周618大促期间就发生了3次购物车溢出导致的订单丢失客诉。',
    text3: '\uD83D\uDCA5 公司CTO在复盘会上明确要求：立即替换静态数组！新方案必须支持动态扩容、高效的增删改查，并且代码结构要清晰，便于后续升级为数据库版。技术委员会最终选定 ArrayList + 泛型方案。',
    text4: '\uD83C\uDFAF 你作为电商研发中心初级Java开发工程师，被分配到"V2.0攻坚组"。需要在180分钟内，独立完成一个基于ArrayList动态集合的控制台版购物车管理原型系统，涵盖8个核心功能。',
    highlight: '\u2B50 替代静态数组 \u2192 ArrayList动态管理——这是你的第一个企业级重构任务！'
  },
  // ====== 第4页：技术栈总览 ======
  {
    title: '\uD83D\uDEE0 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['ArrayList', '集合管理', 'ShoppingCart 内部用 ArrayList<Item> 存储所有商品'],
        ['泛型 (Generic)', '类型安全', '<Item> 限定集合元素类型，编译时类型检查'],
        ['增强 for 循环', '遍历集合', 'showCart() 显示商品 / calculateTotal() 累加总价'],
        ['迭代器 Iterator', '安全删除', 'removeItem() 遍历查找 + it.remove() 安全删除'],
        ['Collections.sort()', '排序工具', 'sortByPrice() 按单价升序排列 (Lambda)'],
        ['方法重写 @Override', '自定义输出', 'Item.toString() 格式化输出商品表格行']
      ]
    }
  },
  // ====== 第5页：知识点① ArrayList ======
  {
    title: '\uD83D\uDCD6 知识点\u2460：ArrayList \u2014 动态数组',
    h3: 'ArrayList就像超市里的弹性货架——放满了自动加层板，取空了自动缩空间',
    text: '\u2022 自动扩容：容量不足时自动增长 50%，无需手动管理数组大小\n\u2022 CRUD方法：add() / remove() / set() / get() / clear() 五大核心操作\n\u2022 支持 for-each、迭代器、索引遍历三种方式',
    code: '// ArrayList 在本实训中的典型操作\nimport java.util.ArrayList;\n\n// 创建（菱形语法）\nArrayList<Item> items = new ArrayList<>();\n\n// 添加\nitems.add(new Item("A001", "Java编程思想", 89.0, 2));\n\n// 获取大小与判断空\nint count = items.size();       // 商品种类数\nboolean empty = items.isEmpty(); // 是否为空\n\n// 清空\nitems.clear();',
    warn: '\u26A0\uFE0F 易错：items.remove(id) 按值删除不行！应先遍历查找再用 index 或 iterator.remove()',
    desc: '\uD83D\uDCA1 本实训：ShoppingCart类内部用 ArrayList<Item> items 存储所有商品'
  },
  // ====== 第6页：知识点② 泛型 ======
  {
    title: '\uD83D\uDCD6 知识点\u2461：泛型 (Generic) \u2014 参数化类型',
    h3: '泛型就像分类垃圾桶——指定了能扔什么类型的东西，扔错编译器就报警',
    text: '\u2022 类型安全：ArrayList<Item> 保证只能存放Item类型，取出时无需强转\n\u2022 编译时检查：试图添加非Item对象时，编译阶段就会报错\n\u2022 菱形语法：JDK 7+ 支持 new ArrayList<>()，编译器自动推断类型',
    code: '// 带泛型 vs 不带泛型的对比\n\n// \u2705 使用泛型（推荐）\nArrayList<Item> items = new ArrayList<>();\nitems.add(new Item("A001", "书", 10, 1));\nItem item = items.get(0);  // \u2705 直接返回Item\n\n// \u274C 不使用泛型（不推荐）\nArrayList raw = new ArrayList();\nraw.add("字符串");\nItem i = (Item) raw.get(0); // \u274C ClassCastException！',
    warn: '\u26A0\uFE0F 基本类型不能做泛型参数：ArrayList<int> \u2192 用 Integer 包装类',
    desc: '\uD83D\uDCA1 本实训：private ArrayList<Item> items 限定集合元素类型'
  },
  // ====== 第7页：知识点③ 增强for循环 ======
  {
    title: '\uD83D\uDCD6 知识点\u2462：增强 for 循环 (for-each)',
    h3: 'for-each就像传送带——把集合里的元素一个个送到你面前，你只管处理，不用管索引',
    text: '\u2022 语法简洁：for(Item item : items) 无需写索引变量\n\u2022 自动遍历：内部使用迭代器依次取出每个元素\n\u2022 只读场景：适合遍历查看、累加计算等不修改集合结构的操作',
    code: '// F04：显示购物车（增强for循环遍历）\npublic void showCart() {\n    if (items.isEmpty()) {\n        System.out.println("\uD83D\uDED2 购物车是空的");\n        return;\n    }\n    for (Item item : items) {\n        System.out.println(item); // 自动调用 toString()\n    }\n}\n\n// F05：计算总价\npublic double calculateTotal() {\n    double sum = 0;\n    for (Item item : items) {\n        sum += item.getPrice() * item.getQuantity();\n    }\n    return sum;\n}',
    warn: '\u26A0\uFE0F 遍历中调用 items.remove(item) \u2192 ConcurrentModificationException！用迭代器 it.remove()',
    desc: '\uD83D\uDCA1 本实训：showCart() 和 calculateTotal() 都用 for-each 遍历 ArrayList'
  },
  // ====== 第8页：知识点④ 迭代器 ======
  {
    title: '\uD83D\uDCD6 知识点\u2463：迭代器 (Iterator)',
    h3: 'Iterator就像图书馆的检索员——一次查一本书，查到目标后可以安全地抽走它',
    text: '\u2022 安全删除：调用 it.remove() 在遍历过程中删除当前元素，不会抛异常\n\u2022 通用接口：所有Collection的子类都有iterator()方法\n\u2022 三步：hasNext() 判断 \u2192 next() 获取 \u2192 remove() 删除',
    code: '// F02：删除商品（使用迭代器安全删除）\npublic boolean removeItem(String id) {\n    Iterator<Item> it = items.iterator();\n    while (it.hasNext()) {\n        Item item = it.next();\n        if (item.getId().equalsIgnoreCase(id)) {\n            it.remove();  // \u2705 安全删除当前元素\n            System.out.println("\u2705 已删除商品：" + item.getName());\n            return true;\n        }\n    }\n    System.out.println("\u274C 未找到商品ID：" + id);\n    return false;\n}',
    warn: '\u26A0\uFE0F 一次 next() 后只能调用一次 remove()，否则 IllegalStateException',
    desc: '\uD83D\uDCA1 本实训：removeItem() 使用迭代器遍历查找匹配ID，找到后安全删除'
  },
  // ====== 第9页：知识点⑤~⑥ 排序+方法重写 ======
  {
    title: '\uD83D\uDCD6 知识点\u2464~\u2465：排序 + 方法重写',
    h3: '\u2464 Collections.sort() — 自动分拣机',
    text: '\u2022 Collections.sort(list, comparator) 按自定义规则排序\n\u2022 Lambda (i1,i2) \u2192 Double.compare(...) 升序\n\u2022 降序：调换 i1/i2 顺序即可',
    code: '// F06：按价格排序（Collections.sort + Lambda）\npublic void sortByPrice() {\n    if (items.isEmpty()) {\n        System.out.println("\uD83D\uDED2 购物车是空的，无法排序");\n        return;\n    }\n    Collections.sort(items, (i1, i2) ->\n        Double.compare(i1.getPrice(), i2.getPrice()));\n    System.out.println("\u2705 已按价格升序排序：");\n    showCart();\n}',
    h4: '\u2465 方法重写 — @Override 运行时多态',
    text2: '\u2022 @Override 告诉编译器这是重写父类方法\n\u2022 toString() 返回格式化字符串，System.out.println 自动调用',
    code2: '@Override\npublic String toString() {\n    return String.format("| %-4s | %-10s | \u00A5%6.2f | x%d | \u00A5%6.2f |",\n        id, name, price, quantity, price * quantity);\n}\n// 输出：| A001 | Java编程思想 | \u00A589.00 | x2 | \u00A5178.00 |',
    warn: '\u26A0\uFE0F Double.compare() 处理浮点精确比较，别用减号！方法重写务必加 @Override',
    desc: '\uD83D\uDCA1 排序 + 重写 + 封装 = Java面向对象三大基本功'
  },
  // ====== 第10页：功能结构（树形图） ======
  {
    title: '\uD83D\uDCCB 系统功能结构',
    text: '整个系统围绕 8 个核心功能展开，按模块划分为三大子系统：',
    diagram: 'tree',
    treeData: {
      name: '\uD83D\uDED2 购物车管理系统',
      children: [
        { name: '\uD83D\uDD35 核心管理', desc: '添加/删除/修改/清空', priority: 'high' },
        { name: '\uD83D\uDFE1 查询统计', desc: '显示/总价/排序', priority: 'mid' },
        { name: '\uD83D\uDFE2 系统管理', desc: '退出系统', priority: 'green' }
      ]
    },
    features: [
      { name: 'F01 \u2795 添加商品', desc: '输入ID、名称、单价、数量 \u2192 创建Item对象\u2192 addItem()', module: '\u6838\u5FC3\u7BA1\u7406' },
      { name: 'F02 \uD83D\uDDD1 删除商品', desc: '按ID匹配 \u2192 迭代器安全删除 \u2192 不区分大小写', module: '\u6838\u5FC3\u7BA1\u7406' },
      { name: 'F03 \u270F\uFE0F 修改数量', desc: '查找商品 \u2192 setQuantity() \u2192 校验 \u2265 0', module: '\u6838\u5FC3\u7BA1\u7406' },
      { name: 'F07 \uD83D\uDD11 清空购物车', desc: 'clear() 清空集合 \u2192 确认提示 (y/n)', module: '\u6838\u5FC3\u7BA1\u7406' },
      { name: 'F04 \uD83D\uDCE4 显示购物车', desc: 'for-each遍历 \u2192 打印边框表格\u2192 空车提示', module: '\u67E5\u8BE2\u7EDF\u8BA1' },
      { name: 'F05 \uD83D\uDCB0 计算总价', desc: 'for-each 累加 \u2192 \u00A5XXX.XX 输出', module: '\u67E5\u8BE2\u7EDF\u8BA1' },
      { name: 'F06 \uD83D\uDD04 按价格排序', desc: 'Collections.sort + Lambda 按单价升序', module: '\u67E5\u8BE2\u7EDF\u8BA1' },
      { name: 'F08 \uD83D\uDEAA 退出系统', desc: 'System.exit(0) 或 break退出循环', module: '\u7CFB\u7EDF\u7BA1\u7406' }
    ],
    highlight: '\uD83D\uDCA1 8个功能分别对应 ShoppingCart 的公开方法和 TestSystem 的菜单项'
  },
  // ====== 第11页：类设计（上）— UML类图 ======
  {
    title: '\uD83D\uDCD0 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'Item', type: 'entity',
          fields: ['-String id','-String name','-double price','-int quantity'],
          methods: ['+Item(String,String,double,int)','+getId() String','+setId(String) void','+getName() String','+setName(String) void','+getPrice() double','+setPrice(double) void','+getQuantity() int','+setQuantity(int) void','+toString() String'] },
        { name: 'ShoppingCart', type: 'business',
          fields: ['-ArrayList<Item> items'],
          methods: ['+ShoppingCart()','+addItem(Item) void','+removeItem(String) boolean','+updateQuantity(String,int) boolean','+showCart() void','+calculateTotal() double','+sortByPrice() void','+clearCart() void','+findItemById(String) Item'] },
        { name: 'TestSystem', type: 'client',
          fields: ['-Scanner sc','-ShoppingCart cart'],
          methods: ['+main(String[]) void','+printMenu() void','+handleAddItem() void','+handleRemoveItem() void','+handleUpdateQuantity() void','+handleShowTotal() void','+handleClearCart() void'] }
      ]
    },
    desc: 'Entity(Item) \u2192 Service(ShoppingCart) \u2192 UI(TestSystem)，上层调用下层，下层不依赖上层'
  },
  // ====== 第12页：类设计（下）— 职责说明 ======
  {
    title: '\uD83D\uDCD0 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '职责', '关键成员'],
      rows: [
        ['Item', '数据层 (Entity)', '封装商品基本信息', '4个私有字段 + Getter/Setter + toString()'],
        ['ShoppingCart', '业务层 (Service)', '管理商品集合，提供CRUD操作', 'ArrayList<Item> + 7个公开方法'],
        ['TestSystem', '表现层 (UI)', '控制台交互，菜单循环', 'Scanner + while-true + switch']
      ]
    },
    highlight: '\uD83D\uDCA1 ShoppingCart 持有 ArrayList<Item>，这是核心数据容器'
  },
  // ====== 第13页：实验步骤总览 ======
  {
    title: '\uD83D\uDCCB 实验步骤总览',
    h3: '6个阶段，110分钟完成编码与测试',
    steps: [
      { title: '新建项目', desc: 'IDEA新建 ShoppingCartSystem，创建 entity/service 包', time: '10min' },
      { title: 'Item.java', desc: '数据层：私有字段 + 全参构造 + Getter/Setter + toString', time: '20min' },
      { title: 'ShoppingCart.java', desc: '业务层：ArrayList + 增删改查 + 排序 + 清空', time: '40min' },
      { title: 'TestSystem.java', desc: '表现层：菜单循环 + switch分支 + Scanner输入', time: '30min' },
      { title: '运行测试', desc: '运行TestSystem.main()，按TC-01~TC-10逐项验证', time: '10min' },
      { title: '进阶挑战', desc: '选做：商品查重/折扣系统/多字段排序/持久化', time: '30min' }
    ]
  },
  // ====== 第14页：编码步骤① 准备工作 ======
  {
    title: '\uD83D\uDCBB 编码步骤\u2460：新建项目与基础结构',
    h3: '步骤1：新建项目（5min）',
    text: '\u2022 File \u2192 New \u2192 Project \u2192 选择 Java \u2192 名称：ShoppingCartSystem\n\u2022 src目录 \u2192 New \u2192 Package \u2192 entity（数据模型层）\n\u2022 src目录 \u2192 New \u2192 Package \u2192 service（业务逻辑层）\n\u2022 TestSystem放在默认包（src根目录）',
    code: 'ShoppingCartSystem/\n\u2514\u2500\u2500 src/\n    \u251C\u2500\u2500 entity/\n    \u2502   \u2514\u2500\u2500 Item.java        \u2190 商品实体类\n    \u251C\u2500\u2500 service/\n    \u2502   \u2514\u2500\u2500 ShoppingCart.java  \u2190 购物车业务类\n    \u2514\u2500\u2500 TestSystem.java       \u2190 主程序入口',
    warn: '\u26A0\uFE0F Item放entity包，ShoppingCart放service包，TestSystem放默认包（无package）',
    desc: '\uD83D\uDCA1 包结构体现了三层架构的分离思想'
  },
  // ====== 第15页：编码步骤② Item.java ======
  {
    title: '\uD83D\uDCDD Item.java — 实体类（数据层）',
    h3: '数据层职责：封装商品的全部信息',
    text: '\u2022 字段全部 private，构造设初始值\n\u2022 getter/setter 提供访问通道\n\u2022 setter中加入边界校验（quantity \u2265 0, price > 0）\n\u2022 toString() 格式化输出表格行',
    code: '// entity/Item.java — 核心代码\npublic class Item {\n    private String id;\n    private String name;\n    private double price;\n    private int quantity;\n\n    public Item(String id, String name, double price, int quantity) {\n        this.id = id;\n        this.name = name;\n        this.price = price;\n        this.quantity = quantity;\n    }\n\n    public void setQuantity(int quantity) {\n        if (quantity >= 0) this.quantity = quantity;\n    }\n\n    @Override\n    public String toString() {\n        return String.format("| %-4s | %-10s | \u00A5%6.2f | x%d | \u00A5%6.2f |",\n                id, name, price, quantity, price * quantity);\n    }\n}',
    warn: '\u26A0\uFE0F setter必须写 this.xxx = xxx（this不能省）；quantity \u2265 0，price > 0',
    desc: '\uD83D\uDCA1 实体类只有数据没有业务逻辑'
  },
  // ====== 第16页：编码步骤③ ShoppingCart.java ======
  {
    title: '\uD83D\uDCDD ShoppingCart.java — 关键方法（业务层）',
    h3: '业务层职责：增删改查+排序，操作 ArrayList<Item>',
    text: '\u2022 持有 ArrayList<Item> 作为数据容器\n\u2022 addItem() — 增 / showCart() — 查\n\u2022 removeItem() — 删（迭代器安全删除）\n\u2022 updateQuantity() — 改 / sortByPrice() — 排序',
    code: '// ShoppingCart.java — 核心方法\npublic class ShoppingCart {\n    private ArrayList<Item> items = new ArrayList<>();\n\n    // F02: 删除商品（迭代器安全删除）\n    public boolean removeItem(String id) {\n        Iterator<Item> it = items.iterator();\n        while (it.hasNext()) {\n            Item item = it.next();\n            if (item.getId().equalsIgnoreCase(id)) {\n                it.remove();\n                System.out.println("\u2705 已删除商品：" + item.getName());\n                return true;\n            }\n        }\n        return false;\n    }\n\n    // F06: 按价格排序(Lambda)\n    public void sortByPrice() {\n        Collections.sort(items, (i1, i2) ->\n            Double.compare(i1.getPrice(), i2.getPrice()));\n        showCart();\n    }\n}',
    code2: '// F04: 显示购物车（for-each遍历）\npublic void showCart() {\n    if (items.isEmpty()) {\n        System.out.println("\uD83D\uDED2 购物车是空的");\n        return;\n    }\n    for (Item item : items) {\n        System.out.println(item);\n    }\n}\n\n// F05: 计算总价\npublic double calculateTotal() {\n    double sum = 0;\n    for (Item item : items) {\n        sum += item.getPrice() * item.getQuantity();\n    }\n    return sum;\n}\n\n// F07: 清空购物车\npublic void clearCart() {\n    items.clear();\n    System.out.println("\uD83D\uDD11 购物车已清空！");\n}',
    warn: '\u26A0\uFE0F equalsIgnoreCase() 比较ID，Iterator.remove() 是遍历删除的唯一安全方式',
    desc: '\uD83D\uDCA1 业务层持有集合，方法返回 boolean 告知调用方操作结果'
  },
  // ====== 第17页：编码步骤④ TestSystem.java ======
  {
    title: '\uD83D\uDCBB 编码步骤\u2463：TestSystem.java — 表现层',
    h3: '表现层职责：菜单循环 + 用户交互 + 调用业务层',
    text: '\u2022 main方法创建ShoppingCart实例，进入 while-true 菜单循环\n\u2022 printMenu() 显示8个功能选项\n\u2022 switch 分支调用对应的 handleXXX() 方法\n\u2022 所有业务都委托给 ShoppingCart 处理',
    code: '// TestSystem.java — 菜单循环核心\npublic class TestSystem {\n    private static Scanner sc = new Scanner(System.in);\n    private static ShoppingCart cart = new ShoppingCart();\n\n    public static void main(String[] args) {\n        while (true) {\n            printMenu();\n            String input = sc.nextLine().trim();\n            switch (input) {\n                case "1": handleAddItem(); break;\n                case "2": handleRemoveItem(); break;\n                case "3": handleUpdateQuantity(); break;\n                case "4": cart.showCart(); break;\n                case "5": handleShowTotal(); break;\n                case "6": cart.sortByPrice(); break;\n                case "7": handleClearCart(); break;\n                case "0": System.out.println("感谢使用，再见！"); System.exit(0);\n                default: System.out.println("\u274C 无效选项！");\n            }\n        }\n    }\n\n    public static void printMenu() {\n        System.out.println("\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557");\n        System.out.println("\u2551    \uD83D\uDED2 购物车管理系统              \u2551");\n        System.out.println("\u2551 1. \u2795 添加商品                \u2551");\n        System.out.println("\u2551 2. \uD83D\uDDD1 删除商品                \u2551");\n        System.out.println("\u2551 3. \u270F\uFE0F 修改数量                \u2551");\n        System.out.println("\u2551 4. \uD83D\uDCE4 显示购物车              \u2551");\n        System.out.println("\u2551 5. \uD83D\uDCB0 计算总价               \u2551");\n        System.out.println("\u2551 6. \uD83D\uDD04 按价格排序              \u2551");\n        System.out.println("\u2551 7. \uD83D\uDD11 清空购物车              \u2551");\n        System.out.println("\u2551 0. \uD83D\uDEAA 退出系统               \u2551");\n        System.out.println("\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D");\n    }\n}',
    warn: '\u26A0\uFE0F TestSystem只负责菜单和输入，业务逻辑委托给 ShoppingCart——不要在TestSystem里直接操作items',
    desc: '\uD83D\uDCA1 三层调用链：TestSystem \u2192 ShoppingCart \u2192 Item'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '\uD83E\uDDEA 测试要求与用例（10个）',
    table: {
      headers: ['用例ID', '测试名称', '类型', '预期结果'],
      rows: [
        ['TC-01', '系统启动与菜单', '基础', '显示8个菜单项，等待输入'],
        ['TC-02A', '添加商品—正常', '基础', 'A001添加成功'],
        ['TC-02B', '添加商品—单价为0', '边界', '可添加（建议增加校验）'],
        ['TC-04A', '计算总价—正常', '基础', '\u00A5223.50'],
        ['TC-04B', '计算总价—空车', '边界', '\u00A50.00，不崩溃'],
        ['TC-05A', '删除商品—ID存在', '基础', '删除成功'],
        ['TC-05B', '删除商品—ID不存在', '边界', '提示未找到'],
        ['TC-06B', '修改数量—负数', '边界', '拒绝，保持原值'],
        ['TC-07', '按价格排序', '基础', '升序排列'],
        ['TC-10A', '完整购物流程', '集成', '全流程无异常']
      ]
    },
    highlight: '\u2705 通过标准：所有用例输出一致 + 程序不崩溃 + 数据一致'
  },
  // ====== 第19页：提交要求 ======
  {
    title: '\uD83D\uDCDD 提交要求 + 进阶挑战',
    items: [
      '\uD83D\uDCC5 截止时间: 当天 23:59',
      '\uD83D\uDCC1 提交格式: 学号_姓名_实训3.docx 或 .pdf',
      '\uD83D\uDCC4 提交内容: 仅提交实训报告（不用提交源码文件）',
      '',
      '\uD83D\uDCCB 报告应包含:',
      '  \u2460 项目概述与需求分析',
      '  \u2461 类设计与UML类图',
      '  \u2462 核心代码片段(Item/ShoppingCart/ArrayList遍历/排序)',
      '  \u2463 系统测试结果(测试用例表 + 运行截图)',
      '  \u2464 运行结果截图(菜单/添加/显示/排序各至少一张)',
      '  \u2465 实训总结与心得体会',
      '',
      '\uD83C\uDFC6 进阶挑战(选做,每完成一个加5分):',
      '  \uD83D\uDD25 挑战1: 商品查重(equals+hashCode)',
      '  \uD83D\uDD25 挑战2: 折扣系统(满200打9折/满500打8折)',
      '  \uD83D\uDD25 挑战3: 多字段排序(分类+价格)',
      '  \uD83D\uDD25 挑战4: 购物车持久化(文件IO)'
    ],
    highlight: '\uD83D\uDCA1 进阶挑战选做，每完成一个加5分，最多加20分'
  }
];

// ============================================================
//  渲染引擎
// ============================================================
const container = document.getElementById('slides');
let current = 0;
var umlSlideData = {};

function escapeHtml(text) {
  if (!text) return '';
  return String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function buildFeatures(features) {
  if (!features || !features.length) return '';
  var grouped = {}, order = [];
  features.forEach(function(f) {
    var mod = f.module || '其他';
    if (!grouped[mod]) { grouped[mod] = []; order.push(mod); }
    grouped[mod].push(f);
  });
  var html = '<div class="features">';
  order.forEach(function(mod) {
    grouped[mod].forEach(function(f) {
      var pCls = f.priority === 'high' ? 'p0' : f.priority === 'mid' ? 'p1' : '';
      html += '<div class="f-item ' + pCls + '">'
        + '<span class="f-name">' + escapeHtml(f.name) + '</span>'
        + '<span class="f-desc">' + escapeHtml(f.desc) + '</span></div>';
    });
  });
  html += '</div>';
  return html;
}

function buildSteps(stepsArr) {
  if (!stepsArr || !stepsArr.length) return '';
  var html = '<ul class="steps">';
  stepsArr.forEach(function(s) {
    html += '<li><strong>' + escapeHtml(s.title) + '</strong> &nbsp; ' + escapeHtml(s.desc);
    if (s.time) html += '<br><span style="color:rgba(255,255,255,.3);font-size:18px">\u23F1 ' + escapeHtml(s.time) + '</span>';
    html += '</li>';
  });
  html += '</ul>';
  return html;
}

function buildCode(codeText) {
  if (!codeText) return '';
  if (Array.isArray(codeText)) codeText = codeText.join('\n');
  function hl(text) {
    var tokens = [], i = 0;
    while (i < text.length) {
      if (text.substr(i, 2) === '//') { tokens.push({t:'cm',v:text.substr(i)}); break; }
      if (text[i] === '"') {
        var end = i + 1;
        while (end < text.length && text[end] !== '"') { if (text[end] === '\\') end++; end++; }
        if (end < text.length) end++;
        tokens.push({t:'str',v:text.substr(i,end-i)}); i = end; continue;
      }
      if (/[0-9]/.test(text[i]) && (i===0 || /[^a-zA-Z_]/.test(text[i-1]))) {
        var end = i; while (end < text.length && /[0-9.]/.test(text[end])) end++;
        tokens.push({t:'num',v:text.substr(i,end-i)}); i = end; continue;
      }
      if (/[a-zA-Z_]/.test(text[i])) {
        var end = i; while (end < text.length && /[a-zA-Z0-9_]/.test(text[end])) end++;
        var word = text.substr(i,end-i), isFun = end < text.length && text[end] === '(';
        var KW = {'abstract':1,'assert':1,'boolean':1,'break':1,'byte':1,'case':1,'catch':1,'char':1,'class':1,'continue':1,'default':1,'do':1,'double':1,'else':1,'enum':1,'extends':1,'final':1,'finally':1,'float':1,'for':1,'if':1,'implements':1,'import':1,'instanceof':1,'int':1,'interface':1,'long':1,'native':1,'new':1,'package':1,'private':1,'protected':1,'public':1,'return':1,'short':1,'static':1,'strictfp':1,'super':1,'switch':1,'synchronized':1,'this':1,'throw':1,'throws':1,'transient':1,'try':1,'void':1,'volatile':1,'while':1,'true':1,'false':1,'null':1,'var':1,'record':1,'yield':1};
        var TYPES = {'String':1,'Object':1,'System':1,'Scanner':1,'List':1,'ArrayList':1,'Map':1,'HashMap':1,'Set':1,'HashSet':1,'Integer':1,'Double':1,'Boolean':1,'Long':1,'Float':1,'Character':1,'Byte':1,'Short':1,'Math':1,'Arrays':1,'Collections':1,'Iterator':1,'Comparable':1,'Item':1,'ShoppingCart':1,'TestSystem':1};
        if (KW[word]) tokens.push({t:'kw',v:word});
        else if (isFun) tokens.push({t:'fn',v:word});
        else if (TYPES[word]) tokens.push({t:'tp',v:word});
        else tokens.push({t:'',v:word});
        i = end; continue;
      }
      if (i+1 < text.length) {
        var op2 = text.substr(i,2);
        if (/^(==|!=|<=|>=|&&|\|\||->|::|\+\+|--|\+=|-=|\*=|\/=|\%=|&=|\|=|\^=|<<|>>)$/.test(op2)) { tokens.push({t:'op',v:op2}); i+=2; continue; }
      }
      if (/^[+\-*/%=!<>&|^~?:;,.\uFF08\uFF09{}[\]@#$`]/.test(text[i])) { tokens.push({t:'op',v:text[i]}); i++; continue; }
      tokens.push({t:'',v:text[i]}); i++;
    }
    var out = '';
    for (var t=0; t<tokens.length; t++) {
      if (tokens[t].t) out += '<span data-hl="' + tokens[t].t + '">' + escapeHtml(tokens[t].v) + '</span>';
      else out += escapeHtml(tokens[t].v);
    }
    return out;
  }
  var lines = codeText.split('\n');
  var h = '<div data-hl="code-block">';
  for (var i=0; i<lines.length; i++) {
    h += '<div data-hl="cl"><span data-hl="ln">' + (i+1) + '</span><span data-hl="lc">' + hl(lines[i]) + '</span></div>';
  }
  h += '</div>';
  return h;
}

function buildTree(data) {
  if (!data) return '';
  function renderNode(n) {
    var priorityClass = '';
    if (n.priority === 'high') priorityClass = ' rd';
    else if (n.priority === 'mid') priorityClass = ' yw';
    else if (n.priority === 'green') priorityClass = ' gr';
    var h = '<div class="node' + priorityClass + '"><span class="fn">' + escapeHtml(n.name) + '</span>';
    if (n.desc) h += '<span class="fp">' + escapeHtml(n.desc) + '</span>';
    if (n.children && n.children.length) {
      h += '<div class="sub-branches">';
      n.children.forEach(function(c) { h += renderNode(c); });
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  var html = '<div class="d-tree"><div class="root">' + escapeHtml(data.name) + '</div><div class="branches">';
  if (data.children) data.children.forEach(function(c) { html += '<div class="branch">' + renderNode(c) + '</div>'; });
  html += '</div></div>';
  return html;
}

function buildUML(data) {
  if (!data || !data.classes) return '';
  var typeMap = { entity: 'u-k', business: 'u-l', client: 'u-t' };
  var html = '<div class="d-uml">';
  data.classes.forEach(function(cls, idx) {
    if (idx > 0) html += '<div class="u-arrow">\u2192</div>';
    var clsType = typeMap[cls.type] || '';
    html += '<div class="u-box ' + clsType + '"><div class="u-name">' + escapeHtml(cls.name) + '</div>';
    if (cls.fields && cls.fields.length) {
      html += '<div class="u-sec u-fields">';
      cls.fields.forEach(function(f) { html += escapeHtml(f) + '<br>'; });
      html += '</div>';
    }
    if (cls.methods && cls.methods.length) {
      html += '<div class="u-sec u-methods">';
      cls.methods.forEach(function(m) { html += escapeHtml(m) + '<br>'; });
      html += '</div>';
    }
    html += '</div>';
  });
  html += '</div>';
  return html;
}

function buildSlideHtml(idx) {
  const s = slides[idx];
  let particles = '<div class="particles">';
  for (let i = 1; i <= 8; i++) particles += '<div class="p"></div>';
  particles += '</div>';

  // 封面特殊处理
  if (s.type === 'cover') {
    return '<div class="slide slide-cover active" id="slide-' + idx + '">'
      + particles
      + '<div class="progress-bar" style="width:' + ((idx+1)/slides.length*100).toFixed(1) + '%"></div>'
      + '<div class="cover-badge">' + escapeHtml(s.badge) + '</div>'
      + '<div class="slide-title">' + escapeHtml(s.title) + '</div>'
      + '<div class="slide-sub">' + escapeHtml(s.subtitle) + '</div>'
      + '<div class="slide-meta">' + escapeHtml(s.meta) + '</div>'
      + (s.tagline ? '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>' : '')
      + '<div class="slide-footer">'
      + '<span class="page-indicator">' + (idx+1) + ' / ' + slides.length + '</span>'
      + '<div class="footer-nav">'
      + '<button class="nav-btn" data-action="next" ' + (idx===slides.length-1?'disabled':'') + '>下一页 \u25B6</button>'
      + '</div></div></div>';
  }

  var body = '';

  // items 列表
  if (s.items) {
    body += '<ul>';
    s.items.forEach(function(item) { body += '<li>' + escapeHtml(item) + '</li>'; });
    body += '</ul>';
  }

  // 多段文本
  if (s.text) body += '<p>' + escapeHtml(s.text).replace(/\\n/g, '<br>') + '</p>';
  if (s.text2) body += '<p>' + escapeHtml(s.text2).replace(/\\n/g, '<br>') + '</p>';
  if (s.text3) body += '<p>' + escapeHtml(s.text3).replace(/\\n/g, '<br>') + '</p>';
  if (s.text4) body += '<p>' + escapeHtml(s.text4).replace(/\\n/g, '<br>') + '</p>';

  // h3/h4
  if (s.h3) body += '<h3>' + escapeHtml(s.h3) + '</h3>';
  if (s.h4) body += '<h4>' + escapeHtml(s.h4) + '</h4>';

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

  // warn / highlight / desc
  if (s.warn) body += '<div class="warn-box">' + escapeHtml(s.warn) + '</div>';
  if (s.highlight) body += '<div class="highlight-box">' + escapeHtml(s.highlight) + '</div>';
  if (s.desc) body += '<div class="desc-box">' + escapeHtml(s.desc) + '</div>';

  // 图表（prepend 到 body 最前面）
  if (s.diagram === 'tree' && s.treeData) body = buildTree(s.treeData) + body;
  if (s.diagram === 'tree' && s.features) body = body + buildFeatures(s.features);
  if (s.diagram === 'uml' && s.umlData) body = buildUML(s.umlData) + body;

  return '<div class="slide" id="slide-' + idx + '">'
    + particles
    + '<div class="progress-bar" style="width:' + ((idx+1)/slides.length*100).toFixed(1) + '%"></div>'
    + '<div class="slide-header">'
    + '<span class="slide-num">' + (idx+1) + '</span>'
    + '<span class="slide-title">' + escapeHtml(s.title) + '</span>'
    + '<span class="slide-subtitle">' + escapeHtml(s.subtitle || '') + '</span>'
    + '</div>'
    + '<div class="slide-body">' + body + '</div>'
    + '<div class="slide-footer">'
    + '<span class="page-indicator">' + (idx+1) + ' / ' + slides.length + '</span>'
    + '<div class="footer-nav">'
    + '<button class="nav-btn" data-action="prev"' + (idx===0?' disabled':'') + '>\u25C0 上一页</button>'
    + '<button class="nav-btn" data-action="next"' + (idx===slides.length-1?' disabled':'') + '>下一页 \u25B6</button>'
    + '</div>'
    + '</div>'
    + '</div>';
}

// ============================================================
//  音频播放 & 字幕同步引擎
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
  console.log('[字幕] 第' + pageNum + '页, 条目数:', subtitles.length, '数据:', subtitles.slice(0,2));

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
  audioEl = new Audio('voice3/slide_' + String(pageNum).padStart(2, '0') + '.mp3');
  audioEl.preload = 'metadata';
  audioEl.playbackRate = currentSpeed;

  // 更新按钮状态
  var btn = document.getElementById('playBtn');
  if (btn) { btn.textContent = '\u25B6 \u8BB2\u89E3'; btn.classList.remove('playing'); }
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
  var subContainer = document.querySelector('.subtitle-container');
  if (audioEl.paused) {
    // ★ 先显示字幕容器，再开始播放（不等待 play() 异步完成）
    if (subContainer) subContainer.style.display = 'block';
    audioEl.play().then(function() {
      isPlaying = true;
      var btn = document.getElementById('playBtn');
      if (btn) { btn.textContent = '\u23F8 \u8BB2\u89E3'; btn.classList.add('playing'); }
      if (subContainer) subContainer.style.display = 'block';
      requestAnimationFrame(updateSubtitles);
    }).catch(function(e) {
      console.warn('播放失败:', e);
    });
  } else {
    audioEl.pause();
    isPlaying = false;
    var btn = document.getElementById('playBtn');
    if (btn) { btn.textContent = '\u25B6 \u8BB2\u89E3'; btn.classList.remove('playing'); }
    if (subContainer) subContainer.style.display = 'none';
  }
}

function updateSpeed(val) {
  currentSpeed = parseFloat(val);
  if (audioEl) audioEl.playbackRate = currentSpeed;
  // 更新 active 状态
  document.querySelectorAll('.speed-btn').forEach(function(b) {
    b.classList.toggle('active', b.dataset.speed === val);
  });
}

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

var _arrowTimer = null;

// UML 连线（简化版 — 不依赖 SVG 箭头，仅用 CSS 连线）
function drawUMLArrows(slideIdx) {
  // UML 类图已由 CSS 箭头（\u2192）渲染，此处可扩展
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
  var btn = e.target.closest('.nav-btn');
  if (!btn || btn.disabled) return;
  if (btn.dataset.action === 'prev') goTo(current - 1);
  else if (btn.dataset.action === 'next') goTo(current + 1);
});

// 播放按钮和语速按钮 - 事件委托
document.addEventListener('click', function(e) {
  var playBtn = e.target.closest('#playBtn');
  if (playBtn) { e.preventDefault(); togglePlay(); return; }
  var spdBtn = e.target.closest('.speed-btn');
  if (spdBtn) { e.preventDefault(); updateSpeed(spdBtn.dataset.speed); }
});

renderAllSlides();
// 通知看门狗：主脚本已成功加载并执行
window._slidesReady = true;
