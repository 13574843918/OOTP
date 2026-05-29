# 实训8：Swing图形界面入门 —— 讲解素材清单

> 素材来源：`实训指导手册/实训8_素材收集.md`
> 交付状态：✅ 已按技能1标准完成8类素材提取
> 预计讲解总用时：45分钟（不含编码实战时间）

---

## 【封面信息】

| 字段 | 内容 |
|------|------|
| 实训编号 | 🖥️ 实训8 |
| 实训名称 | Swing图形界面入门 |
| 副标题 | 基于Java Swing的桌面UI工具集 |
| 建议用时 | 240分钟（4课时） |
| 适用场景 | 湖南省长沙市 · 高校计算机实验室 · Java面向对象编程实训 |
| 项目名 Emoji | 🖥️ Swing入门 |
| 一句话标语 | "从控制台走向窗口世界" |

> 教师开场：1分钟，告诉学生今天学什么。

---

## 【项目背景】

> 🎯 **宏观背景：**
> 随着2026年"智慧校园"建设在全国高校持续推进，学生信息管理系统正逐步从简单的控制台界面转向更友好的图形用户界面（GUI）。

> ⚠️ **痛点：**
> 在前7次实训中，你已经熟练掌握了控制台菜单式编程——通过键盘输入和屏幕输出来与程序交互。然而，在真实的企业级应用开发中，用户更习惯通过"窗口""按钮""文本框"等可视化元素来操作软件。

> 👤 **你的角色：** 校学生会 · 初级Java开发工程师

> 📋 **你的任务：**
> 在 **240分钟** 内，完成从"第一个空白窗口"到"加法计算器"的5个Swing图形界面程序制作，向项目负责人提交可独立运行的源码包和实训报告。

> 💡 **项目意义：**
> 1. 理解图形界面程序与人机交互的基本原理，实现从控制台到窗口的思维跃迁
> 2. 深入掌握 JFrame、JButton、JLabel、JTextField 等核心 Swing 组件
> 3. 为后续 Swing 综合项目（如图书管理系统GUI版）打下基础
> 4. 培养"UI先行"的设计意识，理解界面层与业务逻辑层的分离思想

---

## 【功能结构】

### 功能列表

系统共包含 **5个核心功能**，分为 3 个优先级：

| 优先级 | 功能ID | 功能名称 | 说明 |
|:------:|:------:|----------|------|
| 🔴 P0 | F01 | 创建第一个窗口 | 创建 JFrame，设置标题/大小/关闭行为 |
| 🔴 P0 | F02 | 按钮与标签互动 | 点击按钮改变标签文字 |
| 🟠 P1 | F03 | 简单登录界面 | 用户名密码输入 + 登录弹窗 |
| 🟠 P1 | F04 | 计数器实现 | 点击按钮数字 +1 并显示 |
| 🔵 P2 | F05 | 加法计算器 | 两个数字输入框 + 求和按钮 + 结果展示 |

### 功能-方法映射表

| 功能ID | 方法名 | 所属类 | 输入 | 输出 |
|:------:|--------|:------:|------|:----:|
| F01 | demoFirstWindow() | SwingDemo | 无 | JFrame窗口 |
| F02 | demoButtonLabel() | SwingDemo | 点击事件 | 标签文字变化 |
| F03 | demoLogin() | SwingDemo | 用户名/密码 | JOptionPane提示 |
| F04 | demoCounter() | SwingDemo | 点击事件 | 数字实时更新 |
| F05 | demoCalculator() | SwingDemo | 两个数值 | 求和结果显示 |

### Mermaid 功能树结构图

```mermaid
flowchart TB
    Root["🖥️ Swing图形界面入门"] --> F01["F01：创建第一个窗口<br/><small>JFrame基础</small>"]
    Root --> F02["F02：按钮与标签互动<br/><small>JButton + ActionListener</small>"]
    Root --> F03["F03：简单登录界面<br/><small>JTextField + JOptionPane</small>"]
    Root --> F04["F04：计数器实现<br/><small>状态变更 + 实时刷新</small>"]
    Root --> F05["F05：加法计算器<br/><small>多组件协作</small>"]
    
    classDef p0 fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef p1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef p2 fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    
    class F01,F02 p0
    class F03,F04 p1
    class F05 p2
```

> 图表类型：tree

---

## 【UML类图】

### Mermaid UML 类图

