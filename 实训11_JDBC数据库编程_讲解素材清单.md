# 实训11：JDBC数据库编程——图书管理系统 —— 讲解素材清单

## 【封面信息】

- **实训编号**：实训11
- **实训名称**：🗄️ JDBC数据库编程——图书管理系统
- **副标题**：基于Java JDBC + MySQL 的控制台CRUD应用
- **建议用时**：⏱ 240分钟（4课时）
- **适用场景**：2026年及以后 · 湖南省长沙市 · 高校计算机实验室 · Java面向对象编程实训
- **前置知识**：Java基础语法 + MySQL基础
- **标语**：🗄️ "让你的Java代码与数据库对话"
- **Emoji**：🗄️

---

## 【项目背景】

**一场数据存储方式的革命。** 2026年，随着教育数字化的深入推进，高校图书馆正在全面升级其图书管理系统。现有系统采用文件存储方式（基于实训7/实训9的知识），每本书的信息写在文本文件中——数据冗余、查询缓慢、并发访问时还会"打架"。更糟糕的是，如果同时有两个用户借书，文件中的数据可能会被覆盖！

信息中心的刘组长调研后发现：**MySQL 数据库 + JDBC** 是替换文件存储的最佳方案。数据库能保证数据一致性和持久化存储，而JDBC是Java连接数据库的标准桥梁。

- **宏观背景**：教育数字化推进，高校图书馆管理系统全面升级
- **痛点**：文件存储——数据冗余、查询缓慢、并发冲突
- **你的角色**：某高校信息中心 · 初级Java开发工程师
- **你的任务**：在 **240分钟** 内，开发一套基于JDBC的图书管理控制台程序，实现图书数据的持久化存储和CRUD操作

### 项目目标
1. 掌握JDBC核心API（DriverManager、Connection、PreparedStatement、ResultSet）
2. 理解SQL注入攻击原理，学会用 PreparedStatement 防御
3. 掌握数据库连接管理（获取连接、关闭资源）
4. 理解分层设计思想（实体类、工具类、业务类、主控类）
5. 掌握MySQL建库建表与基本SQL语句（SELECT/INSERT/DELETE/UPDATE）

### 技术架构与环境

| 项目 | 内容 |
|------|------|
| 开发模式 | 面向对象分析与设计（OOAD） |
| JDK版本 | JDK 17+（推荐JDK 21 LTS） |
| 开发工具 | IntelliJ IDEA 2024+ |
| 数据库 | MySQL 8.0+ |
| JDBC驱动 | mysql-connector-java 8.0.x（需下载导入） |
| 架构模式 | 实体类 + 工具类 + 业务类 + 主控类 |
| 输入方式 | Scanner 控制台输入 |

### 角色设定
| 角色 | 说明 |
|------|------|
| 👨‍🎓 **你（学生）** | 某高校信息中心 · 初级Java开发工程师 |
| 📋 **任务** | 在240分钟内，完成JDBC图书管理系统的编码与自测 |
| 👨‍🏫 **组长（刘老师）** | 提供技术指导、MySQL环境支持和代码review |

---

## 【功能结构】

### 功能列表

| 编号 | 功能名称 | 说明 | SQL类型 |
|:----:|----------|------|:-------:|
| F01 | 📚 查询所有图书 | 显示所有图书的完整信息表 | SELECT |
| F02 | 🔍 按ID查询图书 | 输入id，显示单本书的详细信息 | SELECT WHERE |
| F03 | ➕ 添加图书 | 输入书名/作者/价格/库存，新增记录 | INSERT |
| F04 | 🗑 删除图书 | 按id删除指定的图书记录 | DELETE |
| F05 | ✏️ 修改图书价格 | 按id修改图书的价格 | UPDATE |
| F06 | 📊 统计报表 | 图书总数/最高最低价/平均价/总库存 | 聚合查询 |

### 功能树结构图（Mermaid）

- **渲染类型**：tree

```mermaid
graph TD
    Root["🗄️ 图书管理系统（JDBC版）"] --> F01["📚 查询所有图书"]
    Root --> F02["🔍 按ID查询图书"]
    Root --> F03["➕ 添加图书"]
    Root --> F04["🗑 删除图书"]
    Root --> F05["✏️ 修改图书价格"]
    Root --> F06["📊 统计报表"]
    Root --> EX["🚪 退出系统"]
```

