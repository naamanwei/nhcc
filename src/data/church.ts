// Single source of truth for every church fact on the site.
// Change a fact here and every page that shows it updates.
// Bilingual values are { zh, en }.

export type L = { zh: string; en: string };

export const church = {
  name: { zh: '休斯顿北区华人教会', en: 'New Hope Christian Church' } as L,
  fullName: { zh: '休斯顿北区华人教会', en: 'New Hope Christian Church Woodlands' } as L,
  shortName: 'NHCC',
  founded: { zh: '2012年4月8日', en: 'April 8, 2012' } as L,
  tagline: {
    zh: '主里扎根，爱里兴旺',
    en: 'Rooted in Christ; Thriving in Love',
  } as L,
  welcome: {
    zh: '休斯顿北区华人教会成立于2012年4月8日，宗旨是爱神、爱人，服事 The Woodlands 及休斯顿北区的华人群体。我们的成员来自 The Woodlands、Spring、Huntsville、Tomball 等地的家庭与个人。不论您是基督徒还是慕道朋友，我们都诚挚地欢迎您和我们一起来敬拜真神。',
    en: 'New Hope Christian Church Woodlands was founded on April 8, 2012 to love God, love people, and serve the Chinese community of The Woodlands and North Houston. Our families come from The Woodlands, Spring, Huntsville, Tomball and beyond. Whether you follow Jesus or are just curious, you are warmly welcome to worship with us.',
  } as L,

  mission: {
    zh: '分享生命更新的恩典，传扬基督再来的盼望',
    en: 'To proclaim hope and share grace for life transformation in Christ.',
  } as L,
  vision: {
    title: { zh: '2021–2030 异象', en: '2021–2030 Vision' } as L,
    text: { zh: '主里扎根，爱里兴旺', en: 'Rooted in Christ; Thriving in Love' } as L,
    verse: { zh: '以弗所书 3:17', en: 'Ephesians 3:17' } as L,
    goals: [
      { zh: '建立属灵生命', en: 'Build up spiritual life' },
      { zh: '效法基督的爱', en: 'Imitate the love of Christ' },
      { zh: '扩展神的国度', en: "Expand God's kingdom" },
    ] as L[],
  },
  heritage: {
    title: { zh: '承先启后', en: 'Passing the Torch' } as L,
    text: {
      zh: '教会「承先启后」的异象，是要建立新一代愿意「分享生命更新的恩典，传扬基督再来的盼望」的人，栽培新一代属灵领袖，建立一个强大的宣教基地及外展中心。',
      en: 'As the beloved people of Christ, our vision is to equip a new generation of hope-proclaiming, grace-sharing, reproducing leaders, and to impact our generation as a mission base that plants hope-proclaiming, grace-sharing, reproducing churches for the glory of God.',
    } as L,
  },

  address: {
    street: '7575 Alden Bridge Dr',
    city: 'The Woodlands',
    state: 'TX',
    zip: '77382',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7575+Alden+Bridge+Dr%2C+The+Woodlands%2C+TX+77382',
    embedUrl: 'https://www.google.com/maps?q=7575+Alden+Bridge+Dr,+The+Woodlands,+TX+77382&output=embed',
  },
  phone: '832-663-0720',
  email: 'admin@nhcclife.org',
  officeHours: { zh: '周二至周五 上午9点至下午4点', en: 'Tue–Fri, 9 AM–4 PM' } as L,

  links: {
    youtube: 'https://www.youtube.com/@nhccwworship9816',
    // Uploads playlist of the channel above (UC… → UU…); always shows the newest video first.
    youtubeUploadsEmbed: 'https://www.youtube.com/embed/videoseries?list=UUVi7lxxoZ1LbmjHlSd5gMnA',
    give: 'https://nhcclife.tpsdb.com/Give/standard',
    touchpoint: 'https://nhcclife.tpsdb.com',
    // Weekly bulletins. The office replaces these two PDFs every weekend at the same address,
    // so the links never change.
    bulletin: {
      zh: 'https://nhcclife.org/english/wp-content/uploads/NHCC_%E4%B8%AD%E6%96%87%E5%91%A8%E6%8A%A5.pdf',
      en: 'https://nhcclife.org/english/wp-content/uploads/English-bulletin.pdf',
    } as L,
    appStore: 'https://apps.apple.com/app/id1592259685',
    googlePlay: 'https://play.google.com/store/apps/details?id=org.nhcclife.mobile',
    motherChurch: 'https://whcchome.org',
  },
};

export type Zoom = { id: string; passcode: string; label?: L };

