/* ==========================================================================
   AI GUAN — PORTFOLIO SCRIPT
   Single source of truth for all copy in zh / en / de, plus the render
   layer that draws each section from that data. Language switching never
   reloads the page and never duplicates markup — it just re-renders.

   Sections:
   1. Content dictionary (all translated copy + structured data)
   2. Icon library (small inline SVGs reused across cards)
   3. Render functions (DOM builders per section)
   4. Language engine (apply / persist / switch)
   5. Theme engine (dark mode / persist)
   6. Accordion behavior
   7. Navigation: scroll spy, smooth scroll, mobile drawer
   8. Scroll reveal (IntersectionObserver)
   9. Init
   ========================================================================== */

/* ---------- 1. Content dictionary ---------- */
const CONTENT = {
  en: {
    nav: { about:"About", experience:"Experience", projects:"Projects", education:"Education", engagement:"Engagement", certificates:"Certificates", skills:"Skills", contact:"Contact" },
    hero: {
      name: "Ai Guan",
      real: "The real Ai.",
      prove: "Prove it",
      proof: {"title": "Select the real Ai.", "human": "Portrait photo", "bot": "Robot", "ok": "Verified: 100% real Ai", "wrong": ["That one is just AI.", "Nice hair. Still a robot.", "Close, but it runs on batteries.", "It says it is Ai. It is hallucinating."]},
      lede: "Business Informatics student at WU Vienna, specializing in Data Science. I evaluate AI with LLM-as-a-Judge and RAG, and bring hands-on Power BI and Excel experience from insurance and finance.",
      cvBtn: "Download CV",
      contactBtn: "Contact me",
      availability: "Open to AI-focused internships and working student roles from February 2027",
      location: "Vienna, Austria"
    },
    about: {
      alias: "Product overview", title: "About",
      model: "Ai, 2027 edition",
      spec: [["Trained in", "Beijing and Vienna"], ["Languages", "Chinese, German, English, Spanish"], ["Specialised in", "AI evaluation, RAG and data analysis"], ["Industries", "Banking, insurance, asset management"], ["Known issue", "Keeps travelling. 35 places so far."]],
      robot: "3D robot with long black hair, waving"
    },
    journey: {
      label: "Globe with visited places. Drag or use the arrow keys to turn it, click a place to fly there.",
      cities: ["Beijing", "Vienna", "Bangkok"],
      stops: [["Where Ai runs", "Three cities, one route."], ["Beijing", "Where it began: seven years at Beijing Yuecai School, three of them in the city's top 5%. In summer 2026, a three-month internship at the head office of Beijing Life Insurance: a Power BI dashboard on market and competitors, and Excel models for sales pay."], ["Vienna", "Home base since 2016. First the Matura, now Business Informatics at WU Vienna with a focus on data science. At UniCredit Bank Austria, I build an AI that judges the answers of the bank's chatbot."], ["Bangkok", "One month as a business analyst at First Plus Asset Management in September 2026. I helped redesign the web platform with AI and researched Thailand's provident fund market."], ["35 places so far", "Turn the globe. Pick a light to fly there."]],
      link: "See the full list"
    },
    experience: {
      refLabel: "Reference letter",
      alias: "Version history", title: "Experience",
      items: [
        { date:"10/2026 – 01/2027", role:"Working Student – Data Science · WU Data Science Lab", org:"UniCredit Bank Austria AG", loc:"Vienna, Austria",
          bullets:[
            "Developing an LLM-as-a-Judge pipeline to evaluate failed test cases of the bank's customer-service chatbot — using retrieval-augmented generation (RAG), automated scoring, and error clustering; about 10,000 evaluations",
            "Built the end-to-end workflow: Power Automate flows feed a RAG-based AI agent, whose evaluation results are visualized in Power BI",
            "Tools: Microsoft Copilot and Google Gemini (LLMs), Power Automate, RAG, Power BI",
            "Leading the project's data pipeline and responsible for training the AI agent",
            "Working with anonymized and synthetic data in line with banking secrecy and data protection requirements"
          ], tag:"Working language: German / English" },
        { date:"09/2026", role:"Intern – Business Analyst", org:"First Plus Asset Management (Thailand) Co., Ltd.", ref:true, loc:"Bangkok, Thailand",
          bullets:[
            "Maintained and optimized the company's web platform",
            "Took part in the AI-driven optimization and redesign of the web platform",
            "Supported selected programming and development tasks",
            "Conducted market research and analysis on Thailand's Provident Fund (PVD) and Employee Welfare Fund (EWF) markets",
            "Took part in business development strategy discussions",
            "Supported the development of market strategies and their implementation plans"
          ], tag:"Working language: English" },
        { date:"06/2026 – 08/2026", role:"Intern – Business Operations &amp; Data Analytics", org:"Beijing Life Insurance Co., Ltd. · Head Office", ref:true, loc:"Beijing, China",
          bullets:[
            "Built a 3-page Power BI dashboard covering market, competitor, and corporate analysis, and prepared management reports for the department manager",
            "Modeled commission and compensation structures in Excel and ran performance, promotion, and pay simulations for sales staff",
            "Prepared financial data in Excel and researched economic and industry KPIs",
            "Analyzed operational KPIs and business processes to identify optimization opportunities",
            "Gained working knowledge of insurance products, retail client business, reinsurance, contracts, organizational structure, and regulatory supervision",
            "Helped organize and run a company-wide semi-annual sales conference (~50 participants), including meeting materials, summaries, and event documentation",
            "Assisted in preparing and recording training courses for new sales hires"
          ], tag:"Working language: Mandarin" },
        { date:"08/2025", role:"Intern – Business Support (hybrid)", org:"Beijing Alphas Investment Management Co., Ltd.", loc:"Beijing, China",
          bullets:[
            "Contributed to the strategy optimization project of the Yiqing Quantitative Select Private Securities Investment Fund (fund code: SAUP30)",
            "Assisted with data collection, statistical analysis, and quantitative research; organized and maintained project documentation",
            "Supported client communication and relationship management to help the project run smoothly"
          ], tag:"Working language: Mandarin" },
        { date:"02/2025 – 11/2025", role:"Front/Back Office Associate", org:"ProStaff GmbH", ref:true, loc:"Vienna, Austria",
          bullets:[
            "Coordinated staff scheduling and deployment; processed customer orders and repeat orders",
            "Prepared and reviewed employment contracts; provided administrative support to the back office",
            "Maintained employee and deployment records in the internal database; handled initial phone inquiries"
          ], tag:"Working language: German" },
        { date:"07/2020 – 08/2022", role:"Independent Mandarin Tutor", org:"Self-employed", loc:"Vienna, Austria",
          bullets:[ "Taught foundational Mandarin (A1–A2) to three students, focusing on pronunciation, core vocabulary, and basic sentence structure" ], tag:"" }
      ]
    },
    projects: {
      alias: "Output", title: "Projects",
      items: [
        { status:"In progress", title:"Bachelor's Thesis", subtitle:"WU Vienna · Business Informatics", desc:"An empirical study on the impact of generative AI on private investors' decision-making — examining how AI-generated insights shape retail investment behavior.", tech:["Behavioral Finance","Generative AI","Research"] },
        { status:"Case Study", title:"Insurance KPI Dashboard", subtitle:"Power BI Dashboard", desc:"A Power BI dashboard I built during my internship to track premium volume, retention and regional performance for management reporting. The data and screenshots are confidential and not published.", tech:["Power BI","Power Query"] },
        { status:"Case Study", title:"Commission &amp; Salary Structure Model", subtitle:"Excel Financial Model", desc:"An Excel model I built during my internship to compare commission and compensation structures across sales channels. The data and results are confidential and not published.", tech:["Excel","Financial Modeling"] },
        { status:"Coming Soon", title:"Portfolio Tracker", subtitle:"Personal Finance Tool", desc:"A personal-finance tracker for monitoring investment performance and asset allocation over time.", tech:["Python","SQL"] },
        { status:"Completed", title:"Matura Thesis (VWA)", subtitle:"De La Salle Schule", desc:"\"Die Grenzteilungen ausgewählter Bundesstaaten in den Vereinigten Staaten und deren Bedeutung für die Wirtschaft\" — on the border divisions of selected U.S. states and their economic significance.", tech:["Economics","Research"] }
      ]
    },
    education: {
      alias: "Training data", title: "Education",
      items: [
        { date:"09/2022 – 02/2027 (expected)", school:"WU Vienna (Wirtschaftsuniversität Wien)", org:"Bachelor of Science in Business, Economics and Social Sciences · Track: Business Informatics · Specializations: Data Science, Decision Science", note:"Click a category to expand it, then hover over or tap a course to see what it covered.",
          courseGroups: [{"label": "Foundations (STEOP)", "items": [{"n": "Introduction to Business Administration", "d": "The 7 perspectives of business: entrepreneurship, finance, strategy, customers, operations, people, governance & ethics"}, {"n": "Principles of Economics", "d": "Core micro & macro models: supply and demand, costs, market forms, national accounts, IS-LM"}, {"n": "European &amp; Public Economic Law I", "d": "Austrian & EU public business law: trade law, single market, administrative procedure, EU institutions"}, {"n": "Mathematics", "d": "Functions, financial mathematics, differential & integral calculus, probability, linear systems and matrices"}]}, {"label": "Common Body of Knowledge", "items": [{"n": "Accounting &amp; Management Control I–III", "d": "Bookkeeping, balance sheet and P&L, cost accounting, budgeting, variance and financial statement analysis"}, {"n": "Business Information Systems I &amp; II", "d": "Information systems in business, ERP, e-commerce, IT security; enterprise modelling with ARIS (process and data models)"}, {"n": "Applied Microeconomics", "d": "Monopoly, oligopoly and cartels, game theory, pricing power, price discrimination and bundling"}, {"n": "International Macroeconomics", "d": "Goods, money and labour markets; interest, inflation, exchange rates; fiscal and ECB monetary policy"}, {"n": "Business Private Law I", "d": "Contract law, law of obligations, damages and property law"}, {"n": "Statistics", "d": "Descriptive statistics, hypothesis testing, ANOVA and regression"}, {"n": "Introduction to Business Communication", "d": "Language and communication in business: context, rhetoric, power and identity"}, {"n": "Sustainable Business I", "d": "The economy embedded in society and nature: globalisation, policy models, paths to sustainability"}, {"n": "Methods of Empirical Social Research", "d": "Research design, statistical and causal analysis of real-world data with a Big Data approach"}, {"n": "Foundations of Scientific Work", "d": "Research questions, exposé, literature research, citation and academic writing"}, {"n": "Intercultural Communication in Practice", "d": "Cultural frameworks, stereotypes, critical incidents and an interview-based learning portfolio"}]}, {"label": "Business Informatics Track", "items": [{"n": "Business Process Management", "d": "BPMN modelling, process discovery and analysis, process redesign and process mining"}, {"n": "Information Systems Design", "d": "Requirements engineering, use cases, UML class/sequence/activity diagrams, OCL, software testing"}, {"n": "Data &amp; Knowledge Engineering", "d": "Relational databases, normal forms, SQL and Python + SQL; RDF, SPARQL and knowledge graphs"}, {"n": "Algorithmic Thinking &amp; Programming", "d": "Python programming, complexity analysis, search and sort, recursion, trees, hashing"}, {"n": "Formal Methods in Business Informatics", "d": "Set theory, combinatorics, graph theory, linear algebra and logic"}, {"n": "Data Communication &amp; Computer Networks", "d": "OSI model, TCP/IP, HTTP, DNS, routing and Ethernet; hands-on Wireshark and Filius labs"}, {"n": "Data &amp; Network Security", "d": "Cryptography, TLS/IPsec, passwords, firewalls and intrusion detection, access control, web security"}, {"n": "IS Project Governance &amp; Management", "d": "Planning, controlling and risk management of IT and digital transformation projects"}, {"n": "Procurement, Logistics &amp; Production", "d": "Procurement, production and logistics as parts of the value chain"}, {"n": "Marketing", "d": "Buyer behaviour, market research, segmentation, branding and the marketing mix"}, {"n": "HR, Leadership &amp; Organisation", "d": "Human resource management, leadership and organisational design"}, {"n": "Economic &amp; Financial Policy", "d": "Current Austrian and European fiscal policy, linking public-finance theory with practice"}]}, {"label": "Specialization: Data Science", "items": [{"n": "Data Processing 1 &amp; 2", "d": "Data cleaning and integration in Python (CSV, JSON, RDF); Hadoop, Spark and Kafka; data law, ethics and algorithmic bias"}, {"n": "Data Analytics", "d": "Statistical learning in R: regression, logit, kNN, Naive Bayes, trees, k-means; RMarkdown project"}, {"n": "Robotic Process Automation with Machine Learning", "d": "Automating processes with the Robot Framework, combined with machine learning and text mining"}, {"n": "Data Science Lab", "d": "End-to-end real-world data science project with industry partner UniCredit Bank Austria"}]}, {"label": "Specialization: Decision Sciences", "items": [{"n": "Business Psychology I &amp; II", "d": "Attitudes, motivation, groups and leadership; nudging, negotiation, identity, emotions and decision making"}, {"n": "Game Theory I: Strategic Behavior", "d": "Nash equilibrium, backward induction, mixed strategies, bargaining, cooperation and commitment"}, {"n": "Empirical Data Analysis", "d": "Causal inference in R: multiple regression, experiments, Difference-in-Differences, regression discontinuity"}, {"n": "Negotiation – Theory and Practice", "d": "Bargaining models, cooperative game theory (core, Shapley value), coalitions, cognitive biases"}]}] },
        { date:"09/2016 – 06/2022", school:"De La Salle Schule · Strebersdorf", org:"Vienna, Austria · Matura (Austrian A-levels) · Advanced coursework in Computer Science and Mathematics", note:"" },
        { date:"09/2009 – 06/2016", school:"Beijing Yuecai School", org:"Beijing, China · Elementary &amp; Middle School", note:"Ranked in the top 5% of all students in Beijing for three consecutive years; awarded distinctions for outstanding achievement in music and literature" }
      ]
    },
    certificates: {
      alias: "Quality checks", title: "Certificates", verify: "Verify",
      groups: { ox:'University of Oxford', anthropic:'Anthropic', testdome:'TestDome', wu:'WU Vienna' },
      items: [
        { cat:'ox', featured:true, title:"AI and Digital Transformation in Government", issuer:"Saïd Business School, University of Oxford · Dec 2026", badge:"Certificate", linkText:"Verify certificate →", linkHref:"https://certify.sbs.ox.ac.uk/c7aa990d-a7f2-4494-b8ed-48133d9b1f77" },
        { cat:'anthropic', title:"AI Fluency: Framework and Foundations", issuer:"Anthropic · Claude Academy · Dec 2026", badge:"Certificate", linkText:"Verify certificate →", linkHref:"https://academy.claude.com/verify/8183af0e6df66b9c7184d2253985bb5a" },
        { cat:'anthropic', title:"AI Fluency for Small Businesses", issuer:"Anthropic · Claude Academy · Dec 2026", badge:"Certificate", linkText:"Verify certificate →", linkHref:"https://academy.claude.com/verify/d14c197e10a8126da766c56124eb56fb" },
        { cat:'anthropic', title:"Claude 101", issuer:"Anthropic · Claude Academy · Dec 2026", badge:"Certificate", linkText:"Verify certificate →", linkHref:"https://academy.claude.com/verify/f60e9d362fb7fca1b140b376f434e8f6" },
        { cat:'testdome', title:"Microsoft Excel", issuer:"TestDome · Public certification test · Apr 2026", badge:"Top 10%", linkText:"Verify certificate →", linkHref:"https://www.testdome.com/certificates/7594f31557d44da59fead2ef1d11df88" },
        { cat:'testdome', title:"Power BI", issuer:"TestDome · Public certification test · Jul 2026", badge:"Top 10%", linkText:"Verify certificate →", linkHref:"https://www.testdome.com/certificates/7a43f274101e44db801f1a567202cea7" },
        { cat:'wu', title:"Tandem Language Program", issuer:"WU Vienna Language Center · Chinese (Mandarin)–German · 2025", badge:"Certificate", linkText:"", linkHref:"" }
      ]
    },
    engagement: {
      alias: "Community mode", title: "Engagement & Activities",
      items: [
        { date:"09/2024 – 03/2025", role:"Language Partner", org:"Tandem Language Program · WU Vienna Language Center", loc:"Vienna, Austria",
          bullets:[
            "Supported an international student in building foundational Chinese skills through structured tandem learning sessions",
            "Documented progress systematically through weekly logging and regular learning updates"
          ], tag:"" },
        { date:"06/2023", role:"Volunteer — Social Care Initiative", org:"ICF Vienna", loc:"Vienna, Austria",
          bullets:[ "Distributed food and hygiene packages to people experiencing homelessness as part of a church-run aid initiative" ], tag:"" }
      ]
    },
    skills: {
      alias: "Specifications", title: "Skills",
      languagesLabel: "Languages",
      langs: [ {name:"Mandarin", hi:"你好", tag:"Native"}, {name:"German", hi:"Hallo", tag:"C2"}, {name:"English", hi:"Hello", tag:"C1"}, {name:"Spanish", hi:"Hola", tag:"B1"} ],
      groups: [
        { label:"AI", pills:["LLM-as-a-Judge","RAG","LLM APIs","Power Automate","Microsoft Copilot","Google Gemini"] },
        { label:"Analytics", pills:["Power BI","Excel","Power Query"] },
        { label:"Programming &amp; Tools", pills:["Python","scikit-learn","Web Scraping","R","SQL","MySQL","SQLite","Robot Framework","HTML","CSS","PHP","MS Office"] },
        { label:"Business", pills:["Business Analysis","Business Process Management","Project Planning &amp; Organization","Data Analysis &amp; Preparation"] },
        { label:"Interests", pills:["Social Engagement","Cultural Exchange","Personal Development","Fitness"] }
      ]
    },
    contact: {
      headlineHTML: "Let's talk <em>AI</em>, data, or life.",
      form: { subject:"Subject", message:"Your message", send:"Write email", copy:"Copy address", copied:"Copied", hint:"Opens your email app with the message filled in." },
      email: "guanai0912@gmail.com",
      location: "Vienna, Austria",
      linkedin: "linkedin.com/in/ai-guan-",
      github: "https://github.com/AiGuan01"
    },
    footer: { cv:"Download full CV (PDF)", copyright:"© 2026 Ai Guan. All rights reserved." }
  },

  zh: {
    nav: { about:"关于", experience:"经历", projects:"项目", education:"教育", engagement:"志愿与活动", certificates:"证书", skills:"技能", contact:"联系" },
    hero: {
      name: "关艾",
      real: "如假包换的 Ai。",
      prove: "验一下真伪",
      proof: {"title": "请选出真正的 Ai。", "human": "人像照片", "bot": "机器人", "ok": "已验证：100% 真 Ai", "wrong": ["这个只是 AI。", "头发不错，可惜是机器人。", "很接近，但它要充电。", "它说自己是 Ai，那是幻觉。"]},
      lede: "维也纳经济大学商业信息学在读，专精数据科学。我用 LLM-as-a-Judge 和 RAG 评估 AI，也在保险与金融行业积累了 Power BI 和 Excel 实战经验。",
      cvBtn: "下载简历",
      contactBtn: "联系我",
      availability: "2027年2月起寻找 AI 方向的实习与工作学生岗位",
      location: "维也纳，奥地利"
    },
    about: {
      alias: "产品概述", title: "关于我",
      model: "Ai，2027 版",
      spec: [["训练地点", "北京、维也纳"], ["支持语言", "中文、德语、英语、西班牙语"], ["擅长", "AI 评估、RAG、数据分析"], ["涉猎行业", "银行、保险、资产管理"], ["已知问题", "总往外跑，目前去过 35 个地方"]],
      robot: "黑色长发的 3D 机器人在挥手"
    },
    journey: {
      label: "标出去过地方的地球。拖动或用方向键旋转，点击地点即可飞过去。",
      cities: ["北京", "维也纳", "曼谷"],
      stops: [["Ai 的运行地点", "三座城市，一条航线。"], ["北京", "一切从这里开始：在育才学校读了七年，连续三年排在全市前 5%。2026 年夏天，在北京人寿总部实习三个月，用 Power BI 做市场和竞品分析仪表盘，用 Excel 搭建销售薪酬模型。"], ["维也纳", "2016 年起的大本营。先在这里高中毕业，现在在维也纳经济大学读商业信息学，专攻数据科学。在 UniCredit Bank Austria，我做的是一个给银行聊天机器人打分的 AI。"], ["曼谷", "2026 年 9 月，在 First Plus 资产管理公司做了一个月业务分析实习。参与用 AI 改版公司网站，也调研了泰国的公积金市场。"], ["目前去过 35 个地方", "转动地球，点一个光点飞过去。"]],
      link: "查看完整列表"
    },
    experience: {
      refLabel: "有推荐信",
      alias: "版本历史", title: "工作经历",
      items: [
        { date:"2026.10 – 2027.01", role:"工作学生（Werkstudent）– 数据科学 · WU 数据科学实验室", org:"UniCredit Bank Austria AG（奥地利联合信贷银行）", loc:"奥地利 维也纳",
          bullets:[
            "开发 LLM-as-a-Judge 流水线，用于评估银行客服聊天机器人未通过的测试用例，结合检索增强生成（RAG）、自动化评分与错误聚类，约 10,000 条评测",
            "搭建端到端工作流：Power Automate 自动化流程 → 基于 RAG 的 AI Agent → Power BI 可视化评估结果",
            "使用工具：Microsoft Copilot、Google Gemini（大语言模型）、Power Automate、RAG、Power BI",
            "主导项目的数据流水线（Data Pipeline），并负责 AI Agent 的训练",
            "在银行保密与数据保护要求下，使用匿名化及合成数据开展工作"
          ], tag:"工作语言：德语 / 英语" },
        { date:"2026.09", role:"业务分析实习生", org:"First Plus Asset Management (Thailand) Co., Ltd.", ref:true, loc:"泰国 曼谷",
          bullets:[
            "维护并优化公司网站平台",
            "参与 AI 驱动的网站平台优化与设计",
            "支持部分编程与开发任务",
            "针对泰国公积金（PVD）与员工福利基金（EWF）市场开展调研与分析",
            "参与业务拓展策略讨论",
            "协助制定市场策略及其实施方案"
          ], tag:"工作语言：英语" },
        { date:"2026.06 – 2026.08", role:"业务运营与数据分析实习生", org:"北京人寿保险股份有限公司 · 总部", ref:true, loc:"中国 北京",
          bullets:[
            "使用 Power BI 搭建涵盖市场、竞品及公司分析的 3 页仪表盘，并撰写管理报告，直接向部门经理汇报",
            "使用 Excel 建立佣金与薪酬结构模型，并为销售人员开展业绩、晋升及薪酬模拟测算",
            "使用 Excel 整理财务数据，研究宏观经济与行业关键指标",
            "分析运营关键指标与业务流程，识别优化空间",
            "系统了解保险产品、个人客户业务、再保险、合同、组织架构及监管要求",
            "协助筹备并举办公司半年度销售大会（约50人），负责会议材料、会议纪要及活动记录",
            "协助新入职销售人员培训课程的准备与录制"
          ], tag:"工作语言：中文" },
        { date:"2025.08", role:"业务支持实习生（线上线下结合）", org:"北京宜庆投资管理有限公司（Beijing Alphas Investment Management）", loc:"中国 北京",
          bullets:[
            "参与宜庆量化精选私募证券投资基金（基金代码：SAUP30）的策略优化项目",
            "协助数据收集、统计分析与量化研究，整理并维护项目相关文档",
            "协助客户沟通与关系维护，保障项目顺利推进"
          ], tag:"工作语言：中文" },
        { date:"2025.02 – 2025.11", role:"前后台业务专员", org:"ProStaff GmbH", ref:true, loc:"奥地利 维也纳",
          bullets:[
            "负责人员排班协调，处理客户订单与追加订单",
            "制作与审核劳动合同，为后台部门提供行政支持",
            "维护内部数据库中的员工与派工数据，处理客户初次电话咨询"
          ], tag:"工作语言：德语" },
        { date:"2020.07 – 2022.08", role:"独立中文教师", org:"自由职业", loc:"奥地利 维也纳",
          bullets:[ "为三名学生提供中文启蒙教学（A1–A2），聚焦发音、基础词汇与句型结构" ], tag:"" }
      ]
    },
    projects: {
      alias: "输出成果", title: "项目",
      items: [
        { status:"进行中", title:"学士论文", subtitle:"维也纳经济大学 · 商业信息学", desc:"实证研究生成式人工智能对个人投资者决策行为的影响，探讨AI生成的信息如何塑造零售投资者的投资行为。", tech:["行为金融学","生成式AI","实证研究"] },
        { status:"案例研究", title:"保险行业 KPI 仪表盘", subtitle:"Power BI 仪表盘", desc:"实习期间搭建的 Power BI 仪表盘，用于追踪保费规模、客户留存与区域业绩，支持管理层报告。数据与截图属于保密内容，不对外公开。", tech:["Power BI","Power Query"] },
        { status:"案例研究", title:"佣金与薪酬结构模型", subtitle:"Excel 财务模型", desc:"实习期间搭建的 Excel 模型，用于对比不同销售渠道的佣金与薪酬结构。数据与结果属于保密内容，不对外公开。", tech:["Excel","财务建模"] },
        { status:"即将上线", title:"投资组合追踪器", subtitle:"个人理财工具", desc:"用于追踪投资表现与资产配置变化的个人理财工具。", tech:["Python","SQL"] },
        { status:"已完成", title:"高中毕业论文（VWA）", subtitle:"De La Salle 中学", desc:"《美国部分州边界划分及其经济意义研究》（原题：Die Grenzteilungen ausgewählter Bundesstaaten in den Vereinigten Staaten und deren Bedeutung für die Wirtschaft）", tech:["经济学","实证研究"] }
      ]
    },
    education: {
      alias: "训练数据", title: "教育背景",
      items: [
        { date:"2022.09 – 2027.02（预计）", school:"维也纳经济大学（Wirtschaftsuniversität Wien）", org:"商业与社会科学学士 · 专业方向：商业信息学 · 专精：数据科学、决策科学", note:"点击课程类别展开，再将鼠标悬停或点击课程，即可查看学习内容。",
          courseGroups: [{"label": "入门必修课（STEOP）", "items": [{"n": "企业管理学导论", "d": "企业管理七大视角：创业、财务、战略、客户、生产流程、员工、公司治理与伦理"}, {"n": "国民经济学基础", "d": "微观与宏观经济学核心模型：供需、成本、市场结构、国民经济核算、IS-LM 模型"}, {"n": "欧盟与公共经济法 I", "d": "奥地利与欧盟公共经济法：营业法、欧盟单一市场、行政程序、欧盟机构"}, {"n": "数学", "d": "函数、金融数学、微积分、概率论、线性方程组与矩阵"}]}, {"label": "共同核心课程（CBK）", "items": [{"n": "会计与管理控制 I–III", "d": "簿记、资产负债表与损益表、成本核算、预算编制、差异分析与财务报表分析"}, {"n": "企业信息系统 I &amp; II", "d": "企业信息系统、ERP、电子商务、信息安全；基于 ARIS 的企业建模（流程与数据模型）"}, {"n": "应用微观经济学", "d": "垄断、寡头与卡特尔、博弈论、定价权、价格歧视与捆绑销售"}, {"n": "国际宏观经济学", "d": "商品、货币与劳动力市场；利率、通胀、汇率；财政政策与欧洲央行货币政策"}, {"n": "经济私法 I", "d": "合同法、债法、损害赔偿法与物权法"}, {"n": "统计学", "d": "描述统计、假设检验、方差分析（ANOVA）与回归分析"}, {"n": "商务沟通导论", "d": "商务中的语言与沟通：语境、修辞、权力与身份认同"}, {"n": "可持续经营 I", "d": "嵌入社会与自然的经济：全球化、经济政策理念、可持续发展路径"}, {"n": "实证社会研究方法", "d": "研究设计，以大数据方法对现实数据进行统计与因果分析"}, {"n": "科研方法基础", "d": "研究问题、开题报告、文献检索、引用规范与学术写作"}, {"n": "跨文化沟通实践", "d": "文化维度框架、刻板印象、关键事件分析，以及基于访谈的学习档案"}]}, {"label": "商业信息学专业课程", "items": [{"n": "业务流程管理", "d": "BPMN 流程建模、流程发现与分析、流程再造、流程挖掘"}, {"n": "信息系统设计", "d": "需求工程、用例、UML 类图/时序图/活动图、OCL、软件测试"}, {"n": "数据与知识工程", "d": "关系型数据库、范式、SQL 与 Python + SQL；RDF、SPARQL 与知识图谱"}, {"n": "算法思维与编程", "d": "Python 编程、复杂度分析、查找与排序、递归、树结构、哈希"}, {"n": "商业信息学形式化方法", "d": "集合论、组合数学、图论、线性代数与逻辑"}, {"n": "数据通信与计算机网络", "d": "OSI 模型、TCP/IP、HTTP、DNS、路由与以太网；Wireshark 与 Filius 实操实验"}, {"n": "数据与网络安全", "d": "密码学、TLS/IPsec、密码安全、防火墙与入侵检测、访问控制、Web 安全"}, {"n": "信息系统项目治理与管理", "d": "IT 与数字化转型项目的规划、控制与风险管理"}, {"n": "采购、物流与生产", "d": "采购、生产与物流在价值链中的作用"}, {"n": "市场营销", "d": "消费者行为、市场调研、市场细分、品牌与营销组合（4P）"}, {"n": "人事、领导力与组织", "d": "人力资源管理、领导力与组织设计"}, {"n": "经济与财政政策", "d": "当前奥地利与欧洲财政政策，将公共财政理论与实践相结合"}]}, {"label": "专精方向：数据科学", "items": [{"n": "数据处理 1 &amp; 2", "d": "用 Python 清洗与整合数据（CSV、JSON、RDF）；Hadoop、Spark 与 Kafka；数据法规、伦理与算法偏见"}, {"n": "数据分析", "d": "基于 R 的统计学习：回归、Logit、kNN、朴素贝叶斯、决策树、k-means；RMarkdown 项目"}, {"n": "机器人流程自动化与机器学习", "d": "用 Robot Framework 实现流程自动化，并结合机器学习与文本挖掘"}, {"n": "数据科学实验室", "d": "与 UniCredit Bank Austria 合作的端到端真实数据科学项目"}]}, {"label": "专精方向：决策科学", "items": [{"n": "商业心理学 I &amp; II", "d": "态度、动机、群体与领导力；助推（Nudging）、谈判、身份认同、情绪与决策"}, {"n": "博弈论 I：策略行为", "d": "纳什均衡、逆向归纳、混合策略、议价、合作与承诺"}, {"n": "实证数据分析", "d": "基于 R 的因果推断：多元回归、实验设计、双重差分、断点回归"}, {"n": "谈判：理论与实践", "d": "议价模型、合作博弈（核、Shapley 值）、联盟构建、认知偏差"}]}] },
        { date:"2016.09 – 2022.06", school:"De La Salle 中学 · Strebersdorf", org:"维也纳，奥地利 · 高中毕业会考（Matura）· 计算机科学与数学高阶课程", note:"" },
        { date:"2009.09 – 2016.06", school:"北京市育才学校", org:"北京，中国 · 小学与中学", note:"连续三年位列北京市学生前5%，连续三年被评为「三好学生」，并多次荣获音乐与文学方面的优秀奖" }
      ]
    },
    certificates: {
      alias: "质量检验", title: "专业证书", verify: "验证",
      groups: { ox:'牛津大学', anthropic:'Anthropic', testdome:'TestDome', wu:'维也纳经济大学' },
      items: [
        { cat:'ox', featured:true, title:"政府人工智能与数字化转型（AI and Digital Transformation in Government）", issuer:"牛津大学赛德商学院 · 2026.12", badge:"结业证书", linkText:"验证证书 →", linkHref:"https://certify.sbs.ox.ac.uk/c7aa990d-a7f2-4494-b8ed-48133d9b1f77" },
        { cat:'anthropic', title:"AI Fluency: Framework and Foundations", issuer:"Anthropic · Claude Academy · 2026.12", badge:"结业证书", linkText:"验证证书 →", linkHref:"https://academy.claude.com/verify/8183af0e6df66b9c7184d2253985bb5a" },
        { cat:'anthropic', title:"AI Fluency for Small Businesses", issuer:"Anthropic · Claude Academy · 2026.12", badge:"结业证书", linkText:"验证证书 →", linkHref:"https://academy.claude.com/verify/d14c197e10a8126da766c56124eb56fb" },
        { cat:'anthropic', title:"Claude 101", issuer:"Anthropic · Claude Academy · 2026.12", badge:"结业证书", linkText:"验证证书 →", linkHref:"https://academy.claude.com/verify/f60e9d362fb7fca1b140b376f434e8f6" },
        { cat:'testdome', title:"Microsoft Excel", issuer:"TestDome · 公开技能认证 · 2026.04", badge:"Top 10%", linkText:"验证证书 →", linkHref:"https://www.testdome.com/certificates/7594f31557d44da59fead2ef1d11df88" },
        { cat:'testdome', title:"Power BI", issuer:"TestDome · 公开技能认证 · 2026.07", badge:"Top 10%", linkText:"验证证书 →", linkHref:"https://www.testdome.com/certificates/7a43f274101e44db801f1a567202cea7" },
        { cat:'wu', title:"Tandem 语言学习项目", issuer:"维也纳经济大学语言中心 · 中文（普通话）– 德语 · 2025", badge:"结业证书", linkText:"", linkHref:"" }
      ]
    },
    engagement: {
      alias: "社区模式", title: "志愿与活动",
      items: [
        { date:"2024.09 – 2025.03", role:"语言伙伴", org:"Tandem 语言学习项目 · 维也纳经济大学语言中心", loc:"奥地利 维也纳",
          bullets:[
            "通过结构化的语伴学习环节，协助一名国际学生打好中文基础",
            "通过每周记录与定期学习反馈，系统追踪学习进度"
          ], tag:"" },
        { date:"2023.06", role:"志愿者 — 社会关怀行动", org:"ICF Vienna", loc:"奥地利 维也纳",
          bullets:[ "作为教会救助行动的一部分，向无家可归者发放食物与卫生用品包" ], tag:"" }
      ]
    },
    skills: {
      alias: "技术规格", title: "技能",
      languagesLabel: "语言",
      langs: [ {name:"中文", hi:"你好", tag:"母语"}, {name:"德语", hi:"Hallo", tag:"C2"}, {name:"英语", hi:"Hello", tag:"C1"}, {name:"西班牙语", hi:"Hola", tag:"B1"} ],
      groups: [
        { label:"AI", pills:["LLM-as-a-Judge","RAG","LLM APIs","Power Automate","Microsoft Copilot","Google Gemini"] },
        { label:"数据分析", pills:["Power BI","Excel","Power Query"] },
        { label:"编程与工具", pills:["Python","scikit-learn","Web Scraping","R","SQL","MySQL","SQLite","Robot Framework","HTML","CSS","PHP","MS Office"] },
        { label:"商业能力", pills:["商业分析","业务流程管理","项目规划与组织","数据分析与整理"] },
        { label:"兴趣爱好", pills:["社会公益","跨文化交流","个人成长","健身"] }
      ]
    },
    contact: {
      headlineHTML: "期待与你，聊<em>AI</em>，聊数据，聊人生。",
      form: { subject:"主题", message:"想对我说的话", send:"写邮件", copy:"复制邮箱", copied:"已复制", hint:"将打开你的邮件软件，内容会自动填好。" },
      email: "guanai0912@gmail.com",
      location: "维也纳，奥地利",
      linkedin: "linkedin.com/in/ai-guan-",
      github: "https://github.com/AiGuan01"
    },
    footer: { cv:"下载完整简历（PDF）", copyright:"© 2026 关艾 版权所有" }
  },

  de: {
    nav: { about:"Über mich", experience:"Erfahrung", projects:"Projekte", education:"Ausbildung", engagement:"Engagement", certificates:"Zertifikate", skills:"Fähigkeiten", contact:"Kontakt" },
    hero: {
      name: "Ai Guan",
      real: "Die echte Ai.",
      prove: "Echtheit prüfen",
      proof: {"title": "Wo ist die echte Ai?", "human": "Porträtfoto", "bot": "Roboter", "ok": "Geprüft: 100 % echte Ai", "wrong": ["Das ist nur KI.", "Schöne Haare. Trotzdem ein Roboter.", "Knapp daneben, läuft mit Akku.", "Behauptet, Ai zu sein. Reine Halluzination."]},
      lede: "Studentin der Wirtschaftsinformatik an der WU Wien mit Spezialisierung auf Data Science. Ich evaluiere KI mit LLM-as-a-Judge und RAG und bringe Praxiserfahrung mit Power BI und Excel aus Versicherung und Finanzwesen mit.",
      cvBtn: "Lebenslauf herunterladen",
      contactBtn: "Kontakt aufnehmen",
      availability: "Offen für Praktika und Werkstudentenstellen mit KI-Fokus ab Februar 2027",
      location: "Wien, Österreich"
    },
    about: {
      alias: "Produktübersicht", title: "Über mich",
      model: "Ai, Ausgabe 2027",
      spec: [["Trainiert in", "Peking und Wien"], ["Sprachen", "Chinesisch, Deutsch, Englisch, Spanisch"], ["Spezialgebiet", "KI-Evaluierung, RAG und Datenanalyse"], ["Branchen", "Bank, Versicherung, Asset Management"], ["Bekanntes Problem", "Ständig auf Reisen. Bisher 35 Orte."]],
      robot: "3D-Roboter mit langen schwarzen Haaren winkt"
    },
    journey: {
      label: "Globus mit besuchten Orten. Ziehen oder Pfeiltasten zum Drehen, auf einen Ort klicken zum Hinfliegen.",
      cities: ["Peking", "Wien", "Bangkok"],
      stops: [["Wo Ai läuft", "Drei Städte, eine Route."], ["Peking", "Hier fing alles an: sieben Jahre an der Beijing Yuecai School, drei davon unter den besten 5 % der Stadt. Im Sommer 2026 drei Monate Praktikum in der Hauptverwaltung von Beijing Life Insurance: ein Power-BI-Dashboard zu Markt und Wettbewerb und Excel-Modelle für die Vergütung im Vertrieb."], ["Wien", "Zuhause seit 2016. Erst die Matura, jetzt Wirtschaftsinformatik an der WU Wien mit Schwerpunkt Data Science. Bei der UniCredit Bank Austria baue ich eine KI, die die Antworten des Bank-Chatbots bewertet."], ["Bangkok", "Im September 2026 ein Monat als Business Analyst bei First Plus Asset Management. Ich habe die Webplattform mit KI mitgestaltet und den thailändischen Markt für Vorsorgefonds untersucht."], ["Bisher 35 Orte", "Globus drehen, Lichtpunkt wählen und hinfliegen."]],
      link: "Zur vollständigen Liste"
    },
    experience: {
      refLabel: "Empfehlungsschreiben",
      alias: "Versionsverlauf", title: "Berufserfahrung",
      items: [
        { date:"10/2026 – 01/2027", role:"Werkstudentin – Data Science · WU Data Science Lab", org:"UniCredit Bank Austria AG", loc:"Wien, Österreich",
          bullets:[
            "Entwicklung einer LLM-as-a-Judge-Pipeline zur Auswertung fehlgeschlagener Testfälle des Kundenservice-Chatbots der Bank – mit Retrieval-Augmented Generation (RAG), automatisierter Bewertung und Fehler-Clustering; rund 10.000 Auswertungen",
            "Aufbau des End-to-End-Workflows: Power-Automate-Flows speisen einen RAG-basierten KI-Agenten, dessen Auswertungsergebnisse in Power BI visualisiert werden",
            "Tools: Microsoft Copilot und Google Gemini (LLMs), Power Automate, RAG, Power BI",
            "Verantwortung für die Daten-Pipeline des Projekts sowie für das Training des KI-Agenten",
            "Arbeit mit anonymisierten bzw. synthetischen Daten unter Einhaltung von Bankgeheimnis und Datenschutz"
          ], tag:"Arbeitssprache: Deutsch / Englisch" },
        { date:"09/2026", role:"Praktikum – Business Analyst", org:"First Plus Asset Management (Thailand) Co., Ltd.", ref:true, loc:"Bangkok, Thailand",
          bullets:[
            "Betreuung, Pflege und Optimierung der Unternehmenswebsite",
            "Mitwirkung bei der KI-gestützten Optimierung und Gestaltung der Webplattform",
            "Unterstützung bei ausgewählten Programmier- und Entwicklungsaufgaben",
            "Marktanalysen und Recherchen zu Provident Fund (PVD) und Employee Welfare Fund (EWF) in Thailand",
            "Teilnahme an Diskussionen zur Entwicklung von Business-Development-Strategien",
            "Unterstützung bei der Entwicklung von Marktstrategien und deren Umsetzungsplänen"
          ], tag:"Arbeitssprache: Englisch" },
        { date:"06/2026 – 08/2026", role:"Praktikum – Business Operations &amp; Data Analyst", org:"Beijing Life Insurance Co., Ltd. · Hauptverwaltung", ref:true, loc:"Peking, China",
          bullets:[
            "Erstellung eines dreiseitigen Power-BI-Dashboards zur Markt-, Wettbewerbs- und Unternehmensanalyse sowie von Management-Reports für die Abteilungsleitung",
            "Modellierung von Provisions- und Vergütungsstrukturen sowie Leistungs-, Beförderungs- und Vergütungssimulationen für Vertriebsmitarbeiter mit Microsoft Excel",
            "Aufbereitung von Finanzdaten in Excel sowie Recherche zu volkswirtschaftlichen und Branchen-KPIs",
            "Analyse operativer KPIs und Geschäftsprozesse zur Identifizierung von Optimierungs- und Verbesserungspotenzialen",
            "Praxisnahe Kenntnisse in Versicherungsprodukten, Privatkundengeschäft, Rückversicherung, Vertragswesen, Organisationsstrukturen und regulatorischer Aufsicht",
            "Mitorganisation einer unternehmensweiten halbjährlichen Vertriebskonferenz (ca. 50 Teilnehmende) inkl. Sitzungsunterlagen, Zusammenfassungen und Veranstaltungsdokumentation",
            "Unterstützung bei der Vorbereitung und Aufzeichnung von Schulungen für neue Vertriebsmitarbeiter"
          ], tag:"Arbeitssprache: Chinesisch" },
        { date:"08/2025", role:"Praktikantin – Business Support (hybrid)", org:"Beijing Alphas Investment Management Co., Ltd.", loc:"Peking, China",
          bullets:[
            "Unterstützung bei einem Strategieoptimierungsprojekt des Yiqing Quantitative Select Private Securities Investment Fund (Fonds-Code: SAUP30)",
            "Datenerhebung, statistische Analyse und quantitative Recherche sowie strukturierte Pflege projektbezogener Unterlagen",
            "Unterstützung bei Kundenkommunikation und Relationship Management"
          ], tag:"Arbeitssprache: Chinesisch" },
        { date:"02/2025 – 11/2025", role:"Front/Back Office Mitarbeiterin", org:"ProStaff GmbH", ref:true, loc:"Wien, Österreich",
          bullets:[
            "Koordination und Einsatzplanung von Personal, Bearbeitung von Kundenbestellungen und Nachbestellungen",
            "Erstellung und Kontrolle von Arbeitsverträgen sowie administrative Unterstützung des Back Office",
            "Pflege und Dokumentation von Mitarbeiter- und Einsatzdaten in der internen Datenbank sowie telefonischer Erstkontakt bei Anfragen"
          ], tag:"Arbeitssprache: Deutsch" },
        { date:"07/2020 – 08/2022", role:"Selbstständige Nachhilfe – Chinesisch", org:"Selbstständig", loc:"Wien, Österreich",
          bullets:[ "Vermittlung grundlegender Mandarin-Kenntnisse (A1–A2) an drei Schüler mit Fokus auf Aussprache, Basisvokabular und einfache Satzstrukturen" ], tag:"" }
      ]
    },
    projects: {
      alias: "Output", title: "Projekte",
      items: [
        { status:"In Arbeit", title:"Bachelorarbeit", subtitle:"WU Wien · Wirtschaftsinformatik", desc:"Empirische Untersuchung zum Einfluss von generativer KI auf die Entscheidungsfindung privater Anleger — mit Fokus darauf, wie KI-generierte Informationen das Anlageverhalten von Privatanlegern beeinflussen.", tech:["Behavioral Finance","Generative KI","Forschung"] },
        { status:"Fallstudie", title:"KPI-Dashboard Versicherung", subtitle:"Power-BI-Dashboard", desc:"Ein Power-BI-Dashboard, das ich im Praktikum erstellt habe, um Prämienvolumen, Kundenbindung und regionale Performance im Management-Reporting zu verfolgen. Daten und Screenshots sind vertraulich und nicht veröffentlicht.", tech:["Power BI","Power Query"] },
        { status:"Fallstudie", title:"Provisions- &amp; Vergütungsmodell", subtitle:"Excel-Finanzmodell", desc:"Ein Excel-Modell, das ich im Praktikum erstellt habe, um Provisions- und Vergütungsstrukturen der Vertriebskanäle zu vergleichen. Daten und Ergebnisse sind vertraulich und nicht veröffentlicht.", tech:["Excel","Finanzmodellierung"] },
        { status:"Demnächst", title:"Portfolio Tracker", subtitle:"Persönliches Finanztool", desc:"Ein persönliches Finanztool zur Überwachung von Anlageperformance und Vermögensaufteilung im Zeitverlauf.", tech:["Python","SQL"] },
        { status:"Abgeschlossen", title:"Vorwissenschaftliche Arbeit (VWA)", subtitle:"De La Salle Schule", desc:"„Die Grenzteilungen ausgewählter Bundesstaaten in den Vereinigten Staaten und deren Bedeutung für die Wirtschaft“", tech:["Volkswirtschaft","Forschung"] }
      ]
    },
    education: {
      alias: "Trainingsdaten", title: "Ausbildung",
      items: [
        { date:"09/2022 – 02/2027 (voraussichtlich)", school:"WU Wien (Wirtschaftsuniversität Wien)", org:"Bachelor of Science in Wirtschafts- und Sozialwissenschaften · Studienzweig Wirtschaftsinformatik · Spezialisierungen: Data Science, Decision Science", note:"Kategorie anklicken zum Aufklappen, dann für die Lerninhalte mit der Maus über einen Kurs fahren oder ihn antippen.",
          courseGroups: [{"label": "Grundlagen (STEOP)", "items": [{"n": "Einführung in die Betriebswirtschaftslehre", "d": "Die 7 Perspektiven der BWL: Unternehmertum, Finanzen, Strategie, Kunden, Prozesse, Mitarbeiter, Governance & Ethik"}, {"n": "Grundlagen der Volkswirtschaftslehre", "d": "Kernmodelle der Mikro- und Makroökonomik: Angebot & Nachfrage, Kosten, Marktformen, VGR, IS-LM"}, {"n": "Europäisches und öffentliches Wirtschaftsrecht I", "d": "Österreichisches & EU-Wirtschaftsrecht: Gewerberecht, Binnenmarkt, Verwaltungsverfahren, EU-Organisation"}, {"n": "Mathematik", "d": "Funktionen, Finanzmathematik, Differential- & Integralrechnung, Wahrscheinlichkeit, Matrizen"}]}, {"label": "Common Body of Knowledge", "items": [{"n": "Accounting &amp; Management Control I–III", "d": "Buchhaltung, Bilanz und GuV, Kostenrechnung, Budgetierung, Abweichungs- und Jahresabschlussanalyse"}, {"n": "Betriebliche Informationssysteme I &amp; II", "d": "Informationssysteme im Unternehmen, ERP, E-Commerce, IT-Sicherheit; Unternehmensmodellierung mit ARIS"}, {"n": "Angewandte Mikroökonomik", "d": "Monopol, Oligopol und Kartelle, Spieltheorie, Preissetzung, Preisdiskriminierung und Bündelung"}, {"n": "Internationale Makroökonomik", "d": "Güter-, Geld- und Arbeitsmarkt; Zinsen, Inflation, Wechselkurse; Fiskal- und EZB-Geldpolitik"}, {"n": "Wirtschaftsprivatrecht I", "d": "Vertragsrecht, Schuldrecht, Schadenersatzrecht und Sachenrecht"}, {"n": "Statistik", "d": "Deskriptive Statistik, Hypothesentests, ANOVA und Regression"}, {"n": "Introduction to Business Communication", "d": "Sprache und Kommunikation im Business: Kontext, Rhetorik, Macht und Identität"}, {"n": "Zukunftsfähiges Wirtschaften I", "d": "Wirtschaft eingebettet in Gesellschaft und Natur: Globalisierung, Leitbilder, Wege in die Zukunft"}, {"n": "Methoden der empirischen Sozialforschung", "d": "Forschungsdesign, statistische und kausale Analyse realer Daten mit Big-Data-Ansatz"}, {"n": "Grundlagen wissenschaftlichen Arbeitens", "d": "Forschungsfrage, Exposé, Literaturrecherche, Zitieren und wissenschaftliches Schreiben"}, {"n": "Intercultural Communication in Practice", "d": "Kulturmodelle, Stereotype, Critical Incidents und interviewbasiertes Lernportfolio"}]}, {"label": "Studienzweig Wirtschaftsinformatik", "items": [{"n": "Geschäftsprozessmanagement", "d": "BPMN-Modellierung, Prozesserhebung und -analyse, Prozess-Redesign, Process Mining"}, {"n": "Design von Informationssystemen", "d": "Requirements Engineering, Use Cases, UML-Klassen-/Sequenz-/Aktivitätsdiagramme, OCL, Testen"}, {"n": "Data and Knowledge Engineering", "d": "Relationale Datenbanken, Normalformen, SQL und Python + SQL; RDF, SPARQL, Knowledge Graphs"}, {"n": "Algorithmisches Denken und Programmierung", "d": "Programmieren in Python, Komplexität, Suchen und Sortieren, Rekursion, Bäume, Hashing"}, {"n": "Formale Grundlagen der Wirtschaftsinformatik", "d": "Mengenlehre, Kombinatorik, Graphentheorie, lineare Algebra und Logik"}, {"n": "Datenkommunikation und Rechnernetze", "d": "OSI-Modell, TCP/IP, HTTP, DNS, Routing und Ethernet; Wireshark- und Filius-Labs"}, {"n": "Data and Network Security", "d": "Kryptographie, TLS/IPsec, Passwörter, Firewalls und IDS, Zugriffskontrolle, Websicherheit"}, {"n": "Information Systems Project Governance and Management", "d": "Planung, Steuerung und Risikomanagement von IT- und Digitalisierungsprojekten"}, {"n": "Beschaffung, Logistik, Produktion", "d": "Beschaffung, Produktion und Logistik als Teile der Wertschöpfung"}, {"n": "Marketing", "d": "Käuferverhalten, Marktforschung, Segmentierung, Markenpolitik und Marketing-Mix"}, {"n": "Personal, Führung, Organisation", "d": "Personalmanagement, Führung und Organisationsgestaltung"}, {"n": "Wirtschafts- und Finanzpolitik", "d": "Aktuelle österreichische und europäische Finanzpolitik – Theorie und Praxis verbunden"}]}, {"label": "Spezialisierung: Data Science", "items": [{"n": "Data Processing 1 &amp; 2", "d": "Datenbereinigung und -integration in Python (CSV, JSON, RDF); Hadoop, Spark, Kafka; Datenrecht, Ethik, Algorithmic Bias"}, {"n": "Data Analytics", "d": "Statistical Learning in R: Regression, Logit, kNN, Naive Bayes, Bäume, k-Means; RMarkdown-Projekt"}, {"n": "Robotic Process Automation mit Machine Learning", "d": "Prozessautomatisierung mit dem Robot Framework, kombiniert mit Machine Learning und Text Mining"}, {"n": "Data Science Lab", "d": "End-to-End-Data-Science-Projekt mit dem Praxispartner UniCredit Bank Austria"}]}, {"label": "Spezialisierung: Decision Sciences", "items": [{"n": "Business Psychology I &amp; II", "d": "Einstellungen, Motivation, Gruppen und Führung; Nudging, Verhandlung, Identität, Emotionen, Entscheidungen"}, {"n": "Game Theory I: Strategic Behavior", "d": "Nash-Gleichgewicht, Rückwärtsinduktion, gemischte Strategien, Verhandeln, Kooperation"}, {"n": "Empirical Data Analysis", "d": "Kausale Inferenz in R: multiple Regression, Experimente, Differences-in-Differences, Regression Discontinuity"}, {"n": "Negotiation – Theory and Practice", "d": "Verhandlungsmodelle, kooperative Spieltheorie (Core, Shapley-Wert), Koalitionen, kognitive Verzerrungen"}]}] },
        { date:"09/2016 – 06/2022", school:"De La Salle Schule – Strebersdorf", org:"Wien, Österreich · Allgemeine Hochschulreife – Matura · Erhöhtes Anforderungsniveau: Informatik und Mathematik", note:"" },
        { date:"09/2009 – 06/2016", school:"Beijing Yuecai School", org:"Peking, China · Grundschule &amp; Mittelschule", note:"Drei Jahre in Folge unter den Top 5% aller Schüler Pekings; mehrfache Auszeichnung für besondere Leistungen im Bereich Musik und Literatur" }
      ]
    },
    certificates: {
      alias: "Qualitätsprüfung", title: "Zertifikate", verify: "Prüfen",
      groups: { ox:'University of Oxford', anthropic:'Anthropic', testdome:'TestDome', wu:'WU Wien' },
      items: [
        { cat:'ox', featured:true, title:"AI and Digital Transformation in Government", issuer:"Saïd Business School, University of Oxford · Dez 2026", badge:"Zertifikat", linkText:"Verifizieren →", linkHref:"https://certify.sbs.ox.ac.uk/c7aa990d-a7f2-4494-b8ed-48133d9b1f77" },
        { cat:'anthropic', title:"AI Fluency: Framework and Foundations", issuer:"Anthropic · Claude Academy · Dez 2026", badge:"Zertifikat", linkText:"Verifizieren →", linkHref:"https://academy.claude.com/verify/8183af0e6df66b9c7184d2253985bb5a" },
        { cat:'anthropic', title:"AI Fluency for Small Businesses", issuer:"Anthropic · Claude Academy · Dez 2026", badge:"Zertifikat", linkText:"Verifizieren →", linkHref:"https://academy.claude.com/verify/d14c197e10a8126da766c56124eb56fb" },
        { cat:'anthropic', title:"Claude 101", issuer:"Anthropic · Claude Academy · Dez 2026", badge:"Zertifikat", linkText:"Verifizieren →", linkHref:"https://academy.claude.com/verify/f60e9d362fb7fca1b140b376f434e8f6" },
        { cat:'testdome', title:"MS Excel", issuer:"TestDome · Öffentlicher Zertifizierungstest · Apr 2026", badge:"Top 10%", linkText:"Verifizieren →", linkHref:"https://www.testdome.com/certificates/7594f31557d44da59fead2ef1d11df88" },
        { cat:'testdome', title:"Power BI", issuer:"TestDome · Öffentlicher Zertifizierungstest · Jul 2026", badge:"Top 10%", linkText:"Verifizieren →", linkHref:"https://www.testdome.com/certificates/7a43f274101e44db801f1a567202cea7" },
        { cat:'wu', title:"Tandem Language Programm", issuer:"Sprachenzentrum der WU Wien · Chinesisch (Mandarin)–Deutsch · 2025", badge:"Zertifikat", linkText:"", linkHref:"" }
      ]
    },
    engagement: {
      alias: "Community-Modus", title: "Engagement & Aktivitäten",
      items: [
        { date:"09/2024 – 03/2025", role:"Sprachpartnerin", org:"Tandem Language Programm · Sprachenzentrum der WU Wien", loc:"Wien, Österreich",
          bullets:[
            "Begleitung eines internationalen Studenten beim Ausbau grundlegender Chinesischkenntnisse durch strukturierte Tandem-Lernsitzungen",
            "Systematische Fortschrittsdokumentation durch wöchentliches Logging sowie regelmäßige Updates zum Lernfortschritt"
          ], tag:"" },
        { date:"06/2023", role:"Freiwilligenarbeit – Social Care Aktionen", org:"ICF Wien", loc:"Wien, Österreich",
          bullets:[ "Ausgabe von Essens- und Hygienepaketen an obdachlose Menschen im Rahmen einer kirchlichen Hilfsinitiative" ], tag:"" }
      ]
    },
    skills: {
      alias: "Technische Daten", title: "Fähigkeiten & Kenntnisse",
      languagesLabel: "Sprachen",
      langs: [ {name:"Chinesisch", hi:"你好", tag:"Muttersprache"}, {name:"Deutsch", hi:"Hallo", tag:"C2"}, {name:"Englisch", hi:"Hello", tag:"C1"}, {name:"Spanisch", hi:"Hola", tag:"B1"} ],
      groups: [
        { label:"KI", pills:["LLM-as-a-Judge","RAG","LLM APIs","Power Automate","Microsoft Copilot","Google Gemini"] },
        { label:"Analytics", pills:["Power BI","Excel","Power Query"] },
        { label:"Programmierung &amp; Tools", pills:["Python","scikit-learn","Web Scraping","R","SQL","MySQL","SQLite","Robot Framework","HTML","CSS","PHP","MS Office"] },
        { label:"Business", pills:["Business Analysis","Geschäftsprozessmanagement","Projektplanung &amp; Organisation","Datenanalyse &amp; -aufbereitung"] },
        { label:"Interessen", pills:["Soziales Engagement","Kultureller Austausch","Persönlichkeitsentwicklung","Fitness"] }
      ]
    },
    contact: {
      headlineHTML: "Sprechen wir über <em>KI</em>, Daten oder das Leben.",
      form: { subject:"Betreff", message:"Ihre Nachricht", send:"E-Mail schreiben", copy:"Adresse kopieren", copied:"Kopiert", hint:"Öffnet Ihr E-Mail-Programm mit der fertigen Nachricht." },
      email: "guanai0912@gmail.com",
      location: "Wien, Österreich",
      linkedin: "linkedin.com/in/ai-guan-",
      github: "https://github.com/AiGuan01"
    },
    footer: { cv:"Vollständigen Lebenslauf herunterladen (PDF)", copyright:"© 2026 Ai Guan. Alle Rechte vorbehalten." }
  }
};