---

## 【UML类图】

### Mermaid UML 类图

- **渲染类型**：uml

```mermaid
classDiagram
    class Book {
        -int id
        -String name
        -String author
        -double price
        -int stock
        +Book()
        +Book(name, author, price, stock)
        +getters()
        +setters()
    }
    class DBUtils {
        +String URL$
        +String USER$
        +String PASSWORD$
        +getConnection()$ Connection
        +closeAll(Connection, Statement, ResultSet)$ void
    }
    class BookManager {
        +showAllBooks()$ void
        +findBookById(int)$ Book
        +addBook(Book)$ int
        +deleteBook(int)$ int
        +updatePrice(int, double)$ int
        +showStatistics()$ void
    }
    class TestSystem {
        +main(String[])$ void
        -menuLoop(Scanner)$ void
        -handleFindById(Scanner)$ void
        -handleAddBook(Scanner)$ void
        -handleDeleteBook(Scanner)$ void
        -handleUpdatePrice(Scanner)$ void
    }
    TestSystem --> BookManager : 调用
    BookManager --> DBUtils : 使用
    BookManager --> Book : 操作
    DBUtils --> MySQL_JDBC_Driver : 驱动
```

### 类职责说明

| 类名 | 职责 | 方法数 |
|------|------|:------:|
| Book | 图书实体类——封装5个属性 | 10个（getter/setter） |
| DBUtils | 数据库连接工具类——获取连接+关闭资源 | 2个 |
| BookManager | CRUD业务类——封装全部SQL操作 | 6个 |
| TestSystem | 控制台菜单主控类——菜单循环+分支调用 | 8个 |

### 分层架构（Mermaid）

- **渲染类型**：layers

```mermaid
graph LR
    subgraph 控制层
        TS["<b>TestSystem</b><br/>主控类 · 菜单循环"]
    end
    subgraph 业务层
        BM["<b>BookManager</b><br/>CRUD操作 · PreparedStatement"]
    end
    subgraph 实体层
        BK["<b>Book</b><br/>数据载体 · 属性封装"]
    end
    subgraph 工具层
        DU["<b>DBUtils</b><br/>获取连接 · 关闭资源"]
    end
    subgraph 数据库驱动
        JD["mysql-connector-java<br/>JDBC Driver"]
    end
    subgraph 数据库
        DB["MySQL 8.0<br/>book_db.books"]
    end
    TS --> BM
    BM --> DU
    BM --> BK
    DU --> JD
    JD --> DB
```

**架构特点：**
- 控制层（TestSystem）只负责流程控制，不包含SQL或业务逻辑
- 业务层（BookManager）封装所有SQL操作，使用PreparedStatement
- 实体层（Book）只承载数据，不包含数据库访问逻辑
- 工具层（DBUtils）管理连接和资源关闭，各层复用

---

## 【核心知识点】

### 知识点速览表

| 知识点 | 核心API | 实训体现 |
|--------|---------|----------|
| JDBC驱动加载 | Class.forName() | DBUtils静态代码块加载驱动 |
| 数据库连接 | DriverManager.getConnection() | DBUtils获取连接 |
| 预编译SQL | PreparedStatement | 全部CRUD操作 |
| SQL参数绑定 | setInt / setString / setDouble | 设置查询参数 |
| 结果集遍历 | ResultSet.next() / getXxx() | 遍历查询结果 |
| 资源关闭 | close() / try-with-resources | 防止资源泄漏 |
| SQL注入 | ?占位符 vs 字符串拼接 | F02~F05防护 |

### 基础篇（必须掌握）

#### 1. JDBC概述与6步流程

**定义**：JDBC (Java Database Connectivity) 是Java访问数据库的标准API，它定义了一套接口规范，各大数据库厂商提供各自的实现（即JDBC驱动）。

**记忆口诀**："加载驱动连数据库，创建语句执行它，处理结果关资源"——6步走，步步不能少。