export const services: { name: L; time: L; zoom: Zoom[] }[] = [
  {
    name: { zh: '华语崇拜', en: 'Chinese Worship' },
    time: { zh: '主日 上午 9:30–10:45', en: 'Sundays 9:30–10:45 AM' },
    zoom: [
      { id: '276 696 149', passcode: 'hope' },
      { id: '883 8138 9077', passcode: 'hope', label: { zh: '英文同步翻译', en: 'English interpretation' } },
    ],
  },
  {
    name: { zh: '英语崇拜', en: 'English Worship' },
    time: { zh: '主日 上午 11:15–12:30', en: 'Sundays 11:15 AM–12:30 PM' },
    zoom: [{ id: '906 507 290', passcode: 'hope' }],
  },
];

// The full Sunday morning, hour by hour.
export const sundaySchedule: { time: string; items: L[] }[] = [
  {
    time: '9:30–10:45',
    items: [
      { zh: '华语崇拜', en: 'Chinese Worship' },
      { zh: '英文成人主日学', en: 'English Adult Bible Study' },
      { zh: '青少年主日学', en: 'Youth Sunday School' },
    ],
  },
  {
    time: '11:15–12:30',
    items: [
      { zh: '英语崇拜', en: 'English Worship' },
      { zh: '中文成人主日学', en: 'Chinese Adult Sunday School' },
    ],
  },
  {
    time: '9:30–12:30',
    items: [{ zh: '儿童主日学（婴幼儿至六年级）', en: 'Kids Sunday School (infants–6th grade)' }],
  },
];

export type Person = { name: string; en: string; role: L; email?: string; photo?: string; bio?: L };

export const staff: Person[] = [
  {
    name: '何松坤',
    en: 'Stephen Ho',
    role: { zh: '主任牧师', en: 'Senior Pastor' },
    email: 'stephen@nhcclife.org',
    photo: '/images/staff-stephen-ho.jpg',
    bio: {
      zh: '何松坤牧师1965年受洗，1985年蒙神呼召事奉，毕业于台湾神学院获道学硕士，及美国正道福音神学院获教牧学博士学位。于2026年1月加入北区华人教会牧会。牧师与师母育有一女一子及三位孙女、一位孙子。',
      en: 'Pastor Stephen Ho was baptized in 1965 and called by God to ministry in 1985. He graduated from Taiwan Theological Seminary with a Master of Divinity and earned his Doctor of Ministry from Logos Evangelical Seminary. He joined NHCCW for pastoral ministry in January 2026. He and his wife have a daughter, a son, three granddaughters and a grandson.',
    },
  },
  {
    name: '魏弘维',
    en: 'Naaman Wei',
    role: { zh: '中文牧师', en: 'Chinese Pastor' },
    email: 'naaman@nhcclife.org',
    photo: '/images/staff-naaman-wei.jpg',
    bio: {
      zh: '魏弘维牧师成长于台湾台北，1996年赴美攻读商学硕士期间信主。2017年回应神的呼召，辞去工作投入全职事奉，2018年起在北区教会服事，2020年获正道福音神学院道学硕士学位。他与妻子林宛瑜育有一子一女。\n\n魏牧师盼望透过扎实的圣经教导与真诚的生命对话，帮助信徒将福音信仰融入家庭、职场与日常生活，在基督里不断更新生命，并活出神国度的呼召。',
      en: 'Pastor Naaman Wei grew up in Taipei, Taiwan, and came to faith in 1996 while pursuing an MBA in the United States. In 2017 he answered God’s call, left his career for full-time ministry, and has served at NHCC since 2018. He earned his Master of Divinity from Logos Evangelical Seminary in 2020. He and his wife, Emily Lin, have a son and a daughter.\n\nPastor Wei hopes that through solid Bible teaching and honest conversations about life, believers will weave their faith in the gospel into their families, their work and their everyday lives, be continually renewed in Christ, and live out the calling of God’s kingdom.',
    },
  },
  {
    name: '黄丽丝',
    en: 'Lie Sie Oei',
    role: { zh: '儿童主任', en: 'Children’s Director' },
    email: 'liesie@nhcclife.org',
    photo: '/images/staff-lie-sie-oei.jpg',
    bio: {
      zh: '黄丽丝主任在英国期间曾是专业的精神科护士，获得教育学课程与教学学士学位，并辅修中学（4–8年级）数学教学。她于2015年加入休斯顿北区华人教会开始事奉，2020年毕业于 Grace 神学院，获圣经研究硕士学位。她与先生 Kean Seng 育有四个孩子：Andrew、Sara、David 和 Joshua。',
      en: 'Lie Sie Oei is a trained psychiatric nurse from England. She holds a bachelor’s degree in Curriculum and Instruction with a minor in middle school mathematics, and a Master’s in Biblical Studies from Grace School of Theology. She joined the NHCC staff in 2015. She is married to Kean Seng and has four children: Andrew, Sara, David and Joshua.',
    },
  },
  {
    name: '岑均培',
    en: 'Jason Sham',
    role: { zh: '青少年特约传道', en: 'Youth Ministry Resident' },
    email: 'jason@nhcclife.org',
    bio: {
      zh: '岑均培毕业于达拉斯神学院，获得神学硕士学位；他还获得了美术学士学位。',
      en: 'Jason Sham graduated from Dallas Theological Seminary with a Master of Theology. He also holds a Bachelor of Fine Arts.',
    },
  },
];

