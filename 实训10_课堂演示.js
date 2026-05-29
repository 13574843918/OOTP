
// ============================================================
//  幻灯片数据 —— 实训10：用户信息验证与分析系统
// ============================================================
console.log('🟢 JS文件开始执行: 时间戳=' + Date.now());
try {
  window._slidesReady = false; // 标记开始执行
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '🔍 实训10：用户信息验证与分析系统',
    subtitle: '基于Java核心API的控制台综合应用',
    meta: '⏱ 240分钟 | 🎓 Java面向对象编程实训',
    tagline: '"用Java核心API，让用户信息自己验证自己"',
    badge: '📦 实训项目10',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '🎯 本次课，你将学会',
    items: [
      '✅ 用 String 类完成字符串遍历、统计和凯撒加密',
      '✅ 用 StringBuilder 高效反转字符串',
      '✅ 用 LocalDate 日期API计算年龄/星座/天数',
      '✅ 用 Random 生成随机验证码',
      '✅ 用 Math 类进行数学计算与掷骰子模拟',
      '✅ 用正则表达式验证手机号/邮箱/身份证/日期',
      '✅ 综合应用：8功能集成到控制台菜单系统'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '📖 项目背景',
    text: '🏢 2026年，"互联网+"政务服务和企业数字化转型加速推进。某创业公司正在开发在线学习平台的用户注册模块，用户需填写姓名、手机号、邮箱、身份证号、生日等信息。当前系统缺乏统一的信息验证工具，注册数据质量差，垃圾数据堆积，严重影响运营效率。',
    text2: '📉 每月有超过30%的注册数据因格式错误无法入库——手机号少一位、邮箱没有@符号、身份证号长度不对……人工审核成本居高不下。产品经理在周会上拍桌子：必须有一套自动化验证工具！',
    text3: '💻 你被分配到该创业公司技术部，作为新入职的初级Java开发工程师，需要在 240 分钟内完成一套"用户信息验证与分析系统"的命令行工具开发。技术主管特别强调：必须利用Java核心API（String、LocalDate、Math/Random、Pattern/Matcher），不依赖任何第三方库。',
    code: [
      '// 用户信息验证与分析系统 —— 8大功能菜单',
      '',
      '  📝 字符串统计分析  🔄 反转与加密  📅 日期计算器',
      '  🎲 验证码生成    🧮 数学计算    ✅ 信息验证',
      '  📊 批量处理       📈 统计报告     🚪 退出',
    ].join('\n'),
    highlight: '💪 用 Java 核心 API，打造你的第一个信息验证工具箱！'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '🛠 技术栈一览',
    table: {
      headers: ['技术', '用途', '本实训怎么用'],
      rows: [
        ['String API', '字符串操作', 'length/charAt/substring/split/matches 遍历统计与验证'],
        ['StringBuilder', '可变字符串', 'reverse() 反转 + append() 高效拼接'],
        ['LocalDate', '日期时间', 'parse/now/Period/ChronoUnit 计算年龄与星座'],
        ['Random', '随机数', 'nextInt() 生成验证码 / 掷骰子'],
        ['Math', '数学计算', 'sqrt/pow 数学运算 + printf 格式化输出'],
        ['Pattern/Matcher', '正则匹配', 'matches() 验证手机号/邮箱/身份证/日期格式']
      ]
    },
    warn: '⚠️ 核心考点：Java核心API的综合应用，8个功能协同工作'
  },
  // ====== 第5页：知识点① String遍历与字符统计 ======
  {
    title: '📖 知识点①：String遍历与字符统计',
    h3: '使用 length() 获取长度，charAt(i) 逐个遍历，Character 工具类判断类型',
    text: '核心方法：\n• text.length() — 获取字符串字符数\n• text.charAt(i) — 获取第 i 个字符\n• Character.isLetter() / isDigit() / isUpperCase() — 判断字符类型\n• text.split("\\\\s+") — 按空白分割获取单词数',
    code: 'public static void stringStats(String text) {\n    int charCount = text.length();\n    int letterCount = 0, digitCount = 0, upperCount = 0;\n    for (int i = 0; i < text.length(); i++) {\n        char ch = text.charAt(i);\n        if (Character.isLetter(ch)) {\n            letterCount++;\n            if (Character.isUpperCase(ch)) upperCount++;\n        } else if (Character.isDigit(ch)) digitCount++;\n    }\n    int wordCount = text.trim().isEmpty() ? 0\n        : text.trim().split("\\\\s+").length;\n    System.out.println("字符:"+charCount+" 字母:"+letterCount\n        + "(大写"+upperCount+") 数字:"+digitCount+" 单词:"+wordCount);\n}',
    warn: '⚠️ 易错：split("\\\\s+") 空字符串会返回 [""] 长度=1，需先判空！',
    desc: '💡 知识串联：length + charAt + Character 工具类 = 字符串分析三板斧'
  },
  // ====== 第6页：知识点② StringBuilder反转 + 凯撒加密 ======
  {
    title: '📖 知识点②：StringBuilder反转 + 凯撒加密',
    h3: 'StringBuilder.reverse() 一行反转；凯撒加密核心公式 (ch - base + shift + 26) % 26 + base',
    text: 'StringBuilder 内部维护可变 char 数组，reverse() O(n) 原地翻转\nString 不可变 → 必须借助 StringBuilder 或 char 数组手动交换',
    code: '// 反转：一行搞定\npublic static String stringReverse(String text) {\n    return new StringBuilder(text).reverse().toString();\n}\n\n// 凯撒加密：每个字母按 shift 位移\npublic static String caesarEncrypt(String text, int shift) {\n    shift = shift % 26;  // 降阶处理\n    StringBuilder sb = new StringBuilder();\n    for (int i = 0; i < text.length(); i++) {\n        char ch = text.charAt(i);\n        if (ch >= \'A\' && ch <= \'Z\')\n            sb.append((char)((ch - \'A\' + shift + 26) % 26 + \'A\'));\n        else if (ch >= \'a\' && ch <= \'z\')\n            sb.append((char)((ch - \'a\' + shift + 26) % 26 + \'a\'));\n        else sb.append(ch); // 非字母不变\n    }\n    return sb.toString();\n}',
    h4: '凯撒加密公式拆解',
    text2: '(ch - \'A\' + shift + 26) % 26 + \'A\'\n① ch - \'A\' → 映射到 0~25\n② + shift → 位移\n③ + 26 → 处理负数\n④ % 26 → 字母表循环\n⑤ + \'A\' → 映射回 ASCII',
    warn: '⚠️ Java 的 % 是"余数"（负数返回负值），必须先 +26 再 %26！',
    desc: '💡 反转 + 加密 = String 与 StringBuilder 的经典组合应用'
  },
  // ====== 第7页：知识点③ Random验证码 + Math数学工具 ======
  {
    title: '📖 知识点③：Random验证码 + Math数学工具',
    h3: 'Random.nextInt(n) 随机选取字符，Math.sqrt/pow 数学运算，桶计数掷骰子',
    text: '验证码生成思路：定义字符池 → 循环 len 次 → 每次随机取一个字符\n掷骰子思路：int[6] 桶数组 → 统计每个面出现次数 → printf 格式化百分比',
    code: '// 验证码生成\npublic static String generateCode(int len) {\n    if (len < 1) len = 4;\n    String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";\n    Random rand = new Random();\n    StringBuilder sb = new StringBuilder();\n    for (int i = 0; i < len; i++)\n        sb.append(chars.charAt(rand.nextInt(chars.length())));\n    return sb.toString();\n}\n\n// 掷骰子（桶计数 + printf）\npublic static void rollDice(int times) {\n    if (times < 1) times = 100;\n    int[] counts = new int[6];\n    Random rand = new Random();\n    for (int i = 0; i < times; i++) counts[rand.nextInt(6)]++;\n    for (int i = 0; i < 6; i++)\n        System.out.printf("%d点: %d次 (%.1f%%) ", i+1,\n            counts[i], counts[i]*100.0/times);\n}',
    warn: '⚠️ nextInt(n) 返回 0~n-1；Random 在循环外创建一次即可，不要在循环内 new Random()',
    desc: '💡 桶计数模式：用数组做计数器，下标 = 数据值，在数据统计中非常常见'
  },
  // ====== 第8页：知识点④ LocalDate日期计算 ======
  {
    title: '📖 知识点④：LocalDate日期计算',
    h3: 'LocalDate 是不可变日期类，替代 java.util.Date，线程安全',
    text: '核心API：\n• LocalDate.parse() — 将 yyyy-MM-dd 字符串解析为日期\n• LocalDate.now() — 获取当前日期\n• Period.between() — 计算日期差（返回年/月/日）\n• ChronoUnit.DAYS.between() — 计算精确天数差',
    code: '// 年龄计算 —— 一行搞定\npublic static int calculateAge(String birthday) {\n    return Period.between(\n        LocalDate.parse(birthday), LocalDate.now()).getYears();\n}\n\n// 星座判断\npublic static String getZodiac(LocalDate b) {\n    int m = b.getMonthValue(), d = b.getDayOfMonth();\n    if ((m==3&&d>=21)||(m==4&&d<=19)) return "白羊座";\n    if ((m==4&&d>=20)||(m==5&&d<=20)) return "金牛座";\n    // ... 其余星座判断\n    return "双鱼座";\n}\n\n// 距下个生日天数\npublic static long daysToNextBirthday(LocalDate birthday) {\n    LocalDate today = LocalDate.now();\n    LocalDate next = birthday.withYear(today.getYear());\n    if (!next.isAfter(today)) next = next.plusYears(1);\n    return ChronoUnit.DAYS.between(today, next);\n}',
    warn: '⚠️ LocalDate.parse() 只接受 yyyy-MM-dd 格式！其他格式抛 DateTimeParseException',
    desc: '💡 LocalDate 的 withXxx() 返回新对象（不可变），原日期对象不变'
  },
  // ====== 第9页：知识点⑤ 正则表达式验证 ======
  {
    title: '📖 知识点⑤：正则表达式验证',
    h3: 'String.matches(regex) 快速验证字符串格式，双层校验（格式+语义）',
    text: '四大正则：\n📱 手机号：^1[3-9]\\\\d{9}$ — 1开头+第二位3~9+9位数字\n📧 邮箱：   ^\\\\w+@\\\\w+(\\\\.\\\\w+)+$ — 用户名@域名.后缀\n🆔 身份证：^[1-9]\\\\d{5}(19|20)\\\\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\\\\d|3[01])\\\\d{3}[\\\\dXx]$\n📅 日期：   ^\\\\d{4}-\\\\d{2}-\\\\d{2}$ — yyyy-MM-dd 格式',
    code: '// 手机号验证 — 一行搞定\npublic static boolean validatePhone(String phone) {\n    return phone!=null && phone.matches(PHONE_REGEX);\n}\n\n// 邮箱验证\npublic static boolean validateEmail(String email) {\n    return email!=null && email.matches(EMAIL_REGEX);\n}\n\n// 日期验证 — 双层校验（格式+语义）\npublic static boolean validateDate(String date) {\n    if (date==null || !date.matches(DATE_REGEX)) return false;\n    try {\n        LocalDate.parse(date);  // 语义验证：2025-02-30 非法\n        return true;\n    } catch (Exception e) { return false; }\n}',
    warn: '⚠️ 正则只能检查"像个日期"，LocalDate.parse() 才能检查"确实是有效日期"（如2月29日只有闰年合法）',
    desc: '💡 String.matches() 内部调用 Pattern.matches()，一步到位！高频调用建议预编译 Pattern'
  },
  // ====== 第10页：知识点⑥ String.split解析 + CSV数据处理 ======
  {
    title: '📖 知识点⑥：String.split解析 + CSV数据处理',
    h3: 'split(regex) 按正则分割字符串为数组，trim() 清理空格，配合验证方法完成数据解析',
    text: 'CSV 数据格式：姓名,电话,邮箱,生日\n处理流程：判空 → split(",") 分割 → trim() 清理 → 验证 → 统计',
    code: 'public static void parseUserData(String dataLine) {\n    // 第一步：判空\n    if (dataLine==null || dataLine.trim().isEmpty()) {\n        System.out.println("数据行为空"); return;\n    }\n    // 第二步：分割\n    String[] p = dataLine.split(",");\n    if (p.length < 4) {\n        System.out.println("需要4个字段：姓名,电话,邮箱,生日");\n        return;\n    }\n    // 第三步：提取并清理\n    String name = p[0].trim();\n    String phone = p[1].trim();\n    String email = p[2].trim();\n    String birthday = p[3].trim();\n    // 第四步：验证并统计\n    totalProcessed++;\n    if (validatePhone(phone)) validPhoneCount++;\n    if (validateEmail(email)) validEmailCount++;\n    System.out.println("姓名:"+name+" 电话:"+phone\n        + (validatePhone(phone)?" ✅":" ❌")\n        + " 邮箱:"+email\n        + (validateEmail(email)?" ✅":" ❌")\n        + " 生日:"+birthday);\n}',
    warn: '⚠️ split() 参数是正则！按 "." 分割需转义为 "\\\\."；CSV 中逗号前后可能有空格，必须 trim()',
    desc: '💡 F07 → F08 数据流通：parseUserData() 累加计数器 → generateReport() 读取并输出汇总'
  },
  // ====== 第11页：功能结构（树形图） ======
  {
    title: '📋 系统功能结构',
    text: '整个系统围绕 8 个核心功能展开，覆盖四大 API 领域：',
    diagram: 'tree',
    treeData: {
      name: '🔍 用户信息验证与分析系统',
      children: [
        { name: '📝 字符串分析', desc: '遍历/统计/反转/加密', priority: 'high' },
        { name: '📅 日期计算', desc: '年龄/星座/距生日天数', priority: 'high' },
        { name: '🎲 验证码与数学', desc: '随机码/平方根/掷骰子', priority: 'mid' },
        { name: '✅ 正则验证', desc: '手机/邮箱/身份证/日期', priority: 'high' },
        { name: '📊 批量处理', desc: 'CSV解析/统计报告', priority: 'mid' }
      ]
    },
    features: [
      { name: '① 📝 字符串统计分析', desc: 'length + charAt + Character 工具类遍历，统计字符/字母/数字/单词数', priority: 'high', module: '字符串' },
      { name: '② 🔄 字符串反转与加密', desc: 'StringBuilder.reverse() 反转 + 凯撒加密（位移公式处理字母循环）', priority: 'high', module: '字符串' },
      { name: '③ 📅 日期计算器', desc: 'LocalDate.parse + Period.between 计算年龄；星座范围判断；ChronoUnit 计算距下个生日天数', priority: 'high', module: '日期' },
      { name: '④ 🎲 随机验证码生成', desc: '字符池 + Random.nextInt() 循环选取，可指定位数', priority: 'mid', module: '数学工具' },
      { name: '⑤ 🧮 数学计算工具', desc: 'Math.sqrt/pow + 骰子模拟（int[6]桶计数 + printf 格式化）', priority: 'mid', module: '数学工具' },
      { name: '⑥ ✅ 用户信息验证', desc: '4个正则常量 + String.matches() + 日期双层校验（格式+语义）', priority: 'high', module: '正则验证' },
      { name: '⑦ 📊 批量数据解析', desc: 'split(",") 分割CSV行 → trim() 清理 → 调用验证方法 → 静态计数器统计', priority: 'mid', module: '批量处理' },
      { name: '⑧ 📈 统计报告', desc: 'printf 格式化输出总人数/有效数/百分比', priority: 'mid', module: '批量处理' }
    ],
    highlight: '💡 P0功能（红色）必须完成，P1功能（黄色）为完整加分项'
  },
  // ====== 第12页：类设计（上）— UML类图 ======
  {
    title: '📐 类设计（上）— UML 类图',
    diagram: 'uml',
    umlData: {
      classes: [
        { name: 'UserInfoUtil', type: 'business',
          fields: [
            { sig: '+static final String PHONE_REGEX', note: '手机号正则' },
            { sig: '+static final String EMAIL_REGEX', note: '邮箱正则' },
            { sig: '+static final String IDCARD_REGEX', note: '身份证正则' },
            { sig: '+static final String DATE_REGEX', note: '日期正则' },
            { sig: '-static int totalProcessed', note: '总处理人数' },
            { sig: '-static int validPhoneCount', note: '有效手机数' },
            { sig: '-static int validEmailCount', note: '有效邮箱数' }
          ],
          methods: [
            { sig: '+stringStats(String) void', note: '字符统计' },
            { sig: '+stringReverse(String) String', note: '反转字符串' },
            { sig: '+caesarEncrypt(String,int) String', note: '凯撒加密' },
            { sig: '+calculateAge(String) int', note: '计算年龄' },
            { sig: '+getZodiac(LocalDate) String', note: '星座判断' },
            { sig: '+daysToNextBirthday(LocalDate) long', note: '距生日天数' },
            { sig: '+generateCode(int) String', note: '验证码生成' },
            { sig: '+calcSquareRoot(double) double', note: '平方根' },
            { sig: '+calcPower(double,double) double', note: '幂运算' },
            { sig: '+rollDice(int) void', note: '掷骰子' },
            { sig: '+validatePhone(String) boolean', note: '验证手机号' },
            { sig: '+validateEmail(String) boolean', note: '验证邮箱' },
            { sig: '+validateIdCard(String) boolean', note: '验证身份证' },
            { sig: '+validateDate(String) boolean', note: '验证日期' },
            { sig: '+parseUserData(String) void', note: '解析CSV数据' },
            { sig: '+generateReport() void', note: '统计报告' }
          ]
        },
        { name: 'TestSystem', type: 'client',
          fields: [
            { sig: '-Scanner sc', note: '键盘输入' }
          ],
          methods: [
            { sig: '+main(String[]) void', note: '程序入口' },
            { sig: '+handleF02(Scanner) void', note: '反转/加密菜单' },
            { sig: '+handleF03(Scanner) void', note: '日期计算菜单' },
            { sig: '+handleF04(Scanner) void', note: '验证码菜单' },
            { sig: '+handleF05(Scanner) void', note: '数学计算菜单' },
            { sig: '+handleF06(Scanner) void', note: '验证菜单' },
            { sig: '+handleF07(Scanner) void', note: '批量解析菜单' },
            { sig: '+handleF08() void', note: '统计报告' }
          ]
        }
      ],
      calls: [
        { from: 'handleF02()', to: 'stringReverse()', desc: '反转字符串' },
        { from: 'handleF02()', to: 'caesarEncrypt()', desc: '凯撒加密' },
        { from: 'handleF03()', to: 'calculateAge()', desc: '计算年龄' },
        { from: 'handleF03()', to: 'getZodiac()', desc: '星座判断' },
        { from: 'handleF03()', to: 'daysToNextBirthday()', desc: '距生日天数' },
        { from: 'handleF04()', to: 'generateCode()', desc: '验证码' },
        { from: 'handleF05()', to: 'calcSquareRoot()', desc: '平方根' },
        { from: 'handleF05()', to: 'calcPower()', desc: '幂运算' },
        { from: 'handleF05()', to: 'rollDice()', desc: '掷骰子' },
        { from: 'handleF06()', to: 'validatePhone()', desc: '手机号验证' },
        { from: 'handleF06()', to: 'validateEmail()', desc: '邮箱验证' },
        { from: 'handleF06()', to: 'validateIdCard()', desc: '身份证验证' },
        { from: 'handleF06()', to: 'validateDate()', desc: '日期验证' },
        { from: 'handleF07()', to: 'parseUserData()', desc: 'CSV解析' },
        { from: 'handleF08()', to: 'generateReport()', desc: '统计报告' },
        { from: 'TestSystem', to: 'UserInfoUtil', desc: '静态调用' }
      ]
    },
    desc: 'UserInfoUtil 全部 public static 方法 → TestSystem 通过 类名.方法名() 静态调用'
  },
  // ====== 第13页：类设计（下）— 职责说明 ======
  {
    title: '📐 类设计（下）— 职责说明',
    table: {
      headers: ['类名', '层次', '职责', '关键成员'],
      rows: [
        ['UserInfoUtil', '工具层', '封装全部API工具方法，供外部静态调用', '16个 public static 方法 + 4个正则常量 + 3个静态计数器'],
        ['TestSystem', '控制层', '主菜单交互、输入验证、功能分发', 'Scanner + while(true) + switch + 8个handle方法'],
        ['JDK标准库', '底层', '提供 String/LocalDate/Random/Math/Matcher 等核心API', 'java.time / java.util / java.util.regex 等内置包']
      ]
    },
    highlight: '💡 UserInfoUtil 所有方法都是 public static，无需实例化直接调用'
  },
  // ====== 第14页：实验步骤总览 ======
  {
    title: '📋 实验步骤总览',
    h3: '9 个步骤，240 分钟完成全流程编码与测试',
    steps: [
      { title: '创建项目', desc: 'IDEA → New Project → ApiTools_实训10 → 包 com.apitools', time: '5min' },
      { title: '类框架+常量', desc: '导入四大类、4个正则常量、3个静态计数器、16个方法空壳', time: '15min' },
      { title: 'F01+F02 String', desc: 'stringStats / stringReverse / caesarEncrypt 三大方法', time: '30min' },
      { title: 'F03 日期计算', desc: 'calculateAge + getZodiac + daysToNextBirthday 三件套', time: '30min' },
      { title: 'F04+F05 验证码+数学', desc: 'generateCode + calcSquareRoot + calcPower + rollDice', time: '20min' },
      { title: 'F06 正则验证', desc: 'validatePhone/Email/IdCard/Date 四个验证方法', time: '20min' },
      { title: 'F07+F08 解析+报告', desc: 'parseUserData CSV解析 + generateReport 汇总统计', time: '20min' },
      { title: 'TestSystem菜单', desc: 'while(true) + switch + 8个handle方法 + try-catch容错', time: '20min' },
      { title: '运行验证', desc: '对照测试用例逐项验证，确保所有功能正常', time: '10min' }
    ]
  },
  // ====== 第15页：编码步骤① — 创建项目 + 类框架 ======
  {
    title: '💻 编码步骤①：创建项目 + UserInfoUtil 框架',
    h3: '步骤1-2：项目创建 + 类框架搭建（20min）',
    text: '包结构：com.apitools 下放 UserInfoUtil.java + TestSystem.java\n导入：java.time.LocalDate / Period / ChronoUnit / Random\n常量：4个正则表达式（手机号/邮箱/身份证/日期）\n计数器：3个 private static 变量 (totalProcessed/validPhoneCount/validEmailCount)\n空壳：先声明16个方法空壳，确保后续编译通过',
    code: 'package com.apitools;\n\nimport java.time.LocalDate;\nimport java.time.Period;\nimport java.time.temporal.ChronoUnit;\nimport java.util.Random;\n\npublic class UserInfoUtil {\n    // 4个正则常量\n    public static final String PHONE_REGEX = "^1[3-9]\\\\d{9}$";\n    public static final String EMAIL_REGEX = "^\\\\w+@\\\\w+(\\\\.\\\\w+)+$";\n    public static final String IDCARD_REGEX = "^[1-9]\\\\d{5}(19|20)\\\\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\\\\d|3[01])\\\\d{3}[\\\\dXx]$";\n    public static final String DATE_REGEX = "^\\\\d{4}-\\\\d{2}-\\\\d{2}$";\n\n    // 3个静态计数器\n    private static int totalProcessed = 0;\n    private static int validPhoneCount = 0;\n    private static int validEmailCount = 0;\n\n    // 16个方法空壳（步骤3~7填充）\n    public static void stringStats(String text) { }\n    public static String stringReverse(String text) { return ""; }\n    public static String caesarEncrypt(String text, int shift) { return ""; }\n    // ... 其余方法略\n}',
    warn: '⚠️ 包名必须是 com.apitools！常量和方法签名必须与教案一致',
    desc: '💡 先搭框架再填实现——空壳方法确保 TestSystem 能提前编译通过'
  },
  // ====== 第16页：编码步骤② — F01~F05 核心方法 ======
  {
    title: '💻 编码步骤②：F01~F05 核心方法实现',
    h3: '步骤3-5：实现 5 个核心功能方法（80min）',
    text: 'F01 stringStats()：length + for循环 + Character工具类 + split统计单词\nF02 stringReverse()：new StringBuilder(text).reverse().toString() 一行搞定\nF02 caesarEncrypt()：凯撒核心公式 (ch - base + shift + 26) % 26 + base\nF03 calculateAge()：Period.between + getYears()\nF03 getZodiac()：月日范围判断 12星座\nF04 generateCode()：字符池 + Random.nextInt() 循环\nF05 rollDice()：int[6]桶计数 + printf 格式化',
    code: '// F01 字符串统计\npublic static void stringStats(String text) {\n    int charCount = text.length(), letterCount = 0, digitCount = 0, upperCount = 0;\n    for (int i = 0; i < text.length(); i++) {\n        char ch = text.charAt(i);\n        if (Character.isLetter(ch)) {\n            letterCount++;\n            if (Character.isUpperCase(ch)) upperCount++;\n        } else if (Character.isDigit(ch)) digitCount++;\n    }\n    int wordCount = text.trim().isEmpty() ? 0 : text.trim().split("\\\\s+").length;\n    System.out.println("字符:"+charCount+" 字母:"+letterCount+"(大写"+upperCount+") 数字:"+digitCount+" 单词:"+wordCount);\n}\n\n// F02 反转（一行）\npublic static String stringReverse(String text) {\n    return new StringBuilder(text).reverse().toString();\n}\n\n// F03 年龄（一行）\npublic static int calculateAge(String birthday) {\n    return Period.between(LocalDate.parse(birthday), LocalDate.now()).getYears();\n}\n\n// F04 验证码\npublic static String generateCode(int len) {\n    if (len < 1) len = 4;\n    String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";\n    Random rand = new Random();\n    StringBuilder sb = new StringBuilder();\n    for (int i = 0; i < len; i++)\n        sb.append(chars.charAt(rand.nextInt(chars.length())));\n    return sb.toString();\n}',
    warn: '⚠️ split("\\\\s+") 空字符串处理 + 凯撒加密 +26 再 %26 + LocalDate.parse() 格式',
    desc: '💡 每写完一个方法就用 main 测试一下，不要等全写完再调试'
  },
  // ====== 第17页：编码步骤③ — F06~F08 + TestSystem ======
  {
    title: '💻 编码步骤③：F06~F08 正则验证 + TestSystem 菜单',
    h3: '步骤6-8：正则验证 + CSV解析 + TestSystem 菜单（60min）',
    text: 'F06 正则验证：4个 validate 方法，phone.matches(PHONE_REGEX) 一行一个\nF07 parseUserData()：split(",") 分割 → trim() → 调用验证 → 静态计数器\nF08 generateReport()：printf 输出汇总统计\nTestSystem：while(true) + switch + Scanner.nextLine() + try-catch',
    code: '// F06 验证 — 一行一个\npublic static boolean validatePhone(String phone) {\n    return phone!=null && phone.matches(PHONE_REGEX);\n}\npublic static boolean validateEmail(String email) {\n    return email!=null && email.matches(EMAIL_REGEX);\n}\n\n// F08 报告\npublic static void generateReport() {\n    System.out.println("\\n📈 综合统计：共处理 " + totalProcessed + " 人");\n    if (totalProcessed > 0) {\n        System.out.printf("手机号有效: %d/%d (%.1f%%)%n",\n            validPhoneCount, totalProcessed,\n            validPhoneCount*100.0/totalProcessed);\n        System.out.printf("邮箱有效: %d/%d (%.1f%%)%n",\n            validEmailCount, totalProcessed,\n            validEmailCount*100.0/totalProcessed);\n    }\n}\n\n// TestSystem 菜单片段\npublic static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    while (true) {\n        System.out.println("\\n1.📝统计 2.🔄反转/加密 3.📅日期");\n        System.out.println("4.🎲验证码 5.🧮数学 6.✅验证");\n        System.out.println("7.📊批量 8.📈报告 0.🚪退出");\n        int c;\n        try { c = Integer.parseInt(sc.nextLine().trim()); }\n        catch (Exception e) { continue; }\n        switch (c) {\n            case 1: UserInfoUtil.stringStats(sc.nextLine()); break;\n            case 2: handleF02(sc); break;\n            // ...\n        }\n    }\n}',
    warn: '⚠️ Scanner 用 nextLine() 而非 nextInt()，避免换行符消费问题',
    desc: '💡 F07→F08 数据流：parseUserData() 写计数器 → generateReport() 读计数器，static 变量共享'
  },
  // ====== 第18页：测试要求 ======
  {
    title: '🧪 测试要求',
    table: {
      headers: ['用例ID', '功能', '操作', '预期结果'],
      rows: [
        ['TC-01', 'F01字符串统计', 'Hello Java 2026!', '字符16 字母8 数字4 单词3'],
        ['TC-02', 'F01空字符串', '直接回车', '所有统计结果为0'],
        ['TC-03', 'F02反转', 'Hello → 反转', 'olleH'],
        ['TC-04', 'F02凯撒加密', 'Java编程 shift=3', 'Mdyd编程（中文不变）'],
        ['TC-05', 'F03日期计算', '2000-05-20', '年龄/星座/距生日天数'],
        ['TC-06', 'F03未来日期', '2099-01-01', '❌ 生日不能在未来！'],
        ['TC-07', 'F04验证码', '6', '6位大写字母+数字'],
        ['TC-08', 'F05平方根', '9', '√9.0 = 3.0'],
        ['TC-09', 'F06手机号有效', '13812345678', '✅ 有效'],
        ['TC-10', 'F06手机号无效', '1381234567（缺1位）', '❌ 无效'],
        ['TC-11', 'F06邮箱有效', 'zhangsan@qq.com', '✅ 有效'],
        ['TC-12', 'F06邮箱无效', 'zhangsanqq.com', '❌ 无效'],
        ['TC-13', 'F07批量解析', '张三,13812345678,a@b.com,2000-05-20', '显示4个字段+验证标记']
      ]
    },
    highlight: '✅ 通过标准：所有用例输出一致 + 程序不崩溃 + 异常输入友好提示'
  },
  // ====== 第19页：提交要求 ======
  {
    title: '📝 提交要求 + 进阶挑战',
    items: [
      '📅 截止时间: 当天 23:59',
      '📁 提交格式: 学号_姓名_实训10.docx 或 .pdf',
      '📄 提交内容: 仅提交实训报告（不用提交源码文件）',
      '',
      '📋 报告应包含:',
      '  ① 项目概述与需求分析',
      '  ② 类设计与UML类图',
      '  ③ 核心代码片段(stringStats/caesarEncrypt/calculateAge/validatePhone)',
      '  ④ 运行结果验证(至少3个功能运行截图)',
      '  ⑤ 正则验证结果截图(F06四种验证截图)',
      '  ⑥ 实训总结与心得体会(四大API的理解)',
      '',
      '🏆 进阶挑战(选做,每完成一个加分):',
      '  🔥 挑战1(⭐): 增强验证码(纯数字/大小写+数字/全字符四种模式)',
      '  🔥 挑战2(⭐⭐): 密码强度检测(弱/中/强三级-正则判断)',
      '  🔥 挑战3(⭐⭐⭐): CSV文件读写(导出/导入持久化)'
    ],
    highlight: '💡 进阶挑战选做,每完成一个加5分'
  }
];