| 步骤 | 代码 | 说明 |
|:----:|------|------|
| 1. 加载驱动 | `Class.forName("com.mysql.cj.jdbc.Driver")` | 注册MySQL JDBC驱动（JDBC 4.0+可省略） |
| 2. 获取连接 | `DriverManager.getConnection(url, user, pwd)` | 建立Java与MySQL之间的网络连接 |
| 3. 创建语句 | `conn.prepareStatement(sql)` | 预编译SQL，返回PreparedStatement对象 |
| 4. 执行SQL | `ps.executeQuery()` 或 `executeUpdate()` | 查询用executeQuery，增删改用executeUpdate |
| 5. 处理结果 | `while(rs.next()) { rs.getXxx(...) }` | 遍历结果集，或检查影响行数 |
| 6. 关闭资源 | `rs.close() → ps.close() → conn.close()` | 按"先开后关"顺序释放资源 |

**易错点**：
- 驱动忘记导入 → 运行时报 `ClassNotFoundException`
- executeQuery 和 executeUpdate 用混 → 运行时SQLException
- 参数从1开始计数，不是0

---

#### 2. PreparedStatement（预编译语句）

**定义**：PreparedStatement 是预编译的SQL语句对象，使用 `?` 占位符代替参数，由 JDBC 驱动自动处理转义，是防御SQL注入的标准方案。

**核心语法**：
```java
String sql = "SELECT * FROM books WHERE id = ? AND price > ?";
PreparedStatement ps = conn.prepareStatement(sql);
ps.setInt(1, id);    // 第一个 ? 绑定为 int 类型
ps.setDouble(2, 50.0);  // 第二个 ? 绑定为 double 类型
ResultSet rs = ps.executeQuery();
```

**易错点**：
- `?` 占位符从1开始编号
- 参数类型必须与数据库列类型匹配（setString/setInt/setDouble）
- PreparedStatement 在 try() 中创建，由 try-with-resources 自动关闭

**实战关联**：实训11中**所有**CRUD操作都使用 PreparedStatement，无一处字符串拼接。

---

#### 3. ResultSet结果集遍历

**定义**：ResultSet 是查询结果集的游标模型，初始位置在"首行之前"，调用 `next()` 下移一行并判断是否有数据。

**核心方法**：

| 方法 | 说明 | 示例 |
|------|------|------|
| `rs.next()` | 游标下移一行，有数据返回true | `while(rs.next()) { ... }` |
| `rs.getInt("列名")` | 获取整数类型的列值 | `int id = rs.getInt("id")` |
| `rs.getString("列名")` | 获取字符串类型的列值 | `String name = rs.getString("name")` |
| `rs.getDouble("列名")` | 获取浮点类型的列值 | `double price = rs.getDouble("price")` |

**易错点**：
- 必须先调 `next()` 再取数据，否则抛出 `SQLException`
- 取完数据后游标不能回退
- 列名区分大小写（取决于MySQL配置，建议与CREATE TABLE一致）

**实战关联**：F01 用 `while(rs.next())` 遍历所有行，F02 用 `if(rs.next())` 取单行。

---

#### 4. SQL注入与防御

**定义**：SQL注入是指通过字符串拼接构造SQL时，恶意用户输入特殊字符改变SQL语义，导致数据泄露或破坏的安全漏洞。

```java
// ❌ 危险示例（字符串拼接）
// 用户输入 id = "1 OR 1=1"
String sql = "SELECT * FROM books WHERE id = " + id;
// 实际执行：SELECT * FROM books WHERE id = 1 OR 1=1
// 结果：查出所有图书！数据全部暴露！

// ✅ 安全写法（PreparedStatement）
String sql = "SELECT * FROM books WHERE id = ?";
PreparedStatement ps = conn.prepareStatement(sql);
ps.setInt(1, id);  // 参数被安全转义
ResultSet rs = ps.executeQuery();
```

**易错点**：
- 新手容易偷懒用 `+` 拼接字符串
- 日期类型也要用 `setDate()` 而非字符串拼接
- 排序字段（ORDER BY 后的列名）不能用 `?` 占位符

**实战关联**：实训11中 F02~F05 全部使用 `?` 占位符防御SQL注入。

---

#### 5. 资源关闭与 try-with-resources

**定义**：数据库连接、语句、结果集都是有限资源，用完必须关闭，否则会耗尽数据库连接池。