export const council: { term: string; members: Person[] } = {
  term: '2026–2027',
  members: [
    { name: '欧尚黎', en: 'Shangli Ou', role: { zh: '长执会主席 · 敬拜事工', en: 'Council Chair · Chinese Worship' } },
    { name: '郭永健', en: 'YeongJen Kuo', role: { zh: '长老', en: 'Elder' } },
    { name: '刘法刚', en: 'Louis Liu', role: { zh: '会友事工（暂代）· 中文成人教育', en: 'Membership (interim) · Chinese Adult Education' } },
    { name: '胡云涛', en: 'Yuntao Hu', role: { zh: '总务事工', en: 'General Affairs' } },
    { name: '郑雅方', en: 'Yafang Cheng', role: { zh: '儿童事工', en: 'Children’s Ministry' } },
    { name: '陈健德', en: 'George Chan', role: { zh: '宣教事工', en: 'Missions' } },
    { name: '王晨女', en: 'Sue Wang', role: { zh: '财务事工', en: 'Treasury' } },
    { name: '单志平', en: 'Zhiping Shan', role: { zh: '小组事工', en: 'Small Groups' } },
    { name: '王晓龙', en: 'Xiaolong Wang', role: { zh: '家庭事工', en: 'Family Ministry' } },
    { name: '李建成', en: 'Kean Seng Lee', role: { zh: '英文事工', en: 'English Ministry' } },
    { name: '李向前', en: 'Xiangqian Li', role: { zh: '信息技术和媒体事工', en: 'IT & Media' } },
    { name: '邓福真', en: 'Furjen Deng', role: { zh: '关怀事工', en: 'Caring Ministry' } },
    { name: '王红', en: 'Catherine Wang', role: { zh: '青少年事工', en: 'Youth Ministry' } },
  ],
};

export type Ministry = {
  slug: 'kids' | 'youth' | 'adults' | 'marriage-family';
  name: L;
  eyebrow: L;
  intro: L;
  verse?: { text: L; ref: L };
  blocks: { title: L; body?: L; schedule?: L[]; contact?: { name: L; email?: string } }[];
  image: string;
};

