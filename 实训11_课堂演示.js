
// ============================================================
//  幻灯片数据 —— 实训11：JDBC数据库编程——图书管理系统
// ============================================================
console.log('🟢 JS文件开始执行: 时间戳=' + Date.now());
try {
  window._slidesReady = false;
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🗄️ 实训11：JDBC数据库编程——图书管理系统',
    subtitle: '基于Java JDBC + MySQL的控制台CRUD应用',
    meta: '⏱ 240分钟 | 🎓 Java面向对象编程实训',
    tagline: '"让你的Java代码与数据库对话"',
    badge: '📦 实训项目11',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 掌握JDBC 6步标准流程（加载驱动→获取连接→执行SQL→处理结果→关闭资源）',
      '✅ 用 PreparedStatement 预编译SQL，防御SQL注入攻击',
      '✅ 用 ResultSet 游标模型遍历查询结果，手动ORM映射',
      '✅ 用 try-with-resources 自动管理数据库连接资源',
      '✅ 用 DBUtils 工具类集中管理连接参数',
      '✅ 理解四层架构设计（实体/工具/业务/控制）的工程实践'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    storyCards: [
      { icon: '📂', title: '现状问题', text: '2026年，教育数字化深入，高校图书馆升级图书管理系统。现有系统采用文件存储——数据冗余、查询缓慢、并发访问时数据会被覆盖！' },
      { icon: '🔧', title: '解决方案', text: '信息中心刘组长调研后，决定用MySQL数据库+JDBC替换文件存储。数据库保证数据一致性和持久化，JDBC是Java连接数据库的标准桥梁。' },
      { icon: '📋', title: '项目要求', text: '必须使用PreparedStatement（禁止字符串拼接！），实现6个核心功能：查询所有、按ID查询、添加、删除、修改价格、统计报表。' },
      { icon: '👨‍💻', title: '你的角色', text: '初级Java开发工程师，240分钟内完成基于JDBC+MySQL的控制台图书管理系统。从建库建表到CRUD编码，12个测试用例全部通过！' }
    ],
    highlight: '🌟 告别文件存储 → 拥抱数据库！JDBC是Java连接数据库的基石'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['JDBC API', '数据库连接', 'DriverManager + Connection 获取连接'],
        ['PreparedStatement', '预编译SQL', '?占位符绑定参数，所有CRUD全用这个'],
        ['ResultSet', '结果集遍历', 'rs.next() + getXxx() 读取查询结果'],
        ['try-with-resources', '自动关闭', 'try()中声明资源，自动调用close()'],
        ['MySQL', '数据库', '建库建表 + 初始数据5条'],
        ['四层架构', '分层设计', 'Book→DBUtils→BookManager→TestSystem']
      ]
    },
    warn: '⚠️ 本实训所有SQL必须用PreparedStatement，禁止字符串拼接！（核心考核点）'
  },
  // ====== 第5页：知识点① JDBC概述与6步流程 ======
  {
    title: '📖 知识点①：JDBC概述与6步流程',
    h3: 'JDBC = Java Database Connectivity，是Java访问数据库的标准API',
    text: '核心6步流程（记忆口诀）：\n"加载驱动连数据库，创建语句执行它，处理结果关资源"\n\n1. 加载驱动: Class.forName("com.mysql.cj.jdbc.Driver")\n2. 获取连接: DriverManager.getConnection(url, user, pwd)\n3. 创建语句: conn.prepareStatement(sql)\n4. 执行SQL: ps.executeQuery() / executeUpdate()\n5. 处理结果: while(rs.next()) { rs.getXxx() }\n6. 关闭资源: rs.close() → ps.close() → conn.close()',
    code: '// JDBC 6步流程完整演示\npublic class JdbcDemo {\n    public static void main(String[] args) throws Exception {\n        // 1. 加载驱动（JDBC 4.0+ 可省略）\n        Class.forName("com.mysql.cj.jdbc.Driver");\n        \n        // 2. 获取连接\n        Connection conn = DriverManager.getConnection(\n            "jdbc:mysql://localhost:3306/book_db",\n            "root", "123456");\n        \n        // 3. 创建预编译语句\n        String sql = "SELECT * FROM books WHERE id = ?";\n        PreparedStatement ps = conn.prepareStatement(sql);\n        ps.setInt(1, 1);\n        \n        // 4. 执行SQL\n        ResultSet rs = ps.executeQuery();\n        \n        // 5. 处理结果\n        if (rs.next()) {\n            System.out.println(rs.getString("name"));\n        }\n        \n        // 6. 关闭资源\n        rs.close(); ps.close(); conn.close();\n    }\n}',
    warn: '⚠️ 易错：executeQuery() 用于SELECT，executeUpdate() 用于INSERT/UPDATE/DELETE，用反了会抛SQLException！',
    desc: '💡 实战关联：DBUtils静态代码块加载驱动，BookManager中的CRUD都遵循这个6步流程'
  },
  // ====== 第6页：知识点② PreparedStatement（预编译语句） ======
  {
    title: '📖 知识点②：PreparedStatement（预编译语句）',
    h3: '使用 ? 占位符代替参数，由JDBC驱动自动处理转义——这是SQL注入的终极防御',
    text: 'PreparedStatement 相比 Statement 有三大优势：\n① 安全：参数自动转义，防止SQL注入\n② 高效：预编译一次，重复执行更快\n③ 清晰：SQL与参数分离，代码可读性高',
    code: '// ✅ 安全写法（PreparedStatement）\nString sql = "SELECT * FROM books WHERE id = ? AND price > ?";\nPreparedStatement ps = conn.prepareStatement(sql);\nps.setInt(1, id);       // 第一个?绑定int\nps.setDouble(2, 50.0);   // 第二个?绑定double\nResultSet rs = ps.executeQuery();\n\n// ❌ 危险写法（字符串拼接——SQL注入！）\n// 用户输入 id = "1 OR 1=1"\nString sql2 = "SELECT * FROM books WHERE id = " + id;\n// 实际执行：SELECT * FROM books WHERE id = 1 OR 1=1\n// 结果：查出所有图书！数据全部暴露！',
    warn: '⚠️ ? 占位符从1开始编号，不是0！参数类型必须与数据库列类型匹配',
    desc: '💡 实训11中所有CRUD操作（F01~F06）全部使用PreparedStatement，无一处字符串拼接'
  },
  // ====== 第7页：知识点③ ResultSet结果集遍历 ======
  {
    title: '📖 知识点③：ResultSet结果集遍历',
    h3: 'ResultSet 游标模型——初始位置在"首行之前"，调用 next() 下移一行并判断是否有数据',
    text: '核心API：\n• rs.next() — 游标下移一行，有数据返回true\n• rs.getInt("列名") — 获取整数列值\n• rs.getString("列名") — 获取字符串列值\n• rs.getDouble("列名") — 获取浮点数列值\n\n遍历模式：\n• while(rs.next()) — 多行遍历（F01 查询所有）\n• if(rs.next()) — 单行查询（F02 按ID查询）',
    code: '// F01：多行遍历\npublic void showAllBooks() {\n    String sql = "SELECT * FROM books";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql);\n         ResultSet rs = ps.executeQuery()) {\n        while (rs.next()) {\n            Book book = new Book();\n            book.setId(rs.getInt("id"));       // 按列名取值\n            book.setName(rs.getString("name"));\n            book.setPrice(rs.getDouble("price"));\n            System.out.println(book);\n        }\n    } catch (SQLException e) { /* 处理异常 */ }\n}\n\n// 这就是手动ORM映射：ResultSet行数据 → Java对象',
    warn: '⚠️ 必须先调 next() 再取数据，否则抛出 SQLException！列名区分大小写，建议与CREATE TABLE一致',
    desc: '💡 ORM映射模式：rs.getXxx("列名") → book.setXxx()，一行一行从数据库"搬"到Java对象中'
  },
  // ====== 第8页：知识点④ SQL注入与防御 ======
  {
    title: '📖 知识点④：SQL注入与防御',
    h3: 'SQL注入是指通过字符串拼接构造SQL时，恶意输入改变SQL语义——PreparedStatement是标准防御方案',
    text: 'SQL注入原理：攻击者输入特殊字符"劫持"SQL语句的语义，导致数据泄露\n\n❌ 危险示例（字符串拼接）：\n输入 id = "1 OR 1=1"\nSELECT * FROM books WHERE id = 1 OR 1=1\n→ 查出全部数据！\n\n✅ 防御方案：PreparedStatement + ?占位符\n参数被安全转义，输入 "1 OR 1=1" 被视为普通字符串，不会被解释为SQL逻辑',
    code: '// ❌ 危险：字符串拼接\nString sql = "SELECT * FROM books WHERE id = " + id;\n// 输入 id=99 → 查不到，正常\n// 输入 id=1 OR 1=1 → 查出所有图书！！\n// 输入 id=1; DROP TABLE books → 删表！！\n\n// ✅ 安全：PreparedStatement\nString sql = "SELECT * FROM books WHERE id = ?";\nPreparedStatement ps = conn.prepareStatement(sql);\nps.setInt(1, id);  // setInt 安全转义\nResultSet rs = ps.executeQuery();',
    warn: '⚠️ 所有涉及外部输入的SQL都必须用PreparedStatement！日期类型也要用setDate()而非字符串拼接',
    desc: '💡 记忆规则："能用?就用?，绝不用+拼接SQL"——这条规则能挡住99%的SQL注入攻击'
  },
  // ====== 第9页：知识点⑤ 资源关闭与 try-with-resources ======
  {
    title: '📖 知识点⑤：资源关闭与 try-with-resources',
    h3: '数据库连接、语句、结果集都是有限资源，用完必须关闭——否则会耗尽数据库连接池',
    text: 'try-with-resources 是 JDK 7+ 引入的自动资源管理语法，无需手动写 close()。\n在 try() 中声明的资源，无论正常执行还是抛出异常，都会按"声明逆序"自动调用 close()。',
    code: '// ✅ 推荐：try-with-resources（JDK 7+）\ntry (Connection conn = DBUtils.getConnection();\n     PreparedStatement ps = conn.prepareStatement(sql);\n     ResultSet rs = ps.executeQuery()) {\n    while (rs.next()) {\n        // 处理数据...\n    }\n} catch (SQLException e) {\n    e.printStackTrace();\n}\n// 关闭顺序：rs → ps → conn（与声明顺序相反）\n\n// ❌ 传统方式：finally中逐层关闭，代码冗长\nConnection conn = null;\ntry {\n    conn = DBUtils.getConnection();\n    // ...\n} finally {\n    if (conn != null) try { conn.close(); } catch (SQLException e) { }\n}',
    warn: '⚠️ try-with-resources 中声明的资源默认是 final 的，不能在 try 块内重新赋值。关闭顺序按声明逆序',
    desc: '💡 实训11中全部CRUD方法统一使用 try-with-resources，这是现代JDBC编程的标准写法'
  },
  // ====== 第10页：知识点⑥ DBUtils工具类 ======
  {
    title: '📖 知识点⑥：DBUtils工具类',
    h3: '集中管理数据库连接参数，提供获取连接和关闭资源的静态方法——各层复用',
    text: 'DBUtils 的设计思想：\n• 3个常量：URL / USER / PASSWORD 集中在最上方\n• static静态代码块：类加载时自动注册JDBC驱动\n• getConnection()：每次调用创建新连接\n• closeAll()：防御性关闭三个资源',
    code: '// DBUtils.java — 工具类完整代码\npublic class DBUtils {\n    private static final String URL =\n        "jdbc:mysql://localhost:3306/book_db"\n        + "?useSSL=false&serverTimezone=Asia/Shanghai"\n        + "&characterEncoding=utf8";\n    private static final String USER = "root";\n    private static final String PASSWORD = "123456";\n\n    // 静态代码块：加载驱动\n    static {\n        try {\n            Class.forName("com.mysql.cj.jdbc.Driver");\n        } catch (ClassNotFoundException e) {\n            e.printStackTrace();\n        }\n    }\n\n    public static Connection getConnection()\n            throws SQLException {\n        return DriverManager.getConnection(\n            URL, USER, PASSWORD);\n    }\n\n    // 安全关闭：三个close各自独立try-catch\n    public static void closeAll(ResultSet rs,\n            PreparedStatement ps, Connection conn) {\n        if (rs != null) try { rs.close(); }\n            catch (SQLException e) { e.printStackTrace(); }\n        if (ps != null) try { ps.close(); }\n            catch (SQLException e) { e.printStackTrace(); }\n        if (conn != null) try { conn.close(); }\n            catch (SQLException e) { e.printStackTrace(); }\n    }\n}',
    warn: '⚠️ JDBC URL参数不能少：useSSL关SSL加密、serverTimezone设中国时区防止8小时差、characterEncoding设utf8保中文不乱码',
    desc: '💡 JDBC URL 解析：jdbc:mysql://localhost:3306/book_db?参数\n→ 协议:数据库类型://主机:端口/库名?参数'
  },
  // ====== 第11页：功能结构（树形图） ======
  {
    title: '📋 系统功能结构',
    text: '整个图书管理系统围绕 6 个核心功能 + 退出系统展开，覆盖四种SQL类型：',
    diagram: 'tree',
    treeData: {
      name: '🗄️ 图书管理系统（JDBC版）',
      children: [
        { name: '📚 查询所有', desc: 'SELECT * 显示全部', priority: 'high' },
        { name: '🔍 按ID查询', desc: 'SELECT WHERE 单行', priority: 'high' },
        { name: '➕ 添加图书', desc: 'INSERT 新增记录', priority: 'high' },
        { name: '🗑 删除图书', desc: 'DELETE 按ID删除', priority: 'high' },
        { name: '✏️ 修改价格', desc: 'UPDATE 改价格', priority: 'high' },
        { name: '📊 统计报表', desc: '聚合函数汇总', priority: 'mid' },
        { name: '🚪 退出系统', desc: '关闭Scanner退出', priority: 'mid' }
      ]
    },
    features: [
      { name: '① 📚 查询所有图书', desc: 'SELECT * FROM books + while(rs.next()) 遍历全部记录，printf 格式化表格输出', priority: 'high', module: '查询' },
      { name: '② 🔍 按ID查询图书', desc: 'SELECT WHERE id=? + ps.setInt() 绑定参数 + if(rs.next()) 取单行封装为Book对象', priority: 'high', module: '查询' },
      { name: '③ ➕ 添加图书', desc: 'INSERT INTO VALUES(?,?,?,?) + setString/setDouble/setInt 绑定4个参数', priority: 'high', module: '增删改' },
      { name: '④ 🗑 删除图书', desc: 'DELETE FROM WHERE id=? + ps.setInt() + 确认删除(输入y/n)', priority: 'high', module: '增删改' },
      { name: '⑤ ✏️ 修改图书价格', desc: 'UPDATE SET price=? WHERE id=? + 两个?参数绑定 + 返回影响行数', priority: 'high', module: '增删改' },
      { name: '⑥ 📊 统计报表', desc: 'SELECT COUNT/MAX/MIN/AVG/SUM — 聚合函数全表统计，一行结果输出5个指标', priority: 'mid', module: '统计' }
    ],
    highlight: '💡 6个功能覆盖四种SQL类型：SELECT / INSERT / DELETE / UPDATE，增删改查一个不少'
  },
  // ====== 第12页：类设计（上）— UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'Book', type: 'entity',
          fields: [
            { sig: '-int id', note: '图书ID' },
            { sig: '-String name', note: '书名' },
            { sig: '-String author', note: '作者' },
            { sig: '-double price', note: '价格' },
            { sig: '-int stock', note: '库存' }
          ],
          methods: [
            { sig: '+Book()', note: '无参构造' },
            { sig: '+Book(name,author,price,stock)', note: '带参构造' },
            { sig: '+getters()', note: '5个getter' },
            { sig: '+setters()', note: '5个setter' },
            { sig: '+toString() String', note: '格式化输出' }
          ]
        },
        { name: 'DBUtils', type: 'tool',
          fields: [
            { sig: '+static final String URL', note: 'JDBC连接地址' },
            { sig: '+static final String USER', note: '数据库用户名' },
            { sig: '+static final String PASSWORD', note: '数据库密码' }
          ],
          methods: [
            { sig: '+static getConnection() Connection', note: '获取连接' },
            { sig: '+static closeAll() void', note: '关闭资源' }
          ]
        },
        { name: 'BookManager', type: 'business',
          fields: [],
          methods: [
            { sig: '+showAllBooks() void', note: '查询所有' },
            { sig: '+findBookById(int) Book', note: '按ID查询' },
            { sig: '+addBook(Book) int', note: '添加图书' },
            { sig: '+deleteBook(int) int', note: '删除图书' },
            { sig: '+updatePrice(int,double) int', note: '修改价格' },
            { sig: '+showStatistics() void', note: '统计报表' }
          ]
        },
        { name: 'TestSystem', type: 'client',
          fields: [
            { sig: '-BookManager bookManager', note: '业务实例' }
          ],
          methods: [
            { sig: '+main(String[]) void', note: '程序入口' },
            { sig: '+menuLoop(Scanner) void', note: '菜单循环' },
            { sig: '-handleFindById(Scanner) void', note: '处理查询' },
            { sig: '-handleAddBook(Scanner) void', note: '处理添加' },
            { sig: '-handleDeleteBook(Scanner) void', note: '处理删除' },
            { sig: '-handleUpdatePrice(Scanner) void', note: '处理修改' }
          ]
        }
      ],
      calls: [
        { from: 'TestSystem', to: 'BookManager', desc: '调用' },
        { from: 'BookManager', to: 'DBUtils', desc: '使用' },
        { from: 'BookManager', to: 'Book', desc: '操作' },
        { from: 'DBUtils', to: 'MySQL_JDBC_Driver', desc: '驱动' }
      ]
    },
    desc: '四层架构：Entity（数据）→ Tool（工具）→ Business（业务）→ Client（控制），上层调用下层'
  },
  // ====== 第13页：类设计（下）— 职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '职责', '关键成员'],
      rows: [
        ['Book', '数据层', '图书实体类——封装5个属性', 'id/name/author/price/stock + getter/setter'],
        ['DBUtils', '工具层', '数据库连接工具——获取连接+关闭资源', 'URL/USER/PASSWORD + getConnection/closeAll'],
        ['BookManager', '业务层', 'CRUD业务类——封装全部SQL操作', '6个方法：showAll/findById/addBook/deleteBook/updatePrice/showStatistics'],
        ['TestSystem', '控制层', '主控类——菜单循环+分支调用', 'Scanner + switch + 5个handle方法']
      ]
    },
    highlight: '💡 四层职责分离：实体层只存数据，工具层管理连接，业务层封装SQL，控制层调度流程'
  },
  // ====== 第14页：实验步骤总览 ======
  {
    title: '🗺 编码实验步骤（共 6 步）',
    steps: [
      { title: '环境准备', desc: 'MySQL建库建表 + IDEA项目 + 导入JDBC驱动', time: '40min' },
      { title: 'Book实体类', desc: '5个字段 + 构造 + getter/setter + toString', time: '30min' },
      { title: 'DBUtils工具类', desc: '3个常量 + 驱动加载 + getConnection + closeAll', time: '30min' },
      { title: 'BookManager业务类', desc: 'F01~F06，PreparedStatement + try-with-resources', time: '90min' },
      { title: 'TestSystem主控菜单', desc: 'while+switch + 6个功能 + 0退出 + 输入保护', time: '30min' },
      { title: '运行与测试', desc: '编译运行，按12个测试用例验证全部功能', time: '20min' }
    ],
    highlight: '💡 每写一个方法就测试一下，不要全部写完再统一调试！'
  },
  // ====== 第15页：编码步骤① — 环境准备 + Book实体类 ======
  {
    title: '🛠 编码步骤① — 环境准备 + Book实体类',
    h3: '先搭环境再写代码，数据库建好是JDBC编程的前提',
    text: '环境准备三步走：\n1. MySQL建库建表：执行 CREATE DATABASE + CREATE TABLE + INSERT 初始数据\n2. IDEA创建项目：包名 com.bookstore，导入 mysql-connector-java-8.0.33.jar\n3. 创建4个类：Book / DBUtils / BookManager / TestSystem',
    code: '// Book.java — 实体类完整代码\npublic class Book {\n    private int id;           // 图书ID\n    private String name;      // 书名\n    private String author;    // 作者\n    private double price;     // 价格\n    private int stock;        // 库存\n\n    public Book() {}\n    public Book(String name, String author,\n                double price, int stock) {\n        this.name = name; this.author = author;\n        this.price = price; this.stock = stock;\n    }\n\n    // getter/setter (Alt+Insert 快速生成)\n    public int getId() { return id; }\n    public void setId(int id) { this.id = id; }\n    public String getName() { return name; }\n    public void setName(String name) { this.name = name; }\n    public String getAuthor() { return author; }\n    public void setAuthor(String author) { this.author = author; }\n    public double getPrice() { return price; }\n    public void setPrice(double price) { this.price = price; }\n    public int getStock() { return stock; }\n    public void setStock(int stock) { this.stock = stock; }\n\n    @Override\n    public String toString() {\n        return "Book{id=" + id + ", name=\'" + name\n            + "\', author=\'" + author + "\', price="\n            + price + ", stock=" + stock + "}";\n    }\n}',
    warn: '⚠️ 建库SQL字符集用 utf8mb4，不然中文会乱码！JDBC驱动版本必须与MySQL版本匹配',
    desc: '💡 Book实体类对应books表的5列，用IDEA的Alt+Insert快捷键10秒生成getter/setter'
  },
  // ====== 第16页：编码步骤② — DBUtils + BookManager（F01~F03） ======
  {
    title: '📄 编码步骤② — DBUtils + BookManager（F01~F03）',
    h3: 'DBUtils 管连接，BookManager 管CRUD，各司其职',
    text: 'DBUtils 代码在前面知识点⑥已完整展示，这里看BookManager的前三个方法：\n• F01 showAllBooks() — SELECT * + while(rs.next()) 遍历\n• F02 findBookById(int id) — SELECT WHERE + if(rs.next()) 单行\n• F03 addBook(Book book) — INSERT INTO VALUES + 4个setXxx',
    code: '// F01：查询所有（while遍历）\npublic void showAllBooks() {\n    String sql = "SELECT * FROM books";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql);\n         ResultSet rs = ps.executeQuery()) {\n        while (rs.next()) {\n            Book book = new Book();\n            book.setId(rs.getInt("id"));\n            book.setName(rs.getString("name"));\n            book.setAuthor(rs.getString("author"));\n            book.setPrice(rs.getDouble("price"));\n            book.setStock(rs.getInt("stock"));\n            System.out.printf("%-5d %-30s %-20s %-8.2f %-5d%n",\n                book.getId(), book.getName(),\n                book.getAuthor(), book.getPrice(), book.getStock());\n        }\n    } catch (SQLException e) {\n        System.out.println("查询失败：" + e.getMessage());\n    }\n}\n\n// F02：按ID查询（单行）\npublic Book findBookById(int id) {\n    String sql = "SELECT * FROM books WHERE id = ?";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setInt(1, id);\n        try (ResultSet rs = ps.executeQuery()) {\n            if (rs.next()) {\n                Book book = new Book();\n                book.setId(rs.getInt("id"));\n                book.setName(rs.getString("name"));\n                book.setPrice(rs.getDouble("price"));\n                return book;\n            }\n        }\n    } catch (SQLException e) {\n        System.out.println("查询失败：" + e.getMessage());\n    }\n    return null;\n}\n\n// F03：添加图书（INSERT）\npublic int addBook(Book book) {\n    String sql = "INSERT INTO books (name, author, price, stock) VALUES (?, ?, ?, ?)";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setString(1, book.getName());\n        ps.setString(2, book.getAuthor());\n        ps.setDouble(3, book.getPrice());\n        ps.setInt(4, book.getStock());\n        return ps.executeUpdate();\n    } catch (SQLException e) {\n        System.out.println("添加失败：" + e.getMessage());\n        return 0;\n    }\n}',
    warn: '⚠️ executeQuery() 和 executeUpdate() 别用混！SELECT→Query，增删改→Update',
    desc: '💡 F01/F02 返回 ResultSet → 需要游标遍历；F03 返回 int 影响行数 → 直接判断 > 0 即成功'
  },
  // ====== 第17页：编码步骤③ — BookManager（F04~F06）+ TestSystem ======
  {
    title: '📄 编码步骤③ — BookManager（F04~F06）+ TestSystem',
    h3: 'F04删除、F05修改价格、F06统计报表，再加TestSystem主控菜单',
    text: 'F04~F06 三个方法都用 PreparedStatement + try-with-resources，模式完全相同。\nTestSystem 采用 while(true) + switch 经典菜单循环模式。',
    code: '// F04：删除图书\npublic int deleteBook(int id) {\n    String sql = "DELETE FROM books WHERE id = ?";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setInt(1, id);\n        return ps.executeUpdate();\n    } catch (SQLException e) {\n        System.out.println("删除失败：" + e.getMessage());\n        return 0;\n    }\n}\n\n// F05：修改价格\npublic int updatePrice(int id, double newPrice) {\n    String sql = "UPDATE books SET price = ? WHERE id = ?";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setDouble(1, newPrice);\n        ps.setInt(2, id);\n        return ps.executeUpdate();\n    } catch (SQLException e) {\n        System.out.println("修改失败：" + e.getMessage());\n        return 0;\n    }\n}\n\n// F06：统计报表（5个聚合函数）\npublic void showStatistics() {\n    String sql = "SELECT COUNT(*) AS total, MAX(price) AS max_price,"\n        + " MIN(price) AS min_price, AVG(price) AS avg_price,"\n        + " SUM(stock) AS total_stock FROM books";\n    try (Connection conn = DBUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql);\n         ResultSet rs = ps.executeQuery()) {\n        if (rs.next()) {\n            System.out.println("图书总数：" + rs.getInt("total"));\n            System.out.printf("最高价：%.2f%n", rs.getDouble("max_price"));\n            System.out.printf("最低价：%.2f%n", rs.getDouble("min_price"));\n            System.out.printf("平均价：%.2f%n", rs.getDouble("avg_price"));\n            System.out.println("库存总量：" + rs.getInt("total_stock"));\n        }\n    } catch (SQLException e) {\n        System.out.println("统计失败：" + e.getMessage());\n    }\n}\n\n// TestSystem — 菜单循环核心\n// while(true) + switch(choice) { case 1->showAllBooks... case 0->return; }',
    h4: 'TestSystem 菜单结构',
    text2: '1. main(): 创建Scanner → 打印欢迎 → 调menuLoop → 关闭Scanner → 打印"已退出"\n2. menuLoop(): while(true) + switch(1~6,0) + try-catch防非法输入\n3. handleXxx(): 接收输入 → 调BookManager → 打印结果\n\n💡 关键细节：sc.nextInt()后必须调sc.nextLine()消费换行符！',
    warn: '⚠️ 删除操作要加确认(y/n)，防止误删！统计报表的列别名在getXxx中要用别名而不是原列名',
    desc: '💡 6个方法统一异常处理风格：catch中打印中文错误信息 + 返回默认值(0/null/void)'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '🧪 测试要求与用例（共12个）',
    table: {
      headers: ['编号', '功能', '操作', '预期结果'],
      rows: [
        ['TC-01', 'F01有数据', '选择1', '显示5条图书记录（表格格式）'],
        ['TC-02', 'F01空表', '清空后选1', '显示"📭 暂无图书数据"'],
        ['TC-03', 'F02查询存在', 'id=1', '显示"Java核心技术"详情'],
        ['TC-04', 'F02查询不存在', 'id=99', '显示"❌ 未找到"'],
        ['TC-05', 'F03添加正常', '输入书名/作者/价格/库存', '显示"✅ 添加成功"'],
        ['TC-06', 'F03空书名', 'name=""', '添加成功（MySQL允许空字符串）'],
        ['TC-07', 'F04删除存在', 'id=5, 确认y', '显示"✅ 删除成功"'],
        ['TC-08', 'F04删除不存在', 'id=99', '显示"❌ 未找到该图书"'],
        ['TC-09', 'F04取消删除', '输入n', '显示"已取消删除操作"'],
        ['TC-10', 'F05修改正常', 'id=1, price=88.00', '显示"✅ 修改成功"'],
        ['TC-11', 'F05修改不存在', 'id=99', '显示"❌ 未找到该图书"'],
        ['TC-12', 'F06统计报表', '选择6', '显示总数/最高最低价/平均价/总库存']
      ]
    },
    warn: '⚠️ 异常用例最关键！按顺序测试：TC-01 → TC-12 → TC-03~TC-05 → TC-07~TC-11，全部通过才算完成'
  },
  // ====== 第19页：提交要求 + 进阶挑战 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📁 提交格式：学号_姓名_实训11.docx 或 学号_姓名_实训11.pdf',
      '📄 仅提交实训报告，无需提交源文件',
      '📷 运行结果截图：至少展示 查询所有 + 添加图书 + 统计报表 三个功能',
      '🏆 ⭐ 挑战1：模糊搜索图书（F07）— LIKE %keyword%',
      '🏆 ⭐⭐ 挑战2：按价格区间查询（F08）— BETWEEN ? AND ?',
      '🏆 ⭐⭐⭐ 挑战3：数据导出到文本文件（F09）— FileWriter + 时间戳',
      '📅 截止时间：当天 23:59'
    ],
    highlight: '💡 进阶挑战每完成一个加5分，三个全做完获"JDBC大师"称号'
  }
];