```mermaid
classDiagram
    class SwingDemo {
        +main(String[] args)$ void
        +demoFirstWindow()$ void
        +demoButtonLabel()$ void
        +demoLogin()$ void
        +demoCounter()$ void
        +demoCalculator()$ void
    }
    
    class JFrame {
        +setTitle(String title)
        +setSize(int width, int height)
        +setDefaultCloseOperation(int op)
        +setVisible(boolean b)
        +add(Component comp)
        +setLayout(LayoutManager mgr)
    }
    
    class JLabel {
        +JLabel(String text)
        +setText(String text)
        +getText() String
    }
    
    class JButton {
        +JButton(String text)
        +addActionListener(ActionListener l)
    }
    
    class JTextField {
        +JTextField(int columns)
        +getText() String
        +setText(String text)
    }
    
    class JPasswordField {
        +JPasswordField(int columns)
        +getPassword() char[]
    }
    
    class JOptionPane {
        +showMessageDialog(Component parent, Object message)$ void
        +showInputDialog(Object message)$ String
    }
    
    SwingDemo ..> JFrame : 创建
    SwingDemo ..> JLabel : 创建
    SwingDemo ..> JButton : 创建
    SwingDemo ..> JTextField : 创建
    SwingDemo ..> JPasswordField : 创建
    SwingDemo ..> JOptionPane : 调用
```

> 图表渲染类型：uml

### 类职责说明表

| 类名 | 角色 | 职责 | 核心方法 |
|------|:----:|------|:--------:|
| SwingDemo | 展示者 | 控制台菜单导航 + 5个独立Demo方法 | main → 选择 → 调用各demoXxx() |
| JFrame (JDK) | 窗口容器 | 提供桌面窗口，容纳所有Swing组件 | setTitle / setSize / setVisible |
| JLabel (JDK) | 文本展示 | 显示静态或动态文本 | setText / getText |
| JButton (JDK) | 交互按钮 | 可点击的按钮，触发事件 | addActionListener |
| JTextField (JDK) | 文本输入 | 接收用户键盘输入的单行文本框 | getText |
| JOptionPane (JDK) | 弹窗工具 | 弹出消息提示框、确认框、输入框 | showMessageDialog |

### 类关系说明

- **创建关系（依赖）：** SwingDemo 类创建 JFrame、JLabel、JButton、JTextField、JPasswordField 等组件，并调用 JOptionPane 的静态方法。
- **组合关系（容器→组件）：** JFrame 通过 `add(Component)` 将组件添加到内容面板，JFrame 关闭时子组件也随之销毁。
- **回调关系（事件监听）：** JButton 通过 `addActionListener()` 注册匿名内部类（实现 ActionListener 接口），按钮被点击时自动调用 `actionPerformed`——**观察者模式**。

### 分层架构

```
┌─────────────────────────────────────┐
│         第1层：界面层 (UI)            │
│  JFrame + JButton + JLabel + ...    │
│  组件创建 + 布局 + 事件监听          │
│  交互反馈（弹窗/文字变更）           │
└─────────────────────────────────────┘
         ↓ 当前实训聚焦此层
```

> 图表类型：layers

---

## 【核心知识点】

### 知识点概览表

| 编号 | 知识点 | 难度 | 关联Demo | 讲解用时 |
|:----:|--------|:----:|:--------:|:--------:|
| 4.1 | JFrame 窗口创建 | ⭐ | F01 | 3min |
| 4.2 | JLabel 标签 | ⭐ | F02 | 2min |
| 4.3 | JButton 按钮 + ActionListener | ⭐⭐ | F02/F04 | 5min |
| 4.4 | JTextField 文本框 | ⭐⭐ | F03/F05 | 3min |
| 4.5 | FlowLayout 布局管理器 | ⭐ | F02~F05 | 3min |
| 4.6 | JOptionPane 消息框 | ⭐ | F03 | 3min |
| 4.7 | JPasswordField 密码框 | ⭐ | F03 | 2min |
| 4.8 | Swing 线程安全（SwingUtilities） | ⭐⭐ | F01~F05 | 3min |

---

#### 4.1 JFrame 窗口创建 🔖

**定义：** JFrame 是 Swing 中最顶层的窗口容器，代表一个桌面应用程序窗口。

**核心语法：**
```java
JFrame frame = new JFrame("我的第一个Swing窗口");
frame.setSize(400, 300);
frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
frame.setLocationRelativeTo(null);  // 居中
frame.setVisible(true);
```