export const ministries: Ministry[] = [
  {
    slug: 'kids',
    name: { zh: '儿童事工', en: 'Kids' },
    eyebrow: { zh: '婴幼儿至六年级', en: 'Infants through 6th grade' },
    intro: {
      zh: '每个主日上午，孩子们在安全、有爱的环境中认识神的话语，从小在主里扎根。',
      en: 'Every Sunday morning, kids learn God’s Word in a safe and loving place, putting down roots in Christ from an early age.',
    },
    image: '/images/kids.jpg',
    blocks: [
      {
        title: { zh: '主日时间表', en: 'Sunday schedule' },
        schedule: [
          { zh: '9:30–11:00 分班课程：学前–K、1–2年级、3–6年级', en: '9:30–11:00 Classes: Pre-K–K, grades 1–2, grades 3–6' },
          { zh: '11:00–11:15 户外活动', en: '11:00–11:15 Outdoor time' },
          { zh: '11:15–12:30 儿童崇拜', en: '11:15–12:30 Kids worship' },
        ],
      },
      {
        title: { zh: '各年龄班级', en: 'Classes for every age' },
        body: {
          zh: 'First Step（三岁以下）、学前至幼稚园、一至六年级。儿童主日学从上午9:30到12:30，与华语和英语崇拜同时进行。',
          en: 'First Step (under 3), Preschool–Kindergarten, and 1st–6th grade. Kids Sunday school runs 9:30 AM–12:30 PM, covering both the Chinese and English services.',
        },
        contact: { name: { zh: '黄丽丝 儿童主任', en: 'Lie Sie Oei, Children’s Director' }, email: 'liesie@nhcclife.org' },
      },
    ],
  },
  {
    slug: 'youth',
    name: { zh: '青少年事工', en: 'Youth' },
    eyebrow: { zh: '初中与高中', en: 'Middle & high school' },
    intro: {
      zh: '我们的异象是让学生认识基督，并使人认识基督：在团契中经历群体，在真道中遇见基督，并藉着一同研读和分享神的话语而生命改变。',
      en: 'Our vision is for students to know Christ and make Him known: to experience community, encounter Christ, and be transformed by studying and sharing God’s Word together.',
    },
    verse: {
      text: {
        zh: '我们务要认识耶和华，竭力追求认识他。',
        en: 'Let us know; let us press on to know the Lord.',
      },
      ref: { zh: '何西阿书 6:3', en: 'Hosea 6:3' },
    },
    image: '/images/youth.jpg',
    blocks: [
      {
        title: { zh: '聚会时间', en: 'When we meet' },
        schedule: [
          { zh: '周五 晚上 7:30–9:00 青少年团契', en: 'Fridays 7:30–9:00 PM Youth Fellowship' },
          { zh: '主日 上午 9:30–10:45 青少年主日学', en: 'Sundays 9:30–10:45 AM Sunday School' },
        ],
      },
      {
        title: { zh: '联络我们', en: 'Get in touch' },
        body: { zh: '欢迎带朋友一起来！', en: 'Bring a friend. Everyone is welcome.' },
        contact: { name: { zh: '岑均培 青少年特约传道', en: 'Jason Sham, Youth Ministry Resident' }, email: 'jason@nhcclife.org' },
      },
    ],
  },
  {
    slug: 'adults',
    name: { zh: '成人事工', en: 'Adults' },
    eyebrow: { zh: '主日学 · 青年团契', en: 'Sunday school · Young professionals' },
    intro: {
      zh: '在主日学和团契中，一同系统地学习圣经，在主里彼此扶持、一起成长。',
      en: 'Study Scripture together on Sunday mornings and grow alongside others who are following Jesus.',
    },
    image: '/images/adults.jpg',
    blocks: [
      {
        title: { zh: '新生命学苑（成人主日学）', en: 'Adult Sunday School' },
        schedule: [
          { zh: '主日 9:30–10:40 英文成人主日学（201教室）', en: 'Sundays 9:30–10:40 AM English Bible Study (Room 201)' },
          { zh: '主日 11:15–12:25 中文成人主日学（新生命学苑）', en: 'Sundays 11:15 AM–12:25 PM Chinese Sunday School' },
        ],
        contact: { name: { zh: '刘法刚 执事', en: 'Louis Liu, Deacon' } },
      },
      {
        title: { zh: '青年团契（YPF）', en: 'Young Professionals Fellowship (YPF)' },
        body: {
          zh: '为大学毕业后的青年专业人士而设，一起查经、分享生活。',
          en: 'For young professionals after college: Bible study, friendship and life together.',
        },
        contact: { name: { zh: '江晓杰', en: 'David Kong' }, email: 'davidkong@nhcclife.org' },
      },
    ],
  },
  {
    slug: 'marriage-family',
    name: { zh: '婚姻与家庭', en: 'Marriage & Family' },
    eyebrow: { zh: '夫妻 · 长辈', en: 'Couples · Seniors' },
    intro: {
      zh: '关怀夫妻与长辈，建立以基督为中心的家庭。',
      en: 'Caring for couples and seniors, and building Christ-centered homes.',
    },
    image: '/images/family.jpg',
    blocks: [
      {
        title: { zh: '青松团契', en: 'Seniors Fellowship' },
        schedule: [{ zh: '每月第一周的周四 上午 10:00（教会）', en: 'Thursday of the first week of each month, 10 AM at church' }],
        contact: { name: { zh: '王晓龙 执事', en: 'Xiaolong Wang, Deacon' } },
      },
    ],
  },
];