// ============================================================
//  逐字稿（配音文案）—— 按技能3质量标准编写
// ============================================================
var slideScripts = [
  // ====== 第1页：封面 ======
  '同学们好，今天我们来做实训十——用户信息验证与分析系统。大家想想，你在网站上注册账号的时候，填写的手机号、邮箱、身份证号，系统到底是怎么判断这些信息是合法的呢？答案就是Java核心API。好的，我们先来看看今天要学什么。',

  // ====== 第2页：课程目标 ======
  '今天一共有七个目标，我把它分成三组来看。第一组：字符串相关的三个技能——用String做遍历统计、用StringBuilder做反转、用凯撒加密做加密。第二组：数据处理的两个技能——用LocalDate计算年龄星座、用正则表达式验证格式。第三组：工具类的两个技能——用Random生成验证码、用Math做数学计算。最后把这八个功能集成到一个菜单系统里。听起来不少吧？别着急，我们一个一个来掌握。先看看为什么要做这个项目。',

  // ====== 第3页：项目背景 ======
  '想象一下，你在上班第一天，主管丢给你一个任务：公司新上线的学习平台，用户注册数据一团糟——手机号少一位、邮箱没有@符号、身份证号不对，每个月超过30%的数据没法入库。产品经理在周会上拍了桌子：必须给我做一套自动化验证工具！你是不是有点紧张？没关系，这样的场景在实际工作中太常见了。你的任务就是用Java核心API，在240分钟内完成这套工具。技术主管说了：只能用Java自带的类库，不许用第三方工具。听起来有挑战性，对吧？我们来看看要用到哪些技术。',

  // ====== 第4页：技术栈一览 ======
  '要做这个项目，我们需要用到六项技术。我把它们分成三组来记：第一组是字符串双雄——String和StringBuilder，一个管不可变的文本，一个管高效拼接和反转。第二组是数据处理三件套——LocalDate处理日期、Random生成随机数、Math做数学计算。第三组是正则表达式，专门做格式验证。就像一套工具箱，每个工具都有自己的用途。我们先从第一个知识点开始：String的遍历和字符统计。',

  // ====== 第5页：知识点① String遍历与字符统计 ======
  '好，第一个知识点：String遍历与字符统计。假设给你一个字符串"Hello Java 2026!"，你怎么知道里面有多少个字母、多少个数字、多少个单词？我们的三板斧就是：length获取总长度、charAt逐个取字符、Character工具类判断类型。先用length拿到总长度，再用for循环配合charAt遍历每个字符，然后用isLetter、isDigit来判断。最后用split按空格分割来统计单词数。注意，有的同学可能会觉得split很简单，但恰恰是这个地方容易栽跟头——对空字符串调用split会返回一个包含空字符串的数组，长度是1而不是0。所以一定要先判空再分割。好，接下来我们看StringBuilder的反转和凯撒加密。',

  // ====== 第6页：知识点② StringBuilder反转 + 凯撒加密 ======
  '第二个知识点：StringBuilder反转和凯撒加密。先说反转，如果要把"Hello"变成"olleH"，最直接的办法就是像把一本书倒过来看一样——StringBuilder的reverse方法一行搞定。String是不可变的，就像一本订死的书，要倒着看就得用StringBuilder。好，再说凯撒加密。古罗马时期，凯撒大帝用了一种简单的加密方法：每个字母向后移动固定的位数。比如A变成D、B变成E，这就是位移量为3的凯撒密码。核心公式是：(ch - base + shift + 26) % 26 + base。我知道大家看到这个公式可能会懵，没关系，我们拆开看：第一步ch减去base把字母映射到0到25，第二步加上位移量，第三步加26是为了处理负数——因为Java的百分号是余数，负数取余还是负数，第四步取模26保证在字母表内循环，最后再加回base还原成字母。理解了每一步，这个公式就很好记了。接下来我们看Random验证码和Math数学工具。',

  // ====== 第7页：知识点③ Random验证码 + Math数学工具 ======
  '大家有没有好奇过，网站上的验证码到底是怎么生成的？其实原理很简单：先定义一个字符池，比如大写字母加数字，然后用Random的nextInt方法随机选取一个字符，循环指定次数就得到验证码，就像在抽奖箱里抓阄一样。好，掷骰子统计用的是桶计数模式——定义一个int[6]数组当计数器，掷到哪个面就对应加一，最后用printf打印百分比。这个桶计数模式面试高频，大家一定要掌握。好，学完Random和Math，接下来看一个更实用的API——LocalDate。',

  // ====== 第8页：知识点④ LocalDate日期计算 ======
  '说到日期，以前学Java时用的java.util.Date设计上有很多问题，比如不是线程安全、月份从0开始算。Java 8推出了全新的LocalDate API，用起来方便太多了。比如你朋友生日是2月29号，只有闰年才有这一天，用老API很难处理，但LocalDate的parse方法会自动校验日期是否有效。不过要注意：parse只接受yyyy-MM-dd这一种格式，传其他格式会直接抛异常，很多同学第一次用就在这里卡住了，记住这个限制就好。好，学完日期，接下来我们看一个功能强大的工具——正则表达式。',

  // ====== 第9页：知识点⑤ 正则表达式验证 ======
  '正则表达式听起来很复杂，其实就是一个描述字符串模式的模板，就像填空题的模板一样，告诉你什么位置该填什么内容。比如手机号的正则是^1[3-9]\\d{9}$，意思是1开头、第二位3到9、后面跟9位数字。用String的matches方法一行就能验证。但特别提醒：正则只能检查格式，不能检查语义。比如2025-02-30符合日期格式，但2月30号根本不存在。所以要双层校验：先用正则检查格式，再用LocalDate.parse检查语义，两层都通过才算有效。好，学会正则之后，我们来看一个综合应用场景——CSV数据处理。',

  // ====== 第10页：知识点⑥ String.split解析 + CSV数据处理 ======
  'CSV数据长什么样？我举个例子："张三,13812345678,zhangsan@qq.com,2000-05-20"——一行就包含姓名、电话、邮箱、生日四个字段。怎么解析呢？就像做菜一样按步骤来：第一步判空，空数据直接跳过；第二步用split按逗号分割成数组；第三步用trim清理两边多余空格；第四步调用之前写的验证方法，同时累加静态计数器；最后第五步输出验证结果。静态变量就像公共白板，多个方法可以往上面写数据也能读数据，这是面试经常问到的一个点。好，学完所有知识点，我们拉高视角看看系统全貌。',

  // ====== 第11页：功能结构（树形图） ======
  '之前我们是一个知识点一个知识点地学，现在拉高视角看全貌。把整个系统想象成一幅地图，各个知识点就是地图上的地标。系统分为五大模块：字符串分析、日期计算、验证码与数学、正则验证、批量处理。其中字符串分析和日期计算是P0优先级，必须优先完成。验证码与数学是P1优先级，属于加分项。每个模块下面还有细分功能。用树形结构梳理功能，是系统设计的基本功。好，看完全貌，接下来我们看看类的设计。',

  // ====== 第12页：类设计（上）— UML类图 ======
  'UML类图就像建筑的蓝图，在动手写代码之前先把结构设计清楚。整个系统有两个核心类：UserInfoUtil是工具类，封装了16个public static方法、4个正则常量和3个静态计数器。TestSystem是控制类，负责菜单交互和功能分发。注意，UserInfoUtil所有方法都是static的，意味着TestSystem可以直接通过类名点方法名调用，不需要创建对象。这就像公共工具箱和个人工具箱的区别——static方法属于公共工具箱，谁都能直接用。这个UML类图要出现在你们的实训报告里，大家一定要理解透彻。好，接下来我们详细看看每个类的具体职责。',

  // ====== 第13页：类设计（下）— 职责说明 ======
  '好，来看这个职责表。表格虽然信息量大，但我们抓三个关键词就够了：工具类、控制类、底层库。UserInfoUtil是工具类——负责把每个API方法写好，做好了供别人调用。TestSystem是控制类——负责菜单交互，就像饭店的传菜员，把客人的需求传到后厨，再把成品端回来。JDK底层库就是后厨的食材和厨具。这里表格里标红了一句话，我念给大家听：UserInfoUtil所有方法都是public static，无需实例化直接调用。这句话是今天的核心考点之一。来，我问大家一个问题：什么时候该用static？记住一个判断标准——如果这个方法不依赖于某个具体对象的属性，就应该设计成static。好，理论学完了，我们进入实战环节，看看具体的实验步骤。',

  // ====== 第14页：实验步骤总览 ======
  '好，理论知识告一段落。接下来我们看看实验步骤。总共9个步骤，240分钟的节奏。我念一遍，你们心里有个谱：第1步创建项目5分钟，第2步搭类框架和常量15分钟。第3步F01和F02字符串处理，30分钟。第4步F03日期计算，30分钟。第5步F04和F05验证码加数学计算，20分钟。第6步F06正则验证，20分钟。第7步F07和F08批量解析加统计报告，20分钟。第8步写TestSystem菜单，20分钟。最后第9步运行验证，10分钟。来，我给大家一条血的教训：千万不要等所有方法写完了再统一调试！每写完一个方法，花30秒跑一下，确认对了再继续。不然到最后一锅粥，你都不知道从哪里下手。好，我们开始编码第一步。',

  // ====== 第15页：编码步骤① — 创建项目 + 类框架 ======
  '打开IDEA，新建项目，包名com.apitools，一个字母都不能错——错了后面全白费。好，第一步导入类：LocalDate、Period、ChronoUnit、Random，这几个是今天的主角。第二步定义4个正则常量，手机、邮箱、身份证、日期，每个常量名要大写加下划线，这是常量的命名规范。第三步声明3个private static的计数器，记住要加static，不然多个方法之间共享不了。最关键的是第四步——搭16个方法的空壳。什么意思呢？就是先写好方法签名和return语句，方法体留空，保证能编译通过。我见过太多同学上来就写具体逻辑，写到一半发现少了个参数，回去改所有调用处，烦不烦？先搭框架，再填内容，这是专业工程师的习惯。',

  // ====== 第16页：编码步骤② — F01~F05 核心方法 ======
  '第二步，实现F01到F05，五个方法，五个不同的API，一个一个来。F01字符串统计，记住那个公式：length拿总数，charAt配合for循环逐个判断，Character工具类做类型判定。F02反转要说三遍：new StringBuilder(text).reverse().toString()——就这一行，背下来。F02的凯撒加密，那个公式我再强调一遍： (ch - base + shift + 26) % 26 + base，加26再取模，千万不能少。F03日期计算，Period.between一行拿年龄，星座用if-else区间判断，写的时候注意边界值——3月21日到底是双鱼还是白羊？查清楚再写。F04验证码，字符池加循环加Random，三步搞定。F05掷骰子，桶计数模式，记住这是算法题里的常客。来，我给大家一个建议：每写完一个方法，main方法里加三行测试代码。比如F01写完了，传"Hello Java 2026!"进去，看一眼输出对不对。对，就过；不对，马上修。',

  // ====== 第17页：编码步骤③ — F06~F08 + TestSystem ======
  '好，第三步，实现F06到F08，再加TestSystem菜单。F06的四个验证方法，大家可以松一口气——每个方法就一行代码，调String的matches方法传一个正则常量。一行一个，不能再简单了。但F07的parseUserData才是真正的综合大考——它要把split分割、trim清理、验证方法调用、静态计数器累加，全部串在一起。就像一个流水线，每个环节各司其职。我特别提醒一下：这里要注意数据流的方向——F07往静态计数器里写数据，F08从计数器里读数据，读写分离但通过static共享。很多同学把读写混在一起，代码就乱了。好，最后是TestSystem菜单。记住这个口诀：while true做循环，switch做分支，nextLine读输入，小心那个换行符！',
  // 讲到这里我想起来一个经典bug我读书时也犯过：如果你用了nextInt读选项，它不会吃掉后面的换行符，下一轮nextLine就会直接读到空字符串。解决方案就是——全部用nextLine，拿到字符串再解析成整数。好，掌握这个细节，你就避开了80%初学者会踩的坑。',

  // ====== 第18页：测试要求 ======
  '好，整个系统跑起来了。现在到了最磨人的环节——测试。一共13个测试用例，覆盖了所有功能。我挑几个重点说说：TC-01，输入"Hello Java 2026!"，预期输出字符16、字母8、数字4、单词3。大家注意，这个3个单词是怎么来的？Hello、Java、2026——2026算不算单词？算！因为split按空白分割，不管你是字母还是数字，只要被空格隔开就算一个。好，TC-02直接回车，所有统计应该是0，因为判空了。TC-13是批量解析的综合性测试，要验证所有验证方法联动是否正确。来，给大家一个自检清单：所有用例输出一致了吗？程序被异常输入搞崩溃了吗？异常输入有友好提示吗？三个都满足了，恭喜你通过了。',

  // ====== 第19页：提交要求 + 进阶挑战 ======
  '好，来到最后一页。先说明提交要求：截止时间是当天23点59分，提交格式是学号_姓名_实训10的Word或PDF文档。注意是实训报告，不是源码文件。报告包含六个部分：项目概述与需求分析、类设计与UML类图、核心代码片段、运行结果验证、正则验证结果截图、实训总结。来，我再说一下UML类图——这个很多人不会画，但它是报告里最值分的部分。你们可以参考幻灯片12页那个类图，画出UserInfoUtil和TestSystem的关系，连线标注方法调用。好，最后是三个进阶挑战，每个加5分。挑战一：增强验证码支持四种模式。挑战二：密码强度检测分弱中强三级。挑战三：CSV读写持久化。学有余力的同学一定要试试。好，实训十的内容就全部讲完了。这一节课我们学了很多东西：String遍历、StringBuilder反转、凯撒加密、日期计算、验证码生成、正则验证、CSV解析——七个知识点，一个系统。大家回去好好消化，有问题随时来问我。同学们辛苦了，下课！'
];