**推荐方式（try-with-resources，JDK 7+）**：
```java
try (Connection conn = DBUtils.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql);
     ResultSet rs = ps.executeQuery()) {
    // 处理数据...
} catch (SQLException e) {
    e.printStackTrace();
}
```

**易错点**：
- try-with-resources 中声明的资源默认是 `final` 的
- 关闭顺序按声明逆序
- 多个资源关闭异常各自独立处理

**实战关联**：实训11全部CRUD方法统一使用 try-with-resources。

---

#### 6. DBUtils工具类

**定义**：集中管理数据库连接参数（URL/USER/PASSWORD），提供获取连接和关闭资源的静态方法。

**核心代码**：
```java
public class DBUtils {
    private static final String URL = "jdbc:mysql://localhost:3306/book_db?useSSL=false&serverTimezone=Asia/Shanghai&characterEncoding=utf8";
    private static final String USER = "root";
    private static final String PASSWORD = "123456";

    static {
        try { Class.forName("com.mysql.cj.jdbc.Driver"); }
        catch (ClassNotFoundException e) { e.printStackTrace(); }
    }

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }

    public static void closeAll(ResultSet rs, PreparedStatement ps, Connection conn) {
        if (rs != null) try { rs.close(); } catch (SQLException e) { e.printStackTrace(); }
        if (ps != null) try { ps.close(); } catch (SQLException e) { e.printStackTrace(); }
        if (conn != null) try { conn.close(); } catch (SQLException e) { e.printStackTrace(); }
    }
}
```

**易错点**：
- JDBC URL 参数要齐全（useSSL/serverTimezone/characterEncoding）
- 密码要根据实际修改
- `closeAll()` 中三个 `close()` 各套独立 try-catch，防止一个异常拖垮全部

**实战关联**：DBUtils 被 BookManager 所有方法复用。

### 进阶篇（拓展提升）

#### 7. executeQuery vs executeUpdate

**定义**：
- `executeQuery()` → 执行 SELECT，返回 `ResultSet`
- `executeUpdate()` → 执行 INSERT/UPDATE/DELETE，返回 `int`（影响行数）

**实战关联**：
- F01/F02 用 `executeQuery()` → F03 用 `executeUpdate()`
- F04/F05 用 `executeUpdate()` → F06 用 `executeQuery()`

**易错点**：方法选错导致运行时 `SQLException`。

---

#### 8. DML vs DQL 事务边界

**定义**：DML（INSERT/UPDATE/DELETE）和 DQL（SELECT）在事务处理上不同。默认 auto-commit = true，每个 DML 语句执行后立即提交。

**实战关联**：
- 若需"先删后改"原子操作，需手动 `conn.setAutoCommit(false)` 并管理 commit/rollback
- 单个 DELETE/UPDATE 默认独立事务

---

## 【实验步骤】

### 实训流程总览

| 阶段 | 时间 | 内容 | 产出 |
|:----:|:----:|------|------|
| 1.环境准备 | 40min | MySQL建库建表、导入JDBC驱动 | 数据库就绪 |
| 2.类设计 | 30min | Book实体类、DBUtils工具类 | Entity+Utils |
| 3.编码(上) | 50min | F01~F03:查询+添加 | 部分BookManager |
| 4.编码(下) | 40min | F04~F06:删除+修改+统计 | 完整BookManager |
| 5.主控菜单 | 30min | TestSystem菜单+分支 | 可运行程序 |
| 6.测试验证 | 30min | 运行12个测试用例 | 测试报告 |
| 7.进阶挑战 | 20min | 模糊查询/安全退出（选做） | 加分项 |

### 步骤总览

| 步骤 | 内容 | 文件 | 行数 |
|:----:|------|:----:|:----:|
| 1 | 环境准备：MySQL + JDBC驱动导入 | — | — |
| 2 | Book实体类 | Book.java | ~50行 |
| 3 | DBUtils连接工具类 | DBUtils.java | ~50行 |
| 4 | BookManager CRUD（上）F01~F03 | BookManager.java | ~80行 |
| 5 | BookManager CRUD（下）F04~F06 | BookManager.java | ~60行 |
| 6 | TestSystem主控菜单 | TestSystem.java | ~120行 |