// Matches the small group list in the Chinese bulletin (周报), by area, with leaders' names.
// English ministry has no small groups; it gathers as the Koinonia fellowship instead.
export const smallGroups = {
  contact: { zh: '单志平 执事', en: 'Zhiping Shan, Deacon' } as L,
  when: { zh: '周五或周六', en: 'Fridays or Saturdays' } as L,
  areas: [
    { name: { zh: 'Spring 小组', en: 'Spring' } as L, leaders: ['纪辉', '徐啧良', '蒋立新'] },
    {
      name: { zh: 'The Woodlands 小组', en: 'The Woodlands' } as L,
      leaders: ['范萌', '魏兆安', '陈绍辉', '单志平', '刘法刚', '王晓龙', '余开异', '倪超'],
    },
    { name: { zh: 'Conroe/Huntsville 小组', en: 'Conroe / Huntsville' } as L, leaders: ['邓福真'] },
  ],
  english: {
    name: 'Koinonia',
    when: { zh: '每月两次 周六 在教会', en: 'Twice a month on Saturdays at church' } as L,
    contact: { name: { zh: '李建成', en: 'Kean Seng Lee' } as L, email: 'keanseng@nhcclife.org' },
  },
  // Online tools for group leaders, shown at the bottom of the Small Groups page.
  tools: [
    {
      title: { zh: '敬拜领袖助手', en: 'Worship Leader Assistant' } as L,
      body: {
        zh: '上传 PDF 乐谱或贴上 YouTube 链接，自动整理成 PowerPoint 歌词投影片；也可以按经文、讲道笔记或聚会主题推荐诗歌。',
        en: 'Upload sheet music PDFs or paste YouTube links to get PowerPoint lyric slides, or find songs that fit a passage, sermon notes or theme.',
      } as L,
      url: 'https://worshipleadassistant-production.up.railway.app/',
    },
  ],
};

export const outreach = {
  contact: { zh: '陈健德 执事', en: 'George Chan, Deacon' } as L,
  local: [
    {
      title: { zh: '公园早餐', en: 'Breakfast in the Park' },
      body: { zh: '在 Conroe 的 Lewis Park 为无家可归的朋友预备早餐与关怀。', en: 'Serving breakfast and friendship to neighbors experiencing homelessness at Lewis Park in Conroe.' },
    },
    {
      title: { zh: '光盐社', en: 'Light & Salt' },
      body: { zh: '透过光盐社的社区服务，在生活中活出基督的爱。', en: 'Community service through the Light & Salt society, showing Christ’s love in practical ways.' },
    },
    {
      title: { zh: '探访关怀', en: 'Visitation' },
      body: { zh: '探访住院及在家的弟兄姐妹，为他们祷告。', en: 'Visiting and praying with people in the hospital and at home.' },
    },
  ],
  missions: [
    { place: { zh: '肯尼亚', en: 'Kenya' }, body: { zh: '短宣队支持肯尼亚北部的教会建立。', en: 'Short-term teams supporting church planting in northern Kenya.' } },
    { place: { zh: '台湾', en: 'Taiwan' }, body: { zh: '短期宣教与当地教会同工。', en: 'Short-term mission alongside local churches.' } },
    { place: { zh: '越南', en: 'Vietnam' }, body: { zh: '短期宣教。', en: 'Short-term mission.' } },
    { place: { zh: '德州 Rio Grande Valley', en: 'Rio Grande Valley, TX' }, body: { zh: '与 McAllen 大河谷浸信会合办暑期圣经学校及圣诞福音活动。', en: 'Vacation Bible School and Christmas outreach with Rio Grande Valley Baptist in McAllen.' } },
    { place: { zh: '西德州', en: 'West Texas' }, body: { zh: '十二月探访与短宣。', en: 'December visits and short-term mission.' } },
  ],
};

export const care = {
  contact: { zh: '邓福真 执事', en: 'Furjen Deng, Deacon' } as L,
  prayerMeeting: {
    title: { zh: '2026–2030 教会扩展祷告会', en: '2026–2030 Church Expansion Prayer Meeting' } as L,
    when: { zh: '每月一次 周三 晚上 7:30–8:30', en: 'Monthly on Wednesdays, 7:30–8:30 PM' } as L,
    zoom: { id: '879 4185 5655', passcode: 'hope' },
  },
};

// Dated events, from the weekly bulletins. Past events hide themselves automatically (Houston time).
// - endDate: last day of an event that runs for several days or weeks.
// - openEnded: a program with no announced end; it stays up until removed here.
// Once a multi-day or open-ended event has started, its card says "Ongoing" and moves behind upcoming ones.
export type ChurchEvent = {
  date: string; endDate?: string; openEnded?: boolean;
  time?: L; title: L; body?: L; image?: string; link?: string; linkLabel?: L;
};