**⚠️ 易错点：**
| 错误写法 | 错误原因 | 正确写法 |
|---------|---------|---------|
| 忘记 `setVisible(true)` | 窗口不显示 | 最后调用 `setVisible(true)` |
| 忘记 `setDefaultCloseOperation` | 关闭窗口后程序仍在运行 | 设为 `JFrame.EXIT_ON_CLOSE` |
| 先 `setVisible(true)` 后添加组件 | 某些组件可能不显示 | 先添加组件，最后 `setVisible(true)` |

**实战关联：** F01 创建第一个窗口的核心代码。

---

#### 4.2 JLabel 标签 🔖

**定义：** JLabel 用于在窗口中显示不可编辑的文本或图标。

**核心语法：**
```java
JLabel label = new JLabel("你好，Swing！");
// 动态修改
label.setText("按钮被点击了！");
```

**⚠️ 易错点：** 事件中重新 `new JLabel(...)` 赋值等于创建新标签没添加到窗口，应使用 `setText()`。

**实战关联：** F02 中显示文字并响应点击改变内容。

---

#### 4.3 JButton 按钮 + ActionListener 事件监听 🔖

**定义：** JButton 是可点击的按钮。ActionListener 是 Swing 的事件监听接口，处理按钮点击等动作事件。

**核心语法：**
```java
JButton btn = new JButton("点击我");
btn.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        label.setText("按钮被点击了！");
    }
});
```

**⚠️ 易错点：**
- 忘记 `@Override` → 方法签名写错不会报错
- 耗时操作写在事件中 → 界面会卡死，应另开线程

**实战关联：** F02/F04/F05 中都使用了 ActionListener。

---

#### 4.4 JTextField 文本框 🔖

**定义：** JTextField 是单行文本输入框。

**核心语法：**
```java
JTextField tf = new JTextField(20);     // 20列宽
String input = tf.getText();             // 获取内容
double num = Double.parseDouble(input);  // 字符串转数字
```

**⚠️ 易错点：**
- `getText()` 返回 String，不能直接做数学运算
- 不校验输入直接 `parseDouble` → NumberFormatException

**实战关联：** F03 输入用户名，F05 输入数字。

---

#### 4.5 FlowLayout 布局管理器 🔖

**定义：** 最简单的布局管理器，组件按从左到右、从上到下的顺序自然排列。

**核心语法：**
```java
frame.setLayout(new FlowLayout());          // 默认居中
frame.setLayout(new FlowLayout(FlowLayout.LEFT, 10, 10));  // 左对齐，间距10px
```

**⚠️ 易错点：** 不设置布局直接 add 多个组件 → JFrame 默认 BorderLayout，后加的会覆盖前面的。

**实战关联：** F02~F05 所有 Demo 都使用 FlowLayout。

---

#### 4.6 JOptionPane 消息框 🔖

**定义：** JOptionPane 是 Swing 的标准弹窗工具类。

**核心语法：**
```java
JOptionPane.showMessageDialog(null, "欢迎！");
JOptionPane.showMessageDialog(frame, "内容", "标题", JOptionPane.WARNING_MESSAGE);
```

**消息类型：** INFORMATION（信息）、WARNING（警告）、ERROR（错误）。

**实战关联：** F03 登录成功/用户名空弹窗，F05 输入错误弹窗。

---

#### 4.7 JPasswordField 密码框 🔖

**定义：** JTextField 的子类，输入内容被隐藏显示为圆点。

**核心语法：**
```java
JPasswordField pfPass = new JPasswordField(15);
char[] password = pfPass.getPassword();  // 注意是 char[] 不是 String
```

**实战关联：** F03 登录界面的密码输入框。

---

#### 4.8 Swing 线程安全（了解）🔖

**定义：** Swing 组件必须在事件调度线程（EDT）中创建和修改，否则可能出现界面渲染问题。

**核心语法：**
```java
SwingUtilities.invokeLater(new Runnable() {
    @Override
    public void run() {
        // 所有Swing操作放在这里
    }
});
```

**实战关联：** 本实训全部使用 `main` 直接调用，`invokeLater` 为拓展知识。

---

## 【实验步骤】