### 步骤1：环境准备

#### 1.1 确保MySQL已安装并启动
- 按 `Win+R` → 输入 `services.msc` → 找到 `MySQL80` → 确保状态为"正在运行"

#### 1.2 执行建库建表SQL

```sql
CREATE DATABASE IF NOT EXISTS book_db
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE book_db;

CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    author VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);

INSERT INTO books (name, author, price, stock) VALUES
('Java核心技术', 'Cay S. Horstmann', 99.00, 20),
('深入理解Java虚拟机', '周志明', 69.00, 10),
('Spring实战', 'Craig Walls', 59.00, 15),
('高性能MySQL', 'Baron Schwartz', 79.00, 8),
('设计模式', 'GoF', 45.00, 15);
```

#### 1.3 IDEA创建项目 + 导入JDBC驱动
1. IDEA → File → New → Project → 项目名 `JdbcBookStore_实训11`，JDK 17+
2. 右键 `src` → New → Package → `com.bookstore`
3. 下载 `mysql-connector-java-8.0.33.jar`
4. `Ctrl+Alt+Shift+S` → Libraries → `+` → Java → 选择jar包 → OK
5. 在 `com.bookstore` 下创建4个类：Book.java、DBUtils.java、BookManager.java、TestSystem.java

---

### 步骤2：Book.java —— 实体类

**操作指引**：
1. 声明 `public class Book`
2. 定义5个私有属性：id(int)、name(String)、author(String)、price(double)、stock(int)
3. 添加无参构造器和带参构造器（不含id，因为id是自增的）
4. 使用 `Alt+Insert` 快速生成 getter/setter

**code（Book实体类完整代码）**：
```java
package com.bookstore;

public class Book {
    private int id;
    private String name;
    private String author;
    private double price;
    private int stock;

    public Book() {}

    public Book(String name, String author, double price, int stock) {
        this.name = name;
        this.author = author;
        this.price = price;
        this.stock = stock;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
    public int getStock() { return stock; }
    public void setStock(int stock) { this.stock = stock; }

    @Override
    public String toString() {
        return "Book{id=" + id + ", name='" + name + "', author='" + author +
               "', price=" + price + ", stock=" + stock + "}";
    }
}
```

---

### 步骤3：DBUtils.java —— 连接工具类

**操作指引**：
1. 定义3个常量：URL、USER、PASSWORD
2. 静态代码块加载 MySQL JDBC 驱动
3. 实现 getConnection() —— 获取数据库连接
4. 实现 closeAll() —— 安全关闭资源

**code（DBUtils完整代码）**——见核心知识点第6条 DBUtils工具类

---

### 步骤4：BookManager.java —— F01~F03（查询 + 添加）

**操作指引**：
1. F01: showAllBooks() —— SELECT * 加 while 循环遍历
2. F02: findBookById(int id) —— SELECT WHERE + 单行结果封装
3. F03: addBook(Book book) —— INSERT INTO VALUES

**code（F01：查询所有图书）**：
```java
public void showAllBooks() {
    String sql = "SELECT * FROM books";
    try (Connection conn = DBUtils.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql);
         ResultSet rs = ps.executeQuery()) {
        System.out.println("\n📚 ===== 所有图书 =====");
        System.out.printf("%-5s %-30s %-20s %-8s %-5s%n",
            "ID", "书名", "作者", "价格", "库存");
        System.out.println("─".repeat(70));
        while (rs.next()) {
            Book book = new Book();
            book.setId(rs.getInt("id"));
            book.setName(rs.getString("name"));
            book.setAuthor(rs.getString("author"));
            book.setPrice(rs.getDouble("price"));
            book.setStock(rs.getInt("stock"));
            System.out.printf("%-5d %-30s %-20s %-8.2f %-5d%n",
                book.getId(), book.getName(), book.getAuthor(),
                book.getPrice(), book.getStock());
        }
    } catch (SQLException e) {
        System.out.println("❌ 查询失败：" + e.getMessage());
    }
}
```