export const events: ChurchEvent[] = [
  {
    date: '2026-12-06',
    endDate: '2027-02-28',
    time: { zh: '主日 上午 11:15–12:25 · 至2月28日', en: 'Sundays 11:15 AM–12:25 PM · through Feb 28' },
    title: { zh: '冬季新生命学苑', en: 'Winter Chinese Sunday School' },
    body: {
      zh: '每日研经释义（200教室）、以西结书（201教室）、ReEngage 夫妻课程（牧师办公室）。',
      en: 'Classes in Chinese: Daily Bible Study (Room 200), Ezekiel (Room 201), and ReEngage for married couples (Pastor’s office).',
    },
    image: '/images/groups-hero.jpg',
    link: 'https://forms.gle/M82tVX7TGxQPSWd18',
    linkLabel: { zh: '报名', en: 'Sign Up' },
  },
  {
    date: '2027-01-01',
    time: { zh: '周五 晚上 6:00–9:00 · 200教室', en: 'Friday 6:00–9:00 PM · Room 200' },
    title: { zh: '英文堂 2027 禁食祷告会', en: 'English Congregation 2027 Fast and Prayer' },
    body: {
      zh: '晚上6:00一同结束禁食，随后一起祷告，寻求神在2027年的引导与祝福。',
      en: 'We break our fast together at 6:00 PM, then pray for God’s guidance and blessing for 2027.',
    },
    image: '/images/prayer.jpg',
  },
  {
    date: '2027-01-01',
    title: { zh: '元旦假期安排', en: 'New Year’s Day Schedule' },
    body: {
      zh: '教会办公室1月1日休息。青少年与儿童周五聚会暂停一次，1月8日恢复。主日午餐12月27日暂停，一月恢复。',
      en: 'The church office is closed January 1. Friday youth and children’s programs take a break and resume January 8. Sunday lunch is paused December 27 and returns in January.',
    },
    image: '/images/contact-hero.jpg',
  },
  {
    date: '2027-01-03',
    time: { zh: '主日 · 200教室', en: 'Sunday · Room 200' },
    title: { zh: '英文堂每月午餐庆祝', en: 'English Congregation Monthly Lunch' },
    body: {
      zh: '请自备午餐，一同庆祝生日与纪念日！',
      en: 'Bring your lunch and celebrate birthdays and anniversaries with us!',
    },
    image: '/images/groups-hero.jpg',
  },
  {
    date: '2027-01-07',
    time: { zh: '周四 上午 10:00–下午 1:00', en: 'Thursday 10:00 AM–1:00 PM' },
    title: { zh: '青松团契 · 健康讲座', en: 'Seniors Fellowship: Health Talk' },
    body: {
      zh: '讲座主题「人为什么会生病，能预防吗？」欢迎长辈们来参加。',
      en: '“Why do people get sick, and can it be prevented?” All seniors are welcome.',
    },
    image: '/images/family.jpg',
  },
  {
    date: '2027-01-07',
    openEnded: true,
    time: { zh: '每周四 上午 9:00–中午 12:00 · 1月7日开始', en: 'Thursdays 9 AM–12 PM · starts January 7' },
    title: { zh: 'Mother’s Day Out 幼儿课程', en: 'Mother’s Day Out' },
    body: {
      zh: '欢迎2–4岁幼童报名，教会与社区家庭均可参加。费用与报名详情请洽儿童主任黄丽丝。',
      en: 'For ages 2–4, open to church and community families. Contact Children’s Director Lie Sie Oei for fees and registration.',
    },
    image: '/images/kids.jpg',
    link: 'mailto:liesie@nhcclife.org',
    linkLabel: { zh: '联络黄丽丝', en: 'Email Lie Sie' },
  },
  {
    date: '2027-01-09',
    time: { zh: '周六 · 教会', en: 'Saturday · at church' },
    title: { zh: 'Koinonia 英文团契', en: 'Koinonia Fellowship' },
    body: { zh: '每月两次周六在教会聚会，欢迎大家参加！', en: 'Meets twice monthly on Saturdays at church. All are welcome!' },
    image: '/images/group.jpg',
    link: 'mailto:keanseng@nhcclife.org',
    linkLabel: { zh: '联络李建成', en: 'Email Kean Seng' },
  },
  {
    date: '2027-01-11',
    openEnded: true,
    time: { zh: '每周一、三 上午 10:00–中午 12:00 · 1月11日开始', en: 'Mondays & Wednesdays 10 AM–12 PM · starts January 11' },
    title: { zh: 'ESL 英语课程', en: 'ESL Classes' },
    body: {
      zh: '日常生活会话、美国文化与生活常识、公民考试预备，并有免费儿童看顾。详情请洽邓福真姊妹（281-799-7574）或林天娜姊妹（936-703-0039）。',
      en: 'Everyday conversation, American culture and daily life, and citizenship test prep, with free childcare. Contact Furjen Deng (281-799-7574) or Sister Tina (936-703-0039).',
    },
    image: '/images/adults.jpg',
  },
];