// ============================================================
//  渲染引擎
// ============================================================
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
          'UserInfoUtil':1,'TestSystem':1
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
  // 如果类名包含特殊字符（括号、点、连字符等），用反引号包裹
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
  var errEl = slide.querySelector('.mermaid-error');
  if (!errEl) return;
  errEl.style.display = 'block';
  errEl.textContent = '⚠️ ' + msg;
}

function enableMermaidPanZoom(container) {
  var mermaidEl = container.closest('.mermaid-container') ? container : container.parentElement;
  if (mermaidEl.classList.contains('mermaid')) mermaidEl = mermaidEl.parentElement;
  var target = container;
  var containerEl = mermaidEl;
  var scale = 1, translateX = 0, translateY = 0;
  var isDragging = false, startX, startY;

  function autoFit() {
    var svg = target.querySelector('svg');
    if (!svg) return;
    var cw = containerEl.clientWidth, ch = containerEl.clientHeight;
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

  requestAnimationFrame(function() { requestAnimationFrame(autoFit); });

  containerEl.addEventListener('wheel', function(e) {
    e.preventDefault();
    var rect = containerEl.getBoundingClientRect();
    var mx = e.clientX - rect.left, my = e.clientY - rect.top;
    var oldScale = scale;
    var delta = e.deltaY > 0 ? -0.1 : 0.1;
    scale = Math.max(0.3, Math.min(3, scale + delta));
    var scaleRatio = scale / oldScale;
    translateX = mx - (mx - translateX) * scaleRatio;
    translateY = my - (my - translateY) * scaleRatio;
    target.style.transform = 'translate(' + translateX + 'px,' + translateY + 'px) scale(' + scale + ')';
  }, { passive: false });

  containerEl.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    isDragging = true; startX = e.clientX - translateX; startY = e.clientY - translateY;
    containerEl.style.cursor = 'grabbing';
  });
  document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    translateX = e.clientX - startX; translateY = e.clientY - startY;
    target.style.transform = 'translate(' + translateX + 'px,' + translateY + 'px) scale(' + scale + ')';
  });
  document.addEventListener('mouseup', function() { isDragging = false; containerEl.style.cursor = 'grab'; });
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

  // items (目标/提交)
  if (s.items) {
    body += '<ul>';
    s.items.forEach(function(item) {
      if (item === '') body += '<br>';
      else body += '<li>' + escapeHtml(item).replace(/\n/g, '<br>') + '</li>';
    });
    body += '</ul>';
  }

  // text/text2/text3/text4/text5
  if (s.text) body += '<p>' + escapeHtml(s.text).replace(/\n/g, '<br>') + '</p>';
  if (s.text2) body += '<p>' + escapeHtml(s.text2).replace(/\n/g, '<br>') + '</p>';
  if (s.text3) body += '<p>' + escapeHtml(s.text3).replace(/\n/g, '<br>') + '</p>';
  if (s.text4) body += '<p>' + escapeHtml(s.text4).replace(/\n/g, '<br>') + '</p>';
  if (s.text5) body += '<p>' + escapeHtml(s.text5).replace(/\n/g, '<br>') + '</p>';

  // h3/h4
  if (s.h3) body += '<h3>' + escapeHtml(s.h3).replace(/\n/g, '<br>') + '</h3>';
  if (s.h4) body += '<h4>' + escapeHtml(s.h4).replace(/\n/g, '<br>') + '</h4>';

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
//  音频播放 & 字幕同步引擎（基于 HTML5 timeupdate 事件）
// ============================================================
var audioEl = null;
var subtitles = [];
var subIdx = -1;          // 当前字幕索引
var isPlaying = false;
var currentSpeed = 1.0;