**code（F02：按ID查询图书）**：
```java
public Book findBookById(int id) {
    String sql = "SELECT * FROM books WHERE id = ?";
    try (Connection conn = DBUtils.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql)) {
        ps.setInt(1, id);
        try (ResultSet rs = ps.executeQuery()) {
            if (rs.next()) {
                Book book = new Book();
                book.setId(rs.getInt("id"));
                book.setName(rs.getString("name"));
                book.setAuthor(rs.getString("author"));
                book.setPrice(rs.getDouble("price"));
                book.setStock(rs.getInt("stock"));
                return book;
            }
        }
    } catch (SQLException e) {
        System.out.println("❌ 查询失败：" + e.getMessage());
    }
    return null;
}
```

**code（F03：添加图书）**：
```java
public int addBook(Book book) {
    String sql = "INSERT INTO books (name, author, price, stock) VALUES (?, ?, ?, ?)";
    try (Connection conn = DBUtils.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql)) {
        ps.setString(1, book.getName());
        ps.setString(2, book.getAuthor());
        ps.setDouble(3, book.getPrice());
        ps.setInt(4, book.getStock());
        return ps.executeUpdate();
    } catch (SQLException e) {
        System.out.println("❌ 添加失败：" + e.getMessage());
        return 0;
    }
}
```

### 步骤5：BookManager.java —— F04~F06（删除 + 修改 + 统计）

**code（F04：删除图书）**：
```java
public int deleteBook(int id) {
    String sql = "DELETE FROM books WHERE id = ?";
    try (Connection conn = DBUtils.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql)) {
        ps.setInt(1, id);
        return ps.executeUpdate();
    } catch (SQLException e) {
        System.out.println("❌ 删除失败：" + e.getMessage());
        return 0;
    }
}
```

**code（F05：修改图书价格）**：
```java
public int updatePrice(int id, double newPrice) {
    String sql = "UPDATE books SET price = ? WHERE id = ?";
    try (Connection conn = DBUtils.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql)) {
        ps.setDouble(1, newPrice);
        ps.setInt(2, id);
        return ps.executeUpdate();
    } catch (SQLException e) {
        System.out.println("❌ 修改失败：" + e.getMessage());
        return 0;
    }
}
```

**code（F06：统计报表）**：
```java
public void showStatistics() {
    String sql = "SELECT COUNT(*) AS total, MAX(price) AS max_price, MIN(price) AS min_price, " +
                 "AVG(price) AS avg_price, SUM(stock) AS total_stock FROM books";
    try (Connection conn = DBUtils.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql);
         ResultSet rs = ps.executeQuery()) {
        if (rs.next()) {
            System.out.println("\n📊 ===== 图书统计 =====");
            System.out.println("图书总数：" + rs.getInt("total"));
            System.out.printf("最高价格：%.2f%n", rs.getDouble("max_price"));
            System.out.printf("最低价格：%.2f%n", rs.getDouble("min_price"));
            System.out.printf("平均价格：%.2f%n", rs.getDouble("avg_price"));
            System.out.println("库存总量：" + rs.getInt("total_stock"));
        }
    } catch (SQLException e) {
        System.out.println("❌ 统计失败：" + e.getMessage());
    }
}
```

### 步骤6：TestSystem.java —— 主控菜单