// ============================================================
//  渲染引擎
// ============================================================
window._slidesReady = false;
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
      if (!grouped[mod]) { grouped[mod] = []; moduleOrder.push(mod); }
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
      let cls = ''; let badge = '';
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
          'StringBuilder':1,'LocalDate':1,'Period':1,'ChronoUnit':1,'Random':1,
          'Connection':1,'PreparedStatement':1,'ResultSet':1,'DriverManager':1,
          'SQLException':1,'ClassNotFoundException':1,'Book':1,'DBUtils':1,
          'BookManager':1,'TestSystem':1,'PrintStream':1,'InputStream':1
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

function buildStoryCards(cards) {
  if (!cards || !cards.length) return '';
  var html = '<div class="story-cards">';
  cards.forEach(function(c, i) {
    html += '<div class="story-card" data-idx="' + i + '">'
      + '<div class="card-icon">' + (c.icon || '📌') + '</div>'
      + '<div class="card-right">'
      + '<div class="card-title">' + escapeHtml(c.title) + '</div>'
      + '<div class="card-text">' + escapeHtml(c.text) + '</div>'
      + '</div></div>';
  });
  html += '</div>';
  return html;
}

function buildTree(data) {
  if (!data) return '';
  function renderNode(n) {
    var h = '<div class="tree-node';
    if (n.priority === 'high') h += ' priority-high';
    else if (n.priority === 'mid') h += ' priority-mid';
    else if (n.priority === 'low') h += ' priority-low';
    h += '">' + escapeHtml(n.name);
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

function backtickName(name) {
  if (/[()\-\.\*\/\&\|<>]/.test(name)) return '`' + name + '`';
  return name;
}

function buildUMLMermaidText(data) {
  if (!data || !data.classes) return '';
  var lines = ['classDiagram'];
  data.classes.forEach(function(cls) {
    lines.push('    class ' + backtickName(cls.name) + ' {');
    if (cls.stereotype) {
      lines.push('        <<' + cls.stereotype.replace(/<</g, '').replace(/>>/g, '').trim() + '>>');
    }
    cls.fields.forEach(function(f) {
      var sig = f.sig.replace(/\b(static|final|abstract|volatile|transient)\b/g, '').replace(/\s+/g, ' ').trim();
      sig = sig.replace(/\//g, '&#47;');
      lines.push('        ' + sig);
    });
    cls.methods.forEach(function(m) {
      var sig = m.sig;
      sig = sig.replace(/\//g, '&#47;');
      sig = sig.replace(/\(([^)]*)\)/g, function(match, params) {
        if (!params.trim()) return '()';
        var types = params.split(',').map(function(p) {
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
      lines.push('    ' + backtickName(c.from) + ' --> ' + backtickName(c.to) + ' : ' + c.desc);
    });
  }
  var fullText = lines.join('\n');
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
      enableMermaidPanZoom(container);
    }).catch(function(e) {
      if (loadingEl) loadingEl.style.display = 'none';
      showMermaidError(slide, container, e.message || '渲染异常');
    });
  }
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
  var existing = slide.querySelector('.mermaid-error');
  if (existing) {
    existing.style.display = 'block';
    existing.textContent = '⚠️ Mermaid 渲染失败: ' + msg;
  }
}

function enableMermaidPanZoom(container) {
  var svg = container.querySelector('svg');
  if (!svg) return;
  svg.style.maxWidth = '100%';
  svg.style.height = 'auto';
  svg.style.cursor = 'grab';
  var isPanning = false, startX, startY, tx = 0, ty = 0, scale = 0.5;
  svg.style.transform = 'scale(0.5)';
  svg.style.transformOrigin = '0 0';
  svg.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    isPanning = true;
    startX = e.clientX - tx;
    startY = e.clientY - ty;
    svg.style.cursor = 'grabbing';
  });
  document.addEventListener('mousemove', function(e) {
    if (!isPanning) return;
    tx = e.clientX - startX;
    ty = e.clientY - startY;
    svg.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    svg.style.transformOrigin = 'center center';
  });
  document.addEventListener('mouseup', function() {
    isPanning = false;
    if (svg) svg.style.cursor = 'grab';
  });
  svg.addEventListener('wheel', function(e) {
    e.preventDefault();
    var delta = e.deltaY > 0 ? -0.05 : 0.05;
    scale = Math.max(0.2, Math.min(3, scale + delta));
    svg.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    svg.style.transformOrigin = 'center center';
  }, { passive: false });
}

var particles = '<div class="particles"><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div><div class="p"></div></div>';

function buildSlideHtml(idx) {
  var s = slides[idx];
  var body = '';
  if (s.type === 'cover') {
    return '<div class="slide slide-cover active" id="slide-' + idx + '">'
      + particles
      + (s.badge ? '<div class="cover-badge">' + escapeHtml(s.badge) + '</div>' : '')
      + '<div class="slide-title">' + escapeHtml(s.title) + '</div>'
      + '<div class="slide-sub">' + escapeHtml(s.subtitle) + '</div>'
      + '<div class="slide-meta">' + escapeHtml(s.meta) + '</div>'
      + (s.tagline ? '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>' : '')
      + '</div>';
  }
  if (s.items) {
    body += '<ul>';
    s.items.forEach(function(item) {
      if (item === '') body += '<br>';
      else body += '<li>' + escapeHtml(item).replace(/\n/g, '<br>') + '</li>';
    });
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
    s.table.headers.forEach(h => { body += '<th>' + escapeHtml(h) + '</th>'; });
    body += '</tr>';
    s.table.rows.forEach(row => {
      body += '<tr>';
      row.forEach(cell => { body += '<td>' + escapeHtml(cell) + '</td>'; });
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
  if (s.tip) body += '<div class="tip-box">' + escapeHtml(s.tip) + '</div>';
  if (s.desc) body += '<div class="desc-box">' + escapeHtml(s.desc) + '</div>';
  if (s.diagram === 'tree' && s.treeData) body = buildTree(s.treeData) + body;
  if (s.diagram === 'tree' && s.features) body = body + buildFeatures(s.features);
  if (s.diagram === 'uml' && s.umlData) { body = '<div class="mermaid-container"><div class="zoom-hint">🔍 滚轮缩放 · 拖拽平移</div><div class="mermaid-loading">⏳ Mermaid 渲染中...</div><pre class="mermaid">' + buildUMLMermaidText(s.umlData) + '</pre></div><div class="mermaid-error" style="display:none"></div>'; if (s.desc) body += '<div class="slide-desc" style="margin-top:6px;padding:4px 10px;background:rgba(124,58,237,.06);border-radius:6px;font-size:20px;text-align:center;color:#c4b5fd">' + escapeHtml(s.desc) + '</div>'; }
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
//  音频播放 & 字幕同步引擎
// ============================================================
var audioEl = null;
var subtitles = [];
var subIdx = -1;
var isPlaying = false;
var currentSpeed = 1.0;

function updateSubtitles() {
  if (!audioEl || !subtitles || subtitles.length === 0) return;
  var ct = audioEl.currentTime;
  var lo = 0, hi = subtitles.length - 1, found = -1;
  while (lo <= hi) {
    var mid = (lo + hi) >> 1;
    if (ct >= subtitles[mid].start) { found = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  if (found !== subIdx && found >= 0 && found < subtitles.length) {
    subIdx = found;
    var container = document.getElementById('subtitle-text');
    if (container) {
      container.innerHTML = '';
      subtitles[found].lines.forEach(function(line) {
        var span = document.createElement('span');
        span.className = 'sub-line';
        span.textContent = line;
        container.appendChild(span);
      });
      var subContainer = document.querySelector('.subtitle-container');
      if (subContainer) subContainer.style.display = 'block';
    }
  } else if (found === -1 && subIdx !== -1) {
    subIdx = -1;
    var container = document.getElementById('subtitle-text');
    if (container) container.innerHTML = '';
  }
}

function loadSlideAudio(pageNum) {
  if (audioEl) {
    audioEl.pause();
    audioEl.src = '';
    audioEl.removeAttribute('src');
  }
  subIdx = -1;
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  if (typeof slideSubtitles !== 'undefined' && slideSubtitles) {
    subtitles = slideSubtitles[pageNum - 1] || [];
  } else {
    subtitles = [];
  }
  // 立即显示第一段字幕（不用等播放）
  var subText = document.getElementById('subtitle-text');
  if (subText) {
    if (subtitles.length > 0 && subtitles[0].lines) {
      subText.innerHTML = '';
      subtitles[0].lines.forEach(function(line) {
        var span = document.createElement('span');
        span.className = 'sub-line';
        span.textContent = line;
        subText.appendChild(span);
      });
    } else {
      subText.innerHTML = '';
    }
  }
  var container = document.querySelector('.subtitle-container');
  if (container) container.style.display = '';
  var audioPath = 'voice11/slide_' + String(pageNum).padStart(2, '0') + '.mp3';
  if (pageNum >= 1 && pageNum <= slides.length) {
    var audio = new Audio(audioPath);
    audio.preload = 'auto';
    audio.addEventListener('loadedmetadata', function() {
      if (btn) btn.textContent = '▶ 讲解';
    });
    audio.addEventListener('error', function() {
      if (btn) btn.textContent = '⚠️ 无音频';
    });
    audio.addEventListener('timeupdate', updateSubtitles);
    audio.addEventListener('ended', function() {
      if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
      isPlaying = false;
    });
    audio.playbackRate = currentSpeed;
    audioEl = audio;
  } else {
    audioEl = null;
  }
}

function togglePlay() {
  if (!audioEl) return;
  if (audioEl.paused) {
    audioEl.play().catch(function(e) { console.warn('播放失败:', e); });
  } else {
    audioEl.pause();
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
    setTimeout(function() { renderMermaidSlide(idx); }, 50);
    loadSlideAudio(idx + 1);
  }, 360);
}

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

document.addEventListener('click', function(e) {
  const btn = e.target.closest('.nav-btn');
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