/** 刷新字幕显示：根据 audioEl.currentTime 找到对应字幕并更新 DOM */
function updateSubtitles() {
  if (!audioEl || !subtitles || subtitles.length === 0) return;
  var ct = audioEl.currentTime;
  // 二分查找当前时间对应的字幕（字幕按 start 升序排列）
  var lo = 0, hi = subtitles.length - 1, found = -1;
  while (lo <= hi) {
    var mid = (lo + hi) >> 1;
    if (subtitles[mid].start <= ct) { found = mid; lo = mid + 1; }
    else { hi = mid - 1; }
  }
  if (found === subIdx) return;  // 没变，跳过 DOM 操作
  subIdx = found;
  var display = document.getElementById('subtitle-text');
  if (!display) return;
  if (found >= 0) {
    var sub = subtitles[found];
    if (!sub || !sub.lines || sub.lines.length === 0) { display.innerHTML = ''; return; }
    display.innerHTML = sub.lines.map(function(l) {
      return '<span class="sub-line">' + l + '</span>';
    }).join('');
    // 确保字幕容器可见
    var container = display.closest('.subtitle-container');
    if (container) container.classList.add('visible');
  } else {
    display.innerHTML = '';
  }
}

/** 加载指定页面的音频和字幕 */
function loadSlideAudio(pageNum) {
  // 清理旧音频
  if (audioEl) {
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    audioEl = null;
  }
  subIdx = -1;
  isPlaying = false;

  // 加载字幕数据
  subtitles = (typeof slideSubtitles !== 'undefined' && slideSubtitles[pageNum - 1]) || [];

  // 显示第一条字幕（如果有）
  var display = document.getElementById('subtitle-text');
  if (display) {
    if (subtitles.length > 0 && subtitles[0] && subtitles[0].lines) {
      display.innerHTML = subtitles[0].lines.map(function(l) {
        return '<span class="sub-line">' + l + '</span>';
      }).join('');
      subIdx = 0;
      var container = display.closest('.subtitle-container');
      if (container) container.classList.add('visible');
    } else {
      display.innerHTML = '';
    }
  }

  // 创建新音频
  audioEl = new Audio('voice10/slide_' + String(pageNum).padStart(2, '0') + '.mp3');
  audioEl.preload = 'metadata';
  audioEl.playbackRate = currentSpeed;

  // 绑定事件（先移除旧监听，使用命名函数避免重复绑定）
  audioEl.removeEventListener('timeupdate', updateSubtitles);
  audioEl.addEventListener('timeupdate', updateSubtitles);

  audioEl.addEventListener('play', function onPlay() {
    isPlaying = true;
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '⏸ 讲解'; btn.classList.add('playing'); }
    // 确保字幕容器可见
    var con = document.getElementById('subtitle-container');
    if (con) con.classList.add('visible');
  });

  audioEl.addEventListener('pause', function onPause() {
    isPlaying = false;
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
    // 暂停时强制刷新一次字幕（用户暂停后能看到当前字幕）
    updateSubtitles();
  });

  audioEl.addEventListener('ended', function onEnded() {
    isPlaying = false;
    var btn = document.getElementById('global-audio-btn');
    if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
  });

  // 按钮初始状态
  var btn = document.getElementById('global-audio-btn');
  if (btn) { btn.textContent = '▶ 讲解'; btn.classList.remove('playing'); }
}

/** 切换播放/暂停 */
function togglePlay() {
  if (!audioEl) return;
  if (audioEl.paused) {
    audioEl.play().catch(function(e) { console.warn('⚠️ 播放失败:', e); });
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
} catch (e) {
  console.error('❌ 主脚本执行失败:', e.message, e.stack);
  window._slidesReady = true;
}