**code（TestSystem完整代码）**：
```java
package com.bookstore;

import java.util.Scanner;

public class TestSystem {
    private static BookManager bookManager = new BookManager();

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("📚 欢迎使用图书管理系统");
        System.out.println("─".repeat(40));
        menuLoop(sc);
        sc.close();
        System.out.println("👋 已退出系统");
    }

    public static void menuLoop(Scanner sc) {
        while (true) {
            System.out.println("\n===== 图书管理系统 =====");
            System.out.println("1. 查询所有图书");
            System.out.println("2. 按ID查询图书");
            System.out.println("3. 添加图书");
            System.out.println("4. 删除图书");
            System.out.println("5. 修改图书价格");
            System.out.println("6. 统计报表");
            System.out.println("0. 退出");
            System.out.print("请选择（0-6）：");
            int choice;
            try {
                choice = sc.nextInt();
                sc.nextLine();  // 消费换行
            } catch (Exception e) {
                System.out.println("❌ 输入无效，请输入数字 0-6");
                sc.nextLine();
                continue;
            }
            switch (choice) {
                case 1 -> bookManager.showAllBooks();
                case 2 -> handleFindById(sc);
                case 3 -> handleAddBook(sc);
                case 4 -> handleDeleteBook(sc);
                case 5 -> handleUpdatePrice(sc);
                case 6 -> bookManager.showStatistics();
                case 0 -> { return; }
                default -> System.out.println("❌ 无效选项，请输入 0-6");
            }
        }
    }

    private static void handleFindById(Scanner sc) {
        System.out.print("请输入图书ID：");
        int id = sc.nextInt();
        sc.nextLine();
        Book book = bookManager.findBookById(id);
        if (book != null) {
            System.out.println("📖 " + book);
        } else {
            System.out.println("❌ 未找到ID为 " + id + " 的图书");
        }
    }

    private static void handleAddBook(Scanner sc) {
        System.out.print("请输入书名：");
        String name = sc.nextLine();
        System.out.print("请输入作者：");
        String author = sc.nextLine();
        System.out.print("请输入价格：");
        double price = sc.nextDouble();
        sc.nextLine();
        System.out.print("请输入库存：");
        int stock = sc.nextInt();
        sc.nextLine();
        Book book = new Book(name, author, price, stock);
        int result = bookManager.addBook(book);
        System.out.println(result > 0 ? "✅ 添加成功" : "❌ 添加失败");
    }

    private static void handleDeleteBook(Scanner sc) {
        System.out.print("请输入要删除的图书ID：");
        int id = sc.nextInt();
        sc.nextLine();
        System.out.print("⚠️ 确认删除？(y/n)：");
        String confirm = sc.nextLine();
        if (confirm.equalsIgnoreCase("y")) {
            int result = bookManager.deleteBook(id);
            System.out.println(result > 0 ? "✅ 删除成功" : "❌ 未找到该图书");
        } else {
            System.out.println("已取消删除");
        }
    }

    private static void handleUpdatePrice(Scanner sc) {
        System.out.print("请输入图书ID：");
        int id = sc.nextInt();
        sc.nextLine();
        System.out.print("请输入新价格：");
        double newPrice = sc.nextDouble();
        sc.nextLine();
        int result = bookManager.updatePrice(id, newPrice);
        System.out.println(result > 0 ? "✅ 修改成功" : "❌ 未找到该图书");
    }
}
```

### 运行效果（控制台模拟）

```
$ 🗄️ ===== 图书管理系统（JDBC版）=====
$ ━━━━━━━━━━━━━━━━━━━━━━━━━━━
  1. 📚 查询所有图书
  2. 🔍 按ID查询图书
  3. ➕ 添加图书
  4. 🗑 删除图书
  5. ✏️ 修改图书价格
  6. 📊 统计报表
  0. 🚪 退出系统
━━━━━━━━━━━━━━━━━━━━━━━━━━━
请输入选择 [0-6]：1

📚 ===== 所有图书 =====
ID    书名                           作者                  价格      库存
──────────────────────────────────────────────────────────────────────
1     Java核心技术 卷I               Cay S. Horstmann       98.00    10
2     Spring实战 第6版               Craig Walls             76.00     8
3     深入理解Java虚拟机             周志明                129.00     5
4     算法导论 第4版                  CLRS                 198.00     3
5     设计模式                       GoF                    45.00     8
```

---

## 【测试要求】

### 测试环境与前置条件
- MySQL 服务已启动（MySQL80）
- book_db 数据库已创建，books 表已建且有初始数据
- JDBC 驱动已正确导入
- 网络连接正常（localhost:3306）

### 代表性测试用例（共12个）

