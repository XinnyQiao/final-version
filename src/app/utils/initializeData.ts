export function initializeData() {
  // 检查是否已经初始化
  const initialized = localStorage.getItem('dataInitialized');
  if (initialized) return;

  // 初始化公司数据
  const companies = [
    {
      id: '1',
      name: '阿里巴巴',
      category: 'tech',
      description: '中国领先的电子商务和云计算公司，旗下包括淘宝、天猫、阿里云等业务',
    },
    {
      id: '2',
      name: '字节跳动',
      category: 'tech',
      description: '全球领先的科技公司，旗下产品包括抖音、今日头条、TikTok等',
    },
    {
      id: '3',
      name: '腾讯',
      category: 'tech',
      description: '中国最大的互联网公司之一，业务涵盖社交、游戏、金融、云计算等领域',
    },
    {
      id: '4',
      name: '美团',
      category: 'ecommerce',
      description: '中国领先的本地生活服务平台，提供外卖、酒旅、电影等多项服务',
    },
    {
      id: '5',
      name: '京东',
      category: 'ecommerce',
      description: '中国最大的自营式电商企业，提供正品行货和优质服务',
    },
  ];

  // 初始化评价数据
  const reviews = [
    {
      id: '1',
      companyId: '1',
      companyName: '阿里巴巴',
      position: '前端开发工程师',
      rating: 4.5,
      pros: '技术氛围好，有很多学习机会，团队合作愉快，福利待遇不错。',
      cons: '工作压力较大，加班比较多，晋升竞争激烈。',
      workLifeBalance: 3,
      salary: 5,
      culture: 4,
      date: '2026-05-20',
      helpful: 15,
    },
    {
      id: '2',
      companyId: '2',
      companyName: '字节跳动',
      position: 'Java后端工程师',
      rating: 4.2,
      pros: '薪资待遇优厚，技术栈新，项目有挑战性，年轻化团队。',
      cons: '节奏快压力大，工作强度高，需要经常加班。',
      workLifeBalance: 2,
      salary: 5,
      culture: 4,
      date: '2026-05-18',
      helpful: 23,
    },
    {
      id: '3',
      companyId: '3',
      companyName: '腾讯',
      position: '产品经理',
      rating: 4.3,
      pros: '公司品牌好，平台大，发展空间广阔，员工关怀做得不错。',
      cons: '大公司流程较多，决策周期长，部门之间协作有时效率不高。',
      workLifeBalance: 4,
      salary: 4,
      culture: 5,
      date: '2026-05-15',
      helpful: 18,
    },
  ];

  // 初始化面试数据
  const interviews = [
    {
      id: '1',
      companyId: '3',
      companyName: '腾讯',
      position: 'Python开发工程师',
      difficulty: '中等',
      experience: '面试官很专业，整体体验不错。面试氛围比较轻松，会引导你思考。',
      process: '一共三轮：技术一面（算法+项目）、技术二面（系统设计）、HR面',
      questions:
        '算法题包括链表反转、二叉树遍历。项目问得比较深入，要准备好讲清楚技术细节。系统设计问了如何设计一个短链接系统。',
      result: '收到offer',
      date: '2026-05-15',
      helpful: 18,
    },
    {
      id: '2',
      companyId: '4',
      companyName: '美团',
      position: '算法工程师',
      difficulty: '困难',
      experience: '面试难度较高，对算法和数学基础要求很高。',
      process: '笔试 + 三轮技术面 + HR面',
      questions:
        '笔试考了动态规划和图论。面试问了推荐系统、机器学习算法、深度学习框架等。还有手写代码环节。',
      result: '进行中',
      date: '2026-05-22',
      helpful: 12,
    },
  ];

  localStorage.setItem('companies', JSON.stringify(companies));
  localStorage.setItem('companyReviews', JSON.stringify(reviews));
  localStorage.setItem('companyInterviews', JSON.stringify(interviews));
  localStorage.setItem('dataInitialized', 'true');
}