| 步骤 | 内容 | 关联Demo | 核心知识点 | 建议用时 |
|:----:|------|:--------:|-----------|:--------:|
| 1 | 创建项目与包结构 | — | IDEA创建项目 | 10min |
| 2 | F01：创建第一个窗口 | F01 | JFrame | 20min |
| 3 | F02：按钮与标签互动 | F02 | JButton + ActionListener | 30min |
| 4 | F04：计数器实现 | F04 | 状态变量 + 实时更新 | 30min |
| 5 | F03：简单登录界面 | F03 | JTextField + JOptionPane | 30min |
| 6 | F05：加法计算器 | F05 | 综合运用 + 异常处理 | 30min |

> ⚠️ **编码顺序说明：** 按照先易后难的原则，建议按 **F01 → F02 → F04 → F03 → F05** 的顺序编码（F04 比 F03 更简单，先练手感）。

---

### 步骤1：创建项目与包结构

**操作：** IntelliJ IDEA → New Project → Java → 项目名 `SwingDemo` → 包 `com.swingdemo` → 类 `SwingDemo`

**代码（骨架）：**
```java
// code
package com.swingdemo;

/**
 * Swing图形界面入门
 * 5个递增Demo：窗口→按钮→登录→计数器→计算器
 */
public class SwingDemo {
    public static void main(String[] args) {
        // 控制台菜单选择
    }
}
```

---

### 步骤2：F01 —— 创建第一个窗口

**操作：** 添加 `demoFirstWindow()` → 创建 JFrame → setTitle → setSize → setDefaultCloseOperation → setLocationRelativeTo(null) → setVisible(true)

**code**
```java
public static void demoFirstWindow() {
    JFrame frame = new JFrame("我的第一个Swing窗口");
    frame.setSize(400, 300);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setLocationRelativeTo(null);
    frame.setVisible(true);
}
```

**运行效果：**
```
┌─────────────────────────────────────┐
│  我的第一个Swing窗口           _ □ X │
│                                     │
│            （空白窗口）               │
│                                     │
└─────────────────────────────────────┘
```

---

### 步骤3：F02 —— 按钮与标签互动

**操作：** 添加 `demoButtonLabel()` → JFrame → FlowLayout → JLabel("你好，Swing！") → JButton("点击我") → addActionListener → label.setText("按钮被点击了！")

**code**
```java
public static void demoButtonLabel() {
    JFrame frame = new JFrame("按钮与标签");
    frame.setSize(400, 200);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setLocationRelativeTo(null);
    frame.setLayout(new FlowLayout());

    JLabel label = new JLabel("你好，Swing！");
    JButton btn = new JButton("点击我");

    btn.addActionListener(new ActionListener() {
        @Override
        public void actionPerformed(ActionEvent e) {
            label.setText("按钮被点击了！");
        }
    });

    frame.add(label);
    frame.add(btn);
    frame.setVisible(true);
}
```

**运行效果：**
```
┌─────────────────────────────────────┐
│    按钮与标签                  _ □ X │
│                                     │
│     [你好，Swing！]  [点击我]        │
│                                     │
└─────────────────────────────────────┘
 点击后 → "按钮被点击了！"
```

---

### 步骤4：F04 —— 计数器实现

**操作：** 添加 `demoCounter()` → JFrame → 变量 count = 0 → JLabel 显示 count → JButton("+1") → 点击 count++ → 更新标签

**code**
```java
public static void demoCounter() {
    JFrame frame = new JFrame("计数器");
    frame.setSize(300, 150);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setLocationRelativeTo(null);
    frame.setLayout(new FlowLayout(FlowLayout.CENTER, 20, 30));

    // 状态变量
    int[] count = {0};

    JLabel label = new JLabel("当前值：" + count[0]);
    label.setFont(new Font("微软雅黑", Font.BOLD, 28));

    JButton btn = new JButton("+1");
    btn.addActionListener(new ActionListener() {
        @Override
        public void actionPerformed(ActionEvent e) {
            count[0]++;
            label.setText("当前值：" + count[0]);
        }
    });

    frame.add(label);
    frame.add(btn);
    frame.setVisible(true);
}
```

**运行效果：**
```
┌─────────────────────────────────────┐
│       计数器                   _ □ X │
│                                     │
│        当前值：5                     │
│            [+1]                      │
└─────────────────────────────────────┘
```

---

### 步骤5：F03 —— 简单登录界面

**操作：** 添加 `demoLogin()` → JFrame → FlowLayout → 用户名标签+文本框 → 密码标签+密码框 → 登录按钮 → 点击判断用户名非空 → 弹窗