| 编号 | 功能 | 输入 | 预期结果 |
|:----:|------|------|----------|
| TC-01 | F01查询所有——有数据 | 选择 1 | 显示5条图书记录（表格格式） |
| TC-02 | F01查询所有——空表 | 清空数据后选 1 | 显示"📭 暂无图书数据" |
| TC-03 | F02按ID查询——存在 | id=1 | 显示"Java核心技术 卷I"详情 |
| TC-04 | F02按ID查询——不存在 | id=99 | 显示"❌ 未找到" |
| TC-05 | F03添加图书——正常 | 书名/作者/价格/库存 | 显示"✅ 添加成功" |
| TC-06 | F03添加图书——空书名 | 书名为空（name=""） | 添加成功（MySQL允许空字符串） |
| TC-07 | F04删除图书——存在 | id=5, 确认y | 显示"✅ 删除成功" |
| TC-08 | F04删除图书——不存在 | id=99 | 显示"❌ 未找到该图书" |
| TC-09 | F04删除图书——取消操作 | 输入n | 显示"已取消删除操作" |
| TC-10 | F05修改价格——正常 | id=1, price=88.00 | 显示"✅ 修改成功" |
| TC-11 | F05修改价格——不存在 | id=99 | 显示"❌ 未找到该图书" |
| TC-12 | F06统计报表——有数据 | 选择 6 | 显示总数/最高最低价/平均价/总库存 |

**通过标准**：全部12个测试用例按 TC-01 → TC-12 → TC-03~TC-05 → TC-07~TC-11 顺序执行全部通过。

---

## 【提交要求】

### 提交说明
- **提交时间**：当天 23:59 之前
- **提交格式**：`学号_姓名_实训11.docx` 或 `学号_姓名_实训11.pdf`
- **提交内容**：仅提交实训报告（Word / PDF），无需提交源文件

### 实训报告应包含
1. **项目概述与需求分析**——简要说明JDBC图书管理系统的业务功能需求及数据库设计思路
2. **类设计与UML类图**——展示 Book、DBUtils、BookManager、TestSystem 的类结构及三层架构分层关系
3. **核心代码片段**——DBUtils 连接配置 + BookManager 的 CRUD 核心方法（F01~F06）
4. **运行结果验证**——运行 TestSystem 的控制台截图（至少展示 查询所有 + 添加图书 + 统计报表 三个功能）
5. **数据库验证截图**——MySQL 命令行或 Navicat 中查看表结构和数据变化的截图
6. **实训总结与心得体会**——重点阐述对 JDBC 连接原理、PreparedStatement 防注入、try-with-resources 资源管理的理解

### 进阶挑战（选做，额外加分）

| 挑战 | 要求 | 难度 | 提示 |
|:----:|------|:----:|------|
| ⭐ 挑战1 | 新增 F07：按书名关键字模糊搜索（LIKE） | ⭐ | `WHERE name LIKE ?` + `ps.setString(1, "%" + keyword + "%")` |
| ⭐⭐ 挑战2 | 新增 F08：按价格区间查询（BETWEEN） | ⭐⭐ | `WHERE price BETWEEN ? AND ?` + 两个?参数 |
| ⭐⭐⭐ 挑战3 | 新增 F09：数据导出到文本文件 | ⭐⭐⭐ | FileWriter + 时间戳文件名 `books_2026-03-15.txt` |

**完成标准**：完成任意1个挑战即可获得额外加分。完成全部3个挑战可获得"JDBC大师"称号。

---

## 检查清单

| # | 检查项 | 要求 | 通过 |
|:-:|--------|------|:----:|
| 1 | 封面信息 | 名称/副标题/用时/标语完整 | □ |
| 2 | 项目背景 | 有时地人事，200字以内可讲2分钟 | □ |
| 3 | 功能结构 | 表格+图（tree），学生看完知道"能做什么" | □ |
| 4 | UML类图 | 图（uml）+表+分层图（layers），学生看完知道"怎么设计的" | □ |
| 5 | 知识点 | 7个基础+2个进阶，每个有语法+易错+实战关联 | □ |
| 6 | 实验步骤 | 6步骤编号+名称+关键代码+用时，多代码块标注了code/code2区分 | □ |
| 7 | 测试要求 | 12个代表性用例+通过标准，覆盖正常/异常/边界 | □ |
| 8 | 提交要求 | 文件列表清晰，含进阶挑战 | □ |
| 9 | ⚠️ 重复 key 检查 | 同一 slide 内没有两个 `code` / `h3` / `title` 等相同属性名 | □ |
| 10 | 图表类型标注 | 功能树→tree，UML→uml，分层架构→layers | □ |
| 11 | code2 标注 | 本素材步骤2~步骤6每个都有独立code，互不冲突 | □ |
| 12 | JS 语法初步验证 | 代码块中反引号/引号/换行符均已正确转义 | □ |