/* ---------- 2. Icon library ---------- */
const ICONS = {
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
  badge: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  letter: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="m9 15 2 2 4-4"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/><path d="M10 9h4v2.5c.7-1.4 2.2-2.5 4-2.5 3 0 5 2 5 5.5V21h-4v-6c0-1.7-.7-3-2.5-3S13 13.3 13 15v6h-4V9Z"/></svg>'
};

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 3. Render functions ---------- */
function renderStatic(lang){
  const c = CONTENT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const path = el.getAttribute('data-i18n');
    const val = getPath(c, path);
    if(val !== undefined) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-label]').forEach(el=> el.setAttribute('aria-label', getPath(c, el.dataset.i18nLabel)));
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    const path = el.getAttribute('data-i18n-html');
    const val = getPath(c, path);
    if(val !== undefined) el.innerHTML = val;
  });
}

function getPath(obj, path){
  return path.split('.').reduce((o,k)=> (o == null ? undefined : o[k]), obj);
}

function renderAbout(lang){
  document.getElementById('robot').alt = CONTENT[lang].about.robot;
  document.getElementById('specList').innerHTML = CONTENT[lang].about.spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
}

function renderJourney(lang){
  const c = CONTENT[lang].journey, root = document.getElementById('journey'), caps = document.getElementById('journeyCaps');
  const on = [...caps.children].findIndex(el => el.classList.contains('on'));
  c.cities.forEach((name, i) => root.dataset['city' + (i + 1)] = name);
  caps.innerHTML = c.stops.map(([title, text], i) => `
    <div class="journey-cap${i === Math.max(on, 0) ? ' on' : ''}">
      <h2${i ? '' : ' id="journeyTitle"'}>${title}</h2>
      <p>${text}</p>
      ${i === c.stops.length - 1 ? `<a href="travels.html">${c.link}</a>` : ''}
    </div>`).join('');
}