**code**
```java
public static void demoLogin() {
    JFrame frame = new JFrame("登录界面");
    frame.setSize(300, 200);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setLocationRelativeTo(null);
    frame.setLayout(new FlowLayout(FlowLayout.CENTER, 10, 15));

    JLabel lblUser = new JLabel("用户名：");
    JTextField tfUser = new JTextField(15);

    JLabel lblPass = new JLabel("密  码：");
    JPasswordField pfPass = new JPasswordField(15);

    JButton btnLogin = new JButton("登录");
    btnLogin.addActionListener(new ActionListener() {
        @Override
        public void actionPerformed(ActionEvent e) {
            String username = tfUser.getText().trim();
            if (username.isEmpty()) {
                JOptionPane.showMessageDialog(frame,
                    "请输入用户名！", "提示",
                    JOptionPane.WARNING_MESSAGE);
            } else {
                JOptionPane.showMessageDialog(frame,
                    "欢迎，" + username + "！", "登录成功",
                    JOptionPane.INFORMATION_MESSAGE);
            }
        }
    });

    frame.add(lblUser); frame.add(tfUser);
    frame.add(lblPass); frame.add(pfPass);
    frame.add(btnLogin);
    frame.setVisible(true);
}
```

**运行效果：**
```
┌─────────────────────────────────────┐
│       登录界面                  _ □ X │
│                                     │
│     用户名：[_________]             │
│     密  码：[_________]             │
│           [登录]                    │
└─────────────────────────────────────┘
 点击登录 → 弹窗"欢迎，张三！"
```

---

### 步骤6：F05 —— 加法计算器

**操作：** 添加 `demoCalculator()` → JFrame → 两个 JTextField(8) → "+" 和 "=" 标签 → 结果标签 → "相加"按钮 → Double.parseDouble → try-catch

**code**
```java
public static void demoCalculator() {
    JFrame frame = new JFrame("加法计算器");
    frame.setSize(400, 150);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setLocationRelativeTo(null);
    frame.setLayout(new FlowLayout(FlowLayout.CENTER, 10, 30));

    JTextField tfNum1 = new JTextField(8);
    JTextField tfNum2 = new JTextField(8);
    JLabel lblPlus  = new JLabel("  +  ");
    JLabel lblEqual = new JLabel("  =  ");
    JLabel lblResult = new JLabel("?");
    lblResult.setFont(new Font("微软雅黑", Font.BOLD, 24));

    JButton btnAdd = new JButton("相加");
    btnAdd.addActionListener(new ActionListener() {
        @Override
        public void actionPerformed(ActionEvent e) {
            try {
                double num1 = Double.parseDouble(tfNum1.getText().trim());
                double num2 = Double.parseDouble(tfNum2.getText().trim());
                double sum = num1 + num2;
                lblResult.setText(String.format("%.2f", sum));
            } catch (NumberFormatException ex) {
                JOptionPane.showMessageDialog(frame,
                    "请输入有效的数字！", "输入错误",
                    JOptionPane.ERROR_MESSAGE);
            }
        }
    });

    frame.add(tfNum1); frame.add(lblPlus);
    frame.add(tfNum2); frame.add(lblEqual);
    frame.add(lblResult); frame.add(btnAdd);
    frame.setVisible(true);
}
```

**运行效果：**
```
┌─────────────────────────────────────┐
│     加法计算器                 _ □ X │
│                                     │
│   [__3.5__]  +  [__2.7__]  =  [6.20]   [相加]  │
│                                     │
└─────────────────────────────────────┘
 输入非数字 → 弹窗"请输入有效的数字！"
```

---

### 进阶挑战（3个难度）

| 难度 | 挑战名称 | 说明 |
|:----:|----------|------|
| ⭐ | 美化计算器 | 修改字体/颜色/背景，让界面更好看 |
| ⭐⭐ | 多功能计算器 | 增加 - × ÷ 按钮，支持四则运算 |
| ⭐⭐⭐ | 背景色切换器 | 添加"换色"按钮，随机改变窗口背景色 |

---

## 【测试要求】

### 测试环境

| 项目 | 内容 |
|------|------|
| 操作系统 | Windows 10/11 / macOS / Linux |
| JDK版本 | JDK 17 以上 |
| 开发工具 | IntelliJ IDEA |
| 测试方式 | 人工运行 + 视觉确认 |
| 前置条件 | SwingDemo.java 编译通过，无语法错误 |