// Weekly rhythm, shown alongside dated events.
export const weekly: { day: L; time: L; title: L; href: string; image: string }[] = [
  { day: { zh: '主日', en: 'Sunday' }, time: { zh: '上午 9:30', en: '9:30 AM' }, title: { zh: '华语崇拜', en: 'Chinese Worship' }, href: 'attend', image: '/images/worship.jpg' },
  { day: { zh: '主日', en: 'Sunday' }, time: { zh: '上午 11:15', en: '11:15 AM' }, title: { zh: '英语崇拜', en: 'English Worship' }, href: 'attend', image: '/images/worship-2.jpg' },
  { day: { zh: '周五', en: 'Friday' }, time: { zh: '晚上 7:30', en: '7:30 PM' }, title: { zh: '青少年团契', en: 'Youth Fellowship' }, href: 'youth', image: '/images/youth.jpg' },
];

export const giving = {
  funds: [
    { zh: '经常费', en: 'General Fund' },
    { zh: '差传', en: 'Missions' },
    { zh: '建堂', en: 'Building Fund' },
    { zh: '慈惠', en: 'Benevolence' },
  ] as L[],
  zelle: 'offering@nhcclife.org',
  checkPayee: 'New Hope Christian Church (NHCC)',
  contactEmail: 'offering@nhcclife.org',
  dafProviders: ['Fidelity', 'Bank of America', 'Wells Fargo', 'T. Rowe Price'],
};

// Statement of faith, word for word as approved by the church. Do not paraphrase.
export const beliefs: { title: L; body: L }[] = [
  {
    title: { zh: '三位一体的神', en: 'The Triune God' },
    body: {
      zh: '独一全能的神，天地万物和人类的创造主，乃是自有永有的圣父、圣子、圣灵三位一体。',
      en: 'One God, Creator of the universe, eternally existent in three persons: Father, Son, and Holy Spirit.',
    },
  },
  {
    title: { zh: '耶稣基督', en: 'Jesus Christ' },
    body: {
      zh: '耶稣基督是神的独生子，道成肉身，神人二性在一位格里，从圣灵感孕，为童贞女马利亚所生。衪被钉死于十字架上，流血为人赎罪，复活、升天成为神与人之间的中保。',
      en: 'Jesus Christ is the only begotten Son of God, God and Man in one person, born of the Virgin Mary, the Word incarnate. He died on the cross to atone for the sins of man. He resurrected and ascended to be the mediator between God and man.',
    },
  },
  {
    title: { zh: '圣灵', en: 'The Holy Spirit' },
    body: {
      zh: '圣灵是所有信徒的保惠师。衪感动世人知罪悔改，永与信徒同住，引导信徒明白真理得胜成圣。',
      en: 'The Holy Spirit is the Comforter to believers. He convicts people of sin, brings repentance, indwells in believers forever, leads people into truth, and sanctifies the believer.',
    },
  },
  {
    title: { zh: '圣经', en: 'The Bible' },
    body: {
      zh: '圣经全部六十六卷是写成之神的话语，都是神所默示的，完全无误，永不改变，为基督徒信仰及生活之唯一准则。',
      en: 'The 66 books of the Bible are the Word of God. They are inspired, inerrant, authoritative, and the sole standard for Christian doctrine and living.',
    },
  },
  {
    title: { zh: '救恩', en: 'Salvation' },
    body: {
      zh: '人是神照衪自己形像造的。因罪以致败坏，必须藉圣灵重生并信靠耶稣基督，罪得赦免，方能得着永恒的救恩。',
      en: 'God created man in His image. Man has fallen into depravity because of sin. Man can only be saved from his sin and enter the kingdom of God through faith in Christ.',
    },
  },
  {
    title: { zh: '婚姻', en: 'Marriage' },
    body: {
      zh: '婚姻是神在创造人类时所设立的，一男一女、一夫一妻、一生一世、为了成就人的祝福和神的荣耀。',
      en: 'Marriage is instituted by God from the creation of humanity as the life-long union of one man with one woman for the blessing of people and the glory of God.',
    },
  },
  {
    title: { zh: '教会', en: 'The Church' },
    body: {
      zh: '教会是基督的身体，包括所有重生得救的信徒。基督是教会的元首。教会是神的家，为要遵行神的旨意，完成神所赐的使命来荣耀祂。',
      en: 'The Church is the body of Christ and consists of all born-again Christians. Christ is the Head of His Church, the household of God.',
    },
  },
  {
    title: { zh: '基督再来', en: 'Christ’s Return' },
    body: {
      zh: '耶稣基督必再来建立永世的国度，将来世人都必复活，信衪进入永生，不信的人进入永刑。',
      en: 'Jesus Christ will return to establish His eternal kingdom. All people will rise and be judged: the believers into eternal life and the nonbelievers into eternal damnation.',
    },
  },
];