function renderAccordion(containerId, items, opts){
  const wasOpen = new Set();
  const container = document.getElementById(containerId);
  const firstRender = !container.children.length;
  [...container.children].forEach((el,i)=>{ if(el.classList.contains('open')) wasOpen.add(i); });

  container.innerHTML = items.map((item, i) => {
    const hasDetail = (item.bullets && item.bullets.length) || item.note;
    const openAttr = wasOpen.has(i) || (firstRender && i === 0) ? ' open' : '';
    const bulletsHTML = item.bullets && item.bullets.length
      ? `<ul>${item.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>` : '';
    const tagHTML = item.tag ? `<div class="xp-tag mono">${item.tag}</div>` : '';
    const noteHTML = item.note ? `<p>${item.note}</p>` : '';
    const courseGroupsHTML = item.courseGroups ? item.courseGroups.map(g => `
      <details class="course-group">
        <summary><span class="cg-label mono">${g.label}</span><span class="cg-count mono">${g.items.length}</span><span class="cg-chevron" aria-hidden="true"></span></summary>
        <div class="tech-tags course-tags">${g.items.map(c=>`<span class="course-chip" tabindex="0" data-tip="${String(c.d).replace(/"/g,'&quot;')}">${c.n}</span>`).join('')}</div>
      </details>`).join('') : '';

    if(opts.type === 'experience'){
      return `
      <div class="accordion-item${openAttr ? ' open' : ''}">
        <button class="accordion-trigger" type="button" aria-expanded="${openAttr ? 'true':'false'}">
          <span class="xp-date mono">${item.date}</span>
          <span class="xp-heading">
            <span class="xp-role">${item.org}${item.ref && opts.refLabel ? ` <span class="ref-badge mono">${ICONS.letter}${opts.refLabel}</span>` : ''}</span>
            <span class="xp-org mono">${item.role} <span class="loc">· ${item.loc}</span></span>
          </span>
          <span class="accordion-icon">${ICONS.plus}</span>
        </button>
        <div class="accordion-panel"><div class="accordion-panel-inner">
          <div class="accordion-body">
            <div></div>
            <div>${bulletsHTML}${tagHTML}</div>
          </div>
        </div></div>
      </div>`;
    }
    if(opts.type === 'projects'){
      const techHTML = item.tech && item.tech.length ? `<div class="tech-tags">${item.tech.map(t=>`<span>${t}</span>`).join('')}</div>` : '';
      return `
      <div class="accordion-item${openAttr ? ' open' : ''}">
        <button class="accordion-trigger" type="button" aria-expanded="${openAttr ? 'true':'false'}">
          <span class="xp-date mono">${item.status}</span>
          <span class="xp-heading">
            <span class="xp-role">${item.title}</span>
            <span class="xp-org mono">${item.subtitle}</span>
          </span>
          <span class="accordion-icon">${ICONS.plus}</span>
        </button>
        <div class="accordion-panel"><div class="accordion-panel-inner">
          <div class="accordion-body">
            <div></div>
            <div><p>${item.desc}</p>${techHTML}</div>
          </div>
        </div></div>
      </div>`;
    }
    // education
    return `
    <div class="accordion-item${openAttr ? ' open' : ''}">
      <button class="accordion-trigger" type="button" aria-expanded="${openAttr ? 'true':'false'}">
        <span class="xp-date mono">${item.date}</span>
        <span class="xp-heading">
          <span class="xp-role">${item.school}</span>
          <span class="xp-org mono">${item.org}</span>
        </span>
        <span class="accordion-icon">${ICONS.plus}</span>
      </button>
      <div class="accordion-panel"><div class="accordion-panel-inner">
        <div class="accordion-body edu-body">
          <div></div>
          <div>${noteHTML || '<p class="mono" style="opacity:.55">—</p>'}${courseGroupsHTML}</div>
        </div>
      </div></div>
    </div>`;
  }).join('');

  container.querySelectorAll('.accordion-trigger').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const item = btn.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}

function renderCertificates(lang){
  const { items, groups, verify } = CONTENT[lang].certificates;
  document.getElementById('certGrid').innerHTML = Object.entries(groups).map(([key, label]) => `
    <div class="issuer">
      <h3>${label}</h3>
      <ul>${items.filter(c => c.cat === key).map(c => `
        <li>
          <b>${c.title}${c.badge.startsWith('Top') ? ` <em>${c.badge}</em>` : ''}</b>
          <span>${c.issuer.split(' · ').pop()}</span>
          ${c.linkHref ? `<a href="${c.linkHref}" target="_blank" rel="noopener" aria-label="${c.linkText.replace(' →', '')}: ${c.title}">${verify}</a>` : ''}
        </li>`).join('')}
      </ul>
    </div>`).join('');
}

function renderSkills(lang){
  const s = CONTENT[lang].skills;
  document.getElementById('langGrid').innerHTML = s.langs.map(l => `
    <div class="lang-card">
      <span class="hi">${l.hi}</span>
      <h5>${l.name}</h5>
      <div class="tag mono">${l.tag}</div>
    </div>`).join('');
  document.getElementById('skillGroups').innerHTML = s.groups.map(g => `
    <div class="skill-card">
      <h4>${g.label}</h4>
      <div class="skill-pills">${g.pills.map(p=>`<span class="pill">${p}</span>`).join('')}</div>
    </div>`).join('');
}

function renderContact(lang){
  const c = CONTENT[lang].contact;
  document.getElementById('contactLinks').innerHTML = `
    <a href="mailto:${c.email}">${ICONS.mail} ${c.email}</a>
    <span>${ICONS.pin} ${c.location}</span>
    <a href="https://${c.linkedin}" target="_blank" rel="noopener">${ICONS.linkedin} LinkedIn</a>
    <a href="${c.github}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>
  `;
}

function renderMailForm(lang){
  const c = CONTENT[lang].contact, f = c.form, box = document.getElementById('mailForm');
  box.innerHTML = `
    <label>${f.subject}<input name="subject" required></label>
    <label>${f.message}<textarea name="body" rows="5" required></textarea></label>
    <div class="mail-actions">
      <button type="submit" class="btn solid">${f.send}</button>
      <button type="button" class="btn ghost" id="copyMail">${f.copy}</button>
    </div>
    <p>${f.hint}</p>`;
  box.onsubmit = e => {
    e.preventDefault();
    const q = k => encodeURIComponent(box.elements[k].value);
    location.href = `mailto:${c.email}?subject=${q('subject')}&body=${q('body')}`;
  };
  const copy = document.getElementById('copyMail');
  // fallback for visitors without a mail app
  copy.onclick = () => navigator.clipboard.writeText(c.email)
    .then(() => copy.textContent = f.copied, () => copy.textContent = c.email);
}

function renderAll(lang){
  renderStatic(lang);
  renderProof();
  renderAbout(lang);
  renderJourney(lang);
  renderAccordion('experienceList', CONTENT[lang].experience.items, { type:'experience', refLabel: CONTENT[lang].experience.refLabel });
  renderAccordion('educationList', CONTENT[lang].education.items, { type:'education' });
  renderAccordion('engagementList', CONTENT[lang].engagement.items, { type:'experience' });
  renderAccordion('projectsList', CONTENT[lang].projects.items, { type:'projects' });
  renderCertificates(lang);
  renderSkills(lang);
  renderContact(lang);
  renderMailForm(lang);
  refreshReveal();
}

/* ---------- 4. Language engine ---------- */
function setLanguage(lang){
  if(!CONTENT[lang]) lang = 'en';
  try { sessionStorage.setItem('ag-lang-session', lang); } catch(e){}
  document.querySelectorAll('.langswitch button').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  const cvPath = lang === 'de' ? 'assets/Ai-Guan-CV-DE.pdf' : 'assets/Ai-Guan-CV.pdf';
  const heroCv = document.getElementById('heroCvBtn');
  const footerCv = document.getElementById('footerCvBtn');
  if(heroCv) heroCv.href = cvPath;
  if(footerCv) footerCv.href = cvPath;
  renderAll(lang);
}

/* ---------- 5. Theme engine ---------- */
function initTheme(){
  const toggle = document.getElementById('themeToggle');
  const flip = ()=>{
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('ag-theme', isDark ? 'dark' : 'light');
  };
  toggle.addEventListener('click', ()=>{
    if(!document.startViewTransition || REDUCED.matches) return flip();
    const r = toggle.getBoundingClientRect(), at = `at ${r.left + r.width/2}px ${r.top + r.height/2}px`;
    document.documentElement.classList.add('theme-flip');
    const t = document.startViewTransition(flip);
    t.ready.then(()=> document.documentElement.animate(
      { clipPath: [`circle(0 ${at})`, `circle(150vmax ${at})`] },
      { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
    )).catch(()=>{});
    t.finished.finally(()=> document.documentElement.classList.remove('theme-flip'));
  });
}

/* ---------- Spot the real Ai ---------- */
const proof = { order: [], misses: 0, solved: false };
// eight robots: [head, eyes, hair, extra]; tile 8 is the portrait
const BOTS = [[14,'o',0,'antenna'],[30,'-',1,''],[6,'o',0,'ears'],[30,'o',1,'antenna'],[20,'v',0,'antenna'],[30,'v',1,'ears'],[10,'-',0,'ears'],[24,'o',1,'necklace']];
function botSVG([round, eye, hair, extra]){
  const eyes = { o:'<circle cx="40" cy="48" r="5"/><circle cx="60" cy="48" r="5"/>', '-':'<path d="M34 48h12M54 48h12"/>', v:'<path d="m34 50 6-6 6 6M54 50l6-6 6 6"/>' }[eye];
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${hair ? '<path class="hair" d="M22 100V46a28 30 0 0 1 56 0v54z"/>' : ''}
    ${extra === 'antenna' ? '<path class="line" d="M50 26V12"/><circle class="lamp" cx="50" cy="10" r="4"/>' : ''}
    ${extra === 'ears' ? '<path class="line" d="M22 44v14M78 44v14"/>' : ''}
    <path class="body" d="M18 100c0-14 12-20 32-20s32 6 32 20z"/>
    <rect class="head" x="28" y="26" width="44" height="46" rx="${Math.min(round, 22)}"/>
    <g class="eyes">${eyes}</g><path class="line" d="M42 62h16"/>
    ${extra === 'necklace' ? '<circle class="lamp" cx="50" cy="86" r="4"/>' : ''}
  </svg>`;
}
const proofText = () => CONTENT[document.documentElement.lang].hero.proof;
function renderProof(){
  const t = proofText();
  document.querySelectorAll('#proofGrid button').forEach(b => b.setAttribute('aria-label', b.dataset.tile === '8' ? t.human : `${t.bot} ${+b.dataset.tile + 1}`));
  document.getElementById('proofSay').textContent = proof.misses ? t.wrong[(proof.misses - 1) % t.wrong.length] : '';
  document.getElementById('stamp').textContent = proof.solved ? t.ok : '';
}
function dealProof(){
  proof.order = [...Array(9).keys()];
  for(let i = 8; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [proof.order[i], proof.order[j]] = [proof.order[j], proof.order[i]]; }
  document.getElementById('proofGrid').innerHTML = proof.order.map(n => `<button type="button" data-tile="${n}"${n === 8 ? ' class="human"' : ''}>${n === 8 ? '' : botSVG(BOTS[n])}</button>`).join('');
}
function initProof(){
  const btn = document.getElementById('proveBtn'), box = document.getElementById('proof'), grid = document.getElementById('proofGrid');
  const stamp = document.getElementById('stamp'), frame = box.parentElement;
  const show = open => { box.hidden = !open; frame.classList.toggle('playing', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', ()=>{
    if(!box.hidden) return show(false);
    Object.assign(proof, { misses: 0, solved: false });
    stamp.hidden = true;
    dealProof(); renderProof(); show(true);
    box.scrollIntoView({ block: 'nearest' });
  });
  grid.addEventListener('click', e=>{
    const tile = e.target.closest('button');
    if(!tile) return;
    if(tile.dataset.tile === '8'){
      proof.solved = true; proof.misses = 0;
      stamp.hidden = false; renderProof(); show(false); btn.focus({ preventScroll: true });
      return;
    }
    proof.misses++; renderProof();
    tile.classList.remove('no'); void tile.offsetWidth; tile.classList.add('no');
  });
  box.addEventListener('keydown', e=>{ if(e.key === 'Escape'){ show(false); btn.focus(); } });
}

/* ---------- 7. Navigation ---------- */
function initNav(){
  const navToggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  navToggle.addEventListener('click', ()=>{
    const open = drawer.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  drawer.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=>{
      drawer.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    });
  });

  const sections = ['about','experience','projects','education','engagement','certificates','skills','contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll('[data-nav-link]');

  const spy = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id = entry.target.id;
        navLinks.forEach(link=>{
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => spy.observe(s));
}

/* ---------- 8. Scroll reveal ---------- */
let revealObserver;
function refreshReveal(){
  const targets = document.querySelectorAll('.reveal:not(.is-visible)');
  targets.forEach((el, i)=>{
    if(el.classList.contains('reveal-stagger')){
      [...el.children].forEach((child, ci)=> child.style.setProperty('--i', ci));
    }
    revealObserver.observe(el);
  });
}
function initReveal(){
  revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  refreshReveal();
}

/* ---------- Course tooltips ---------- */
function initCourseTips(){
  const tip = document.createElement('div');
  tip.className = 'course-tip';
  tip.setAttribute('role','tooltip');
  document.body.appendChild(tip);
  let current = null;
  const show = (chip)=>{
    current = chip;
    tip.textContent = chip.dataset.tip;
    tip.classList.add('show');
    const r = chip.getBoundingClientRect();
    const tw = tip.offsetWidth, th = tip.offsetHeight, pad = 10;
    let left = r.left + r.width/2 - tw/2;
    left = Math.max(pad, Math.min(left, window.innerWidth - tw - pad));
    let top = r.top - th - 10;
    tip.classList.toggle('below', top < pad);
    if(top < pad) top = r.bottom + 10;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  };
  const hide = ()=>{ current = null; tip.classList.remove('show'); };
  document.addEventListener('mouseover', e=>{ const c = e.target.closest('.course-chip'); if(c) show(c); });
  document.addEventListener('mouseout', e=>{ const c = e.target.closest('.course-chip'); if(c && !c.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', e=>{ const c = e.target.closest('.course-chip'); if(c) show(c); });
  document.addEventListener('focusout', e=>{ if(e.target.closest('.course-chip')) hide(); });
  document.addEventListener('click', e=>{
    const c = e.target.closest('.course-chip');
    if(c){ current === c && tip.classList.contains('show') ? hide() : show(c); }
    else hide();
  });
  window.addEventListener('scroll', hide, { passive:true });
}

/* ---------- Language picker modal ---------- */
function initLangModal(){
  const modal = document.getElementById('langModal');
  if(!modal) return;
  let asked = false;
  try { asked = sessionStorage.getItem('ag-lang-asked') === '1'; } catch(e){}
  if(asked) return;
  const close = (lang)=>{
    if(lang) setLanguage(lang);
    modal.hidden = true;
    document.body.style.overflow = '';
    try { sessionStorage.setItem('ag-lang-asked','1'); } catch(e){}
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e)=>{ if(e.key === 'Escape') close(); };
  modal.querySelectorAll('[data-pick-lang]').forEach(btn=>{
    btn.addEventListener('click', ()=> close(btn.dataset.pickLang));
  });
  modal.addEventListener('click', (e)=>{ if(e.target === modal) close(); });
  document.addEventListener('keydown', onKey);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const first = modal.querySelector('[data-pick-lang="en"]');
  if(first) first.focus();
}

/* ---------- 9. Init ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  initNav();
  initProof();
  initReveal();
  initCourseTips();

  document.querySelectorAll('.langswitch button').forEach(btn=>{
    btn.addEventListener('click', ()=> setLanguage(btn.dataset.lang));
  });

  // Each new visit opens in English and asks which language to use;
  // within the same visit (e.g. a reload) the chosen language is kept.
  let sessionLang = null;
  try { sessionLang = sessionStorage.getItem('ag-lang-session'); } catch(e){}
  const asked = (()=>{ try { return sessionStorage.getItem('ag-lang-asked') === '1'; } catch(e){ return false; } })();
  setLanguage(asked && CONTENT[sessionLang] ? sessionLang : 'en');
  initLangModal();
});