### 测试用例清单

| TC-ID | 测试名称 | 关联功能 | 类型 | 优先级 |
|:-----:|---------|:--------:|:----:|:------:|
| TC-01 | 窗口创建与基本属性检查 | F01 | normal | P0 |
| TC-02 | 按钮点击改变标签文字 | F02 | normal | P0 |
| TC-03 | 登录界面——正常登录 | F03 | normal | P1 |
| TC-04 | 登录界面——用户名为空 | F03 | boundary | P1 |
| TC-05 | 计数器——连续点击 | F04 | normal | P1 |
| TC-06 | 加法计算器——正常计算 | F05 | normal | P2 |
| TC-07 | 加法计算器——输入非数字 | F05 | exception | P2 |
| TC-08 | 加法计算器——输入空值 | F05 | boundary | P2 |

### 代表性用例（教师重点讲解）

| 用例 | 名称 | 类型 | 输入 | 预期输出 |
|:----:|------|:----:|------|---------|
| TC-01 | 创建窗口 | normal | 无 | 400×300 窗口，标题"我的第一个Swing窗口" |
| TC-02 | 点击按钮 | normal | 点击"点击我" | 标签变为"按钮被点击了！" |
| TC-04 | 空用户名 | boundary | 不输入用户名就登录 | 弹窗"请输入用户名！" |
| TC-06 | 正常相加 | normal | 3.5 + 2.7 | 结果 6.20 |
| TC-07 | 非数字输入 | exception | "abc" + "2" | 弹窗"请输入有效的数字！" |

### 通过标准

| 标准 | 要求 |
|------|------|
| P0 功能 | F01-F02 正常执行，无编译错误 |
| P1 功能 | F03-F04 正常执行，边界情况正确处理 |
| P2 功能 | F05 正常执行，异常输入正确处理 |
| 代码规范 | 符合驼峰命名、类名首字母大写、必要注释 |
| 界面表现 | 窗口大小适中、组件排列整齐、文字清晰可见 |

---

## 【提交要求】

### 提交文件

```
{学号}_{姓名}_实训8.zip
├── src/
│   └── com/
│       └── swingdemo/
│           └── SwingDemo.java
└── 截图/
    ├── F01_第一个窗口.png
    ├── F02_按钮与标签.png
    ├── F03_登录界面.png
    ├── F03_登录弹窗.png
    ├── F04_计数器.png
    ├── F05_计算器.png
    └── F05_错误提示.png
```

### 压缩包命名规则

`{学号}_{姓名}_实训8.zip`，示例：`202401001_张三_实训8.zip`

### 实训报告应包含

1. **基本信息：** 姓名、学号、班级、实训编号、实训日期
2. **实训目标：** 简述本实训需要掌握的技能和知识点
3. **关键代码展示：** 选取 2-3 个最有价值的代码片段（ActionListener、异常处理、计数器逻辑），附中文注释
4. **运行效果：** 粘贴 5 个 Demo 的运行截图
5. **遇到的问题及解决：** 至少记录 2 个编码过程中遇到的问题及解决方案
6. **进阶挑战完成情况：** 标注是否完成了挑战1/2/3，附上挑战代码和效果截图
7. **自我评价：** 对本实训完成情况的自我评分（优秀/良好/及格/不及格）并说明理由

---

## ⚠️ 重复 key 检查清单

| # | 检查项 | 状态 |
|:-:|--------|:----:|
| 1 | 封面信息完整 | ✅ |
| 2 | 项目背景有"时地人事" | ✅ |
| 3 | 功能结构表格+图 | ✅ |
| 4 | UML类图+职责表+关系说明 | ✅ |
| 5 | 知识点6个+，每个有语法+易错+实战关联 | ✅ (8个) |
| 6 | 实验步骤编号+名称+关键代码+用时 | ✅ |
| 7 | 测试要求3-5个代表性用例+通过标准 | ✅ (5个) |
| 8 | 提交要求文件列表清晰 | ✅ |
| 9 | ⚠️ 无重复 key 问题 | ✅ |
| 10 | 图表类型已标注（tree / uml / layers） | ✅ |
| 11 | 多代码块用 code / code2 区分 | ✅ |
| 12 | JS 语法初步验证 | ✅ |