export const history: { year: string; text: L }[] = [
  {
    year: '2003',
    text: {
      zh: '张志民和许多青夫妇在春城（Spring）设立了北区的第一个小组。',
      en: 'John and Sophia started the first small group in North Houston, in Spring.',
    },
  },
  {
    year: '2005',
    text: {
      zh: '在休斯顿西区中国教会（WHCC）汪永龙夫妇带领下，从 Spring 张志民小组分出部分组员，在赖天杰夫妇家成立了 The Woodlands 第一个小组。',
      en: 'Under the leadership of a couple from West Houston Chinese Church (WHCC), members of John and Sophia’s small group in Spring started the first small group in The Woodlands, at the home of Jack Lai and his wife.',
    },
  },
  {
    year: '2009',
    text: {
      zh: '神正式赐下「扩展帐幕、植堂北区」的异象，藉着本地美国教会的扶持，北区团契开始了每月一次的联合敬拜赞美聚会，也同时设立儿童节目来牧养我们的下一代。',
      en: 'God formally gave us the vision to “enlarge the tent and plant a church in North Houston.” With the support of a local American church, the northern fellowship began a monthly joint worship and praise gathering, and started a children’s program to shepherd our next generation.',
    },
  },
  {
    year: '2011',
    text: { zh: '联合聚会迁至 Faith Bible Church。', en: 'Joint worship moved to Faith Bible Church.' },
  },
  {
    year: '2012',
    text: {
      zh: '4月1日，在母会休斯顿西区中国教会的差遣和祝福之下，休斯顿北区华人教会（NHCCW）于4月8日（复活节主日）正式成立。',
      en: 'On April 1, our mother church, West Houston Chinese Church, sent us out with its blessing, and on April 8, Easter Sunday, New Hope Christian Church Woodlands (NHCCW) was officially founded.',
    },
  },
  {
    year: '2015',
    text: {
      zh: '6月1日，神带领我们进入了环境优美的 7575 Alden Bridge 场地，更为我们预备了教会领袖和教牧同工。',
      en: 'On June 1, God led us to our home at 7575 Alden Bridge, in its beautiful surroundings, and prepared church leaders and pastoral staff for us as well.',
    },
  },
  {
    year: '2019',
    text: {
      zh: '9月22日，北区教会成为财务与会务完全自治的独立教会。',
      en: 'On September 22, NHCC became an independent church, fully self-governing in its finances and church affairs.',
    },
  },
  {
    year: '2021',
    text: {
      zh: '祝华达牧师完成北区教会的植堂使命荣退。魏弘维传道承接牧养使命，在新冠疫情期间与各小组一同领受「主里扎根，爱里兴旺」的异象，带领中文部在挑战中扎根成长。',
      en: 'Having completed his church-planting mission at NHCC, Pastor Chu retired. Minister Naaman took up the work of shepherding. During the COVID-19 pandemic he and the small groups received the vision “Rooted in Christ; Thriving in Love” together, and he led the Chinese congregation to put down roots and grow through the challenges.',
    },
  },
  {
    year: '2023',
    text: {
      zh: '12月，北区教会透过加速还款计划，提前三年半还清所有贷款，成为无债务教会，见证神一路的信实、恩典与供应。',
      en: 'In December, through an accelerated repayment plan, NHCC paid off all its loans three and a half years early and became debt-free, a testimony to God’s faithfulness, grace and provision all along the way.',
    },
  },
  {
    year: '2024',
    text: {
      zh: '6月1日，在六位牧师的按手与祝福下，魏弘维传道被按立为牧师，继续承担牧养群羊、传扬福音的使命。',
      en: 'On June 1, with the laying on of hands and blessing of six pastors, Minister Naaman was ordained as a pastor, continuing his calling to shepherd the flock and proclaim the gospel.',
    },
  },
  {
    year: '2026',
    text: {
      zh: '1月1日，何松坤牧师就任主任牧师，带领中英文堂在基督里同心建造、携手成长，共同迈向教会使命的新篇章。',
      en: 'On January 1, Pastor Stephen Ho took office as Senior Pastor, leading the Chinese and English congregations to build together in Christ, grow side by side, and step into a new chapter of the church’s mission.',
    },
  },
];
