import profileImage from '../assets/dmytro_varich.jpeg';

export const profile = {
  name: 'Dmytro Varich',
  profileImage,
}

export const tabs = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'articles', label: 'Articles' },
  { id: 'connect', label: 'Connect' },
];

export const about = {
  introduction: 'I have a technical background and an interest in developing and managing projects across various fields. My areas of interest include product management, software development, robotics, and creative work.',
  education: [
    {
      institution: 'Technical University of Košice',
      description: 'Bachelor\'s degree in Robotics and Artificial Intelligence (2023 - 2026)',
    },
    {
      institution: 'Kharkiv Radio Technical Vocational College',
      description: 'Junior Specialist in Computer Engineering (2019 - 2023)',
    }
  ],
  experience: [
    {
      role: 'Freelance Developer',
      company: 'Freelance',
      period: '2026 – Present',
      description: 'Creating software projects and tailored solutions for clients.',
    },
    {
      role: 'AI Automation Specialist',
      company: 'Gravity Smart Home',
      period: '2025 – 2026',
      description: 'Designed and implemented business process automations using n8n, Telegram bots, web applications, and third-party API integrations.',
    }
  ],
  volunteering: {
    "role": "Volunteer",
    "company": "Spletinnya",
    "period": "2026 – Present",
    "description": "Volunteering in the production of camouflage nets to support Ukrainian Armed Forces. Contributing time and effort to a community-driven initiative supporting Ukraine's defenders during the war. Engaging in community projects and initiatives."
  },
  languages: [ 
  {
    "name": "Ukrainian",
    "level": "Native"
  }, {
    "name": "Russian",
    "level": "Fluent"
  },
  {
    "name": "English",
    "level": "Intermediate"
  },
  {
    "name": "Slovak",
    "level": "Intermediate"
  }],
  interests: ["Technology", "Creativity", "Healthy lifestyle", "Social Impact", "Networking"],
}

export const projects = [
  {
    title: 'nmvr-lidar-mapping',
    description: 'ROS 2 project for autonomous aerial mapping using LiDAR to create 3D maps of different environments and terrains.',
    link: 'https://github.com/dmytro-varich/nmvr-lidar-mapping',
    tags: [
      'Robotics', 'ROS2', 'QGControl', 'PX4 Autopilot', 'OctoMap', 'LiDAR', 'Python', 'Gazebo', 'RViz', 'Docker'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'webots_ros2_tesla_slam',
    description: 'Tesla ROS2 interface for Webots using Cartographer and Nav2.',
    link: 'https://github.com/dmytro-varich/webots_ros2_tesla_slam',
    tags: [
      'Robotics', 'ROS2', 'Webots', 'Cartographer', 'Nav2', 'Python'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Bug2-Algorithm-Webots-Bot',
    description: 'This project demonstrates the implementation of classical Bug 2 navigation algorithms in a simulated environment using Webots, including the development of a custom robot model and a designed simulation environment with obstacles.',
    link: 'https://github.com/dmytro-varich/Bug2-Algorithm-Webots-Bot',
    tags: [
      'Robotics', 'Webots', 'Python', 'Navigation'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'AI-Resume-Creator',
    description: 'AI-powered web app that automatically generates resumes based on GitHub or LinkedIn profiles using LLM.',
    link: 'https://github.com/dmytro-varich/AI-Resume-Creator',
    tags: [
      'Python', 'Docker', 'C#', 'Azure', 'AWS', 'Ollama', 'React', 'API', 'PostgreSQL'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'KeyCRM-Streamlit-Analytics',
    description: 'A Streamlit app for KeyCRM analytics with interactive dashboards and clear data visualizations.',
    link: 'https://github.com/dmytro-varich/KeyCRM-Streamlit-Analytics',
    tags: [
      'Python', 'Streamlit', 'Analytics', 'Data Visualization', 'Dashboard', 'KeyCRM'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Telegram-Social-Network-Database',
    description: 'Modeling the database structure based on an analysis of the Telegram messenger. Developing an ER diagram and relational schema, and directly creating the database using Oracle SQL language. Additionally, executing queries and other commands to understand and demonstrate our knowledge in practice.',
    link: 'https://github.com/dmytro-varich/Telegram-Social-Network-Database',
    tags: [
      'PostgreSQL', 'Database Design', 'ORACLE SQL', 'ER Diagram', 'Relational Schema'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'hr-employee-attrition-crispdm',
    description: 'Employee attrition prediction and retention prioritization on the HR Employee Attrition dataset, using classification (Logistic Regression, Random Forest, SVM) and clustering (K-Means, K-Modes) following the CRISP-DM methodology.',
    link: 'https://github.com/dmytro-varich/nmvr-lidar-mapping',
    tags: [
      'Knowledge Discovery', 'CRISP-DM', 'Python', 'K-Means', 'K-Modes', 'Logistic Regression', 'Random Forest', 'SVM'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'ML-AQ11-Rule-Generation',
    description: 'Implementation of the AQ11 algorithm for rule generation in the field of machine learning. The primary task of this project is to classify whether a bank client will subscribe to a term deposit or not, taking into account crucial attributes such as age, occupation, education, and others.',
    link: 'https://github.com/dmytro-varich/ML-AQ11-Rule-Generation',
    tags: [
      'Python', 'Machine Learning', 'AQ11 Algorithm', 'Rule Generation', 'Classification', 'Bank Marketing Dataset'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Neural-Network-Stock-Price-Forecasting',
    description: 'This repository showcases the implementation of a Neural Network for stock price forecasting using historical market data. Dive into the world of deep learning and explore how neural networks can contribute to predicting stock prices based on historical trends.',
    link: 'https://github.com/dmytro-varich/Neural-Network-Stock-Price-Forecasting',
    tags: [
      'Python', 'Machine Learning', 'Neural Networks', 'Stock Price Forecasting', 'Time Series Analysis'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Linear-Regression-for-Stock-Price-Prediction',
    description: 'Utilizing linear regression for accurate forecasting, this Jupyter Notebook-based exploration encompasses theory, dataset analysis, and model implementation, offering a holistic journey from concept to conclusion.',
    link: 'https://github.com/dmytro-varich/Linear-Regression-for-Stock-Price-Prediction',
    tags: [
      'Python', 'Machine Learning', 'Linear Regression', 'Stock Price Forecasting', 'Time Series Analysis'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Magic-Sort-Web-Game',
    description: 'A minimalist color water sorting web game built with Vue 3 and Vite, hosted on GitHub Pages.',
    link: 'https://github.com/dmytro-varich/Magic-Sort-Web-Game',
    tags: [
      'HTML', 'CSS', 'JavaScript', 'Vue 3', 'Vite', 'GitHub Pages'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'WorkTimer',
    description: 'Web time tracker that tracks work sessions with play/pause/stop/restart, automatically logs intervals, keeps a persistent history, supports a multilingual and accessible UI, and generates one‑click copyable summaries.',
    link: 'https://github.com/dmytro-varich/WorkTimer',
    tags: [
      'HTML', 'CSS', 'JavaScript', 'i18n', 'LocalStorage'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Website-Demo-Varich-Journal',
    description: 'Semester project for the «Web Technologies» course (2nd year, TUKE). The topic of the project is the creation of a personal online web magazine.',
    link: 'https://github.com/dmytro-varich/Website-Demo-Varich-Journal',
    tags: [
      'HTML', 'CSS', 'JavaScript', 'AJAX', 'DOM Manipulation', 'Client Side Routing', 'Google Sign-In', 'LocalStorage', 'Mustache JS'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Sentiment-Analysis-Web-App',
    description: 'This project focuses on Sentiment Analysis as part of an assignment for the Fundamentals of Cloud Technologies course. The objective is to develop a functional web application, analyze user input for sentiment (positive, neutral, or negative), and later containerize the application using Docker.',
    link: 'https://github.com/dmytro-varich/Sentiment-Analysis-Web-App',
    tags: [
      'HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI', 'NLTK', 'Docker'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Tg-Message-Listener',
    description: 'Asynchronous telegram parser with http api, which collects message history from chats/channels and sends to webhook, while simultaneously launching a background live listener to monitor new messages in real time.',
    link: 'https://github.com/dmytro-varich/Tg-Message-Listener',
    tags: [
      'Python', 'Telegram', 'Telethon', 'Parser', 'Async'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Tg-Member-Collector',
    description: 'Telegram Parser for searching groups by keywords and parsing their members (names, usernames, phone numbers, and bios), along with a repository for server deployment.',
    link: 'https://github.com/dmytro-varich/Tg-Member-Collector',
    tags: [
      'Python', 'Telegram', 'Telethon', 'Async'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Tg-Freelance-Watcher',
    description: 'A Telegram client based on the Telethon library, designed for monitoring and forwarding job postings from freelance platforms (Freelancehunt, Weblancer). The project supports fetching jobs via RSS feeds, as well as simple message forwarding from one Telegram chat or channel to a target group.',
    link: 'https://github.com/dmytro-varich/Tg-Freelance-Watcher',
    tags: [
      'Python', 'Telegram', 'Telethon', 'Async', 'RSS'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Tg-Meme-Forwarder',
    description: 'Telegram client that automatically forwards messages from selected channels to the target channel using Telethon. Supports viewing and editing the list of sources via simple commands. Designed to automate content forwarding and conveniently manage channels.',
    link: 'https://github.com/dmytro-varich/Tg-Meme-Forwarder',
    tags: [
      'Python', 'Telegram', 'Telethon', 'Async'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Perfect-Telegram-Bot',
    description: 'Perfect Bot is your personal assistant for tracking nutrition and achieving healthy lifestyle goals. It is designed for those who want to easily manage their diet, monitor their intake of calories, proteins, fats, and carbohydrates, and achieve their fitness goals.',
    link: 'https://github.com/dmytro-varich/Perfect-Telegram-Bot',
    tags: [
      'Telegram', 'Python', 'aiogram3', 'SQLite'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Ukrainian-Patrol-Telegram-Bot',
    description: 'An open-source Telegram bot that automatically filters messages, helping to create a positive and exclusively Ukrainian-speaking environment in groups. The bot blocks messages in Russian, ensuring purity and compliance with Ukrainian-language standards.',
    link: 'https://github.com/dmytro-varich/Ukrainian-Patrol-Telegram-Bot',
    tags: [
      'Telegram', 'Python', 'aiogram3', 'pymorphy3'
    ],
    tagColor: '#0088FF',
  },
  {
    title: 'Hangman-Telegram-Bot',
    description: 'Hangman is a game in which you have to guess the word by letters. The guessed letters are revealed in the riddled word, with an unsuccessful attempt, the next part of the gallows is drawn. The game ends if a player guesses the word or another player draws the entire gallows.',
    link: 'https://github.com/dmytro-varich/Hangman-Telegram-Bot',
    tags: [
      'Telegram', 'Python', 'aiogram2'
    ],
    tagColor: '#0088FF',
  },
]

export const articles = [
  {
    title: 'Acceleration of Robot Sensor Data Processing Using NVIDIA Isaac ROS Package',
    type: 'Bachelor Thesis',
    tagColor: '#34C759',
    year: 2026,
    source: 'https://opac.crzp.sk/?fn=detailBiblioFormChildER7M5&sid=F514B72FB7D42B76067A2F3E5F61&seo=CRZP-detail-kniha',
  },
];

export const connectInfo = [
  {
    type: 'Gmail',
    value: 'dmytro.varich@gmail.com',
    link: 'mailto:dmytro.varich@gmail.com',
    logo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+Cgk8cGF0aCBkPSJNMCAwaDUxMnY1MTJIMHoiIGZpbGw9Im5vbmUiIC8+Cgk8cGF0aCBkPSJtNTEyIDE1Ny4zbC01MyAzOS44bC01MyAzOS44Vjk4LjNsMzAuOC0yM2MxNC42LTEwLjkgMzMtMTIuNiA0OS4zLTQuNXMyNiAyMy45IDI2IDQyLjF6bS0xMDYuMSA5Ni4ydjE5Mi44aDc3YzE2LjEgMCAyOS4xLTEzLjEgMjkuMS0yOS4xVjE3NGwtNTMgMzkuOHpNMCA0MTcuNGMwIDE2IDEzLjEgMjkgMjkuMSAyOWg3N1YyNTMuNUwwIDE3NHptMC0zMDQuNnY0NC41bDEwNi4xIDc5LjVWOTguM0w3NS4zIDc1LjJjLTE0LjYtMTEtMzMtMTIuNi00OS4zLTQuNUM5LjcgNzguOSAwIDk0LjYgMCAxMTIuOG0yNTYgOTcuOUwxMTkuNCAxMDguM3YxMzguNUwyNTYgMzQ5LjNsMTM2LjYtMTAyLjRWMTA4LjN6IiAvPgo8L3N2Zz4K'
  },
  {
    type: 'LinkedIn',
    value: '@dvar1ch',
    link: 'https://www.linkedin.com/in/dvar1ch/',
    logo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+Cgk8cGF0aCBkPSJNMCAwaDUxMnY1MTJIMHoiIGZpbGw9Im5vbmUiIC8+Cgk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00NTUuMSAwSDU2LjlDMjUuNSAwIDAgMjUuNSAwIDU2Ljl2Mzk4LjJDMCA0ODYuNSAyNS41IDUxMiA1Ni45IDUxMmgzOTguMmMzMS40IDAgNTYuOS0yNS41IDU2LjktNTYuOVY1Ni45QzUxMiAyNS41IDQ4Ni41IDAgNDU1LjEgME0xNTQuOCA0NDAuOUg3OC41VjE5NC40aDc2LjR6bS0zOC41LTI3OC44Yy0yNC45IDAtNDUuMi0yMC40LTQ1LjItNDUuNXMyMC4yLTQ1LjUgNDUuMi00NS41czQ1LjEgMjAuNCA0NS4xIDQ1LjVzLTIwLjIgNDUuNS00NS4xIDQ1LjVtMzI0LjYgMjc4LjhoLTc2VjMxMS41YzAtMzUuNS0xMy41LTU1LjMtNDEuNi01NS4zYy0zMC41IDAtNDYuNSAyMC42LTQ2LjUgNTUuM3YxMjkuNGgtNzMuMlYxOTQuNGg3My4ydjMzLjJzMjItNDAuNyA3NC4zLTQwLjdzODkuNyAzMS45IDg5LjcgOTh2MTU2eiIgLz4KPC9zdmc+Cg=='
  },
  {
    type: 'GitHub',
    value: '@dmytro-varich', 
    link: 'https://github.com/dmytro-varich', 
    logo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPgoJPHBhdGggZD0iTTAgMGg0OHY0OEgweiIgZmlsbD0ibm9uZSIgLz4KCTxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIj4KCQk8cGF0aCBkPSJNMjQgNEMxMi45NTQzIDQgNCAxMi45NTQzIDQgMjRDNCAzNS4wNDU3IDEyLjk1NDMgNDQgMjQgNDRDMzUuMDQ1NyA0NCA0NCAzNS4wNDU3IDQ0IDI0QzQ0IDEyLjk1NDMgMzUuMDQ1NyA0IDI0IDRaTTAgMjRDMCAxMC43NDUyIDEwLjc0NTIgMCAyNCAwQzM3LjI1NDggMCA0OCAxMC43NDUyIDQ4IDI0QzQ4IDM3LjI1NDggMzcuMjU0OCA0OCAyNCA0OEMxMC43NDUyIDQ4IDAgMzcuMjU0OCAwIDI0WiIgLz4KCQk8cGF0aCBkPSJNMTkuMTgzMyA0NS40NzE2QzE4Ljk4OTggNDUuMjIxOSAxOC45ODk4IDQyLjk5NzMgMTkuMTgzMyAzOC43OThDMTcuMTExNCAzOC44Njk2IDE1LjgwMjQgMzguNzI1OCAxNS4yNTYzIDM4LjM2NjdDMTQuNDM3IDM3LjgyOCAxMy42MTY5IDM2LjE2NjcgMTIuODg5MSAzNC45OTU5QzEyLjE2MTQgMzMuODI1MSAxMC41NDYzIDMzLjY0IDkuODk0MDUgMzMuMzc4M0M5LjI0MTgyIDMzLjExNjUgOS4wNzgwOSAzMi4wNDk2IDExLjY5MTMgMzIuODU2NUMxNC4zMDQ0IDMzLjY2MzQgMTQuNDMxOSAzNS44NjA3IDE1LjI1NjMgMzYuMzc0NUMxNi4wODA2IDM2Ljg4ODMgMTguMDUxNSAzNi42NjM1IDE4Ljk0NDggMzYuMjUxOUMxOS44MzgyIDM1Ljg0MDMgMTkuNzcyNCAzNC4zMDc4IDE5LjkzMTcgMzMuNzAwN0MyMC4xMzMxIDMzLjEzNCAxOS40MjMzIDMzLjAwODMgMTkuNDA3NyAzMy4wMDM3QzE4LjUzNTUgMzMuMDAzNyAxMy45NTM5IDMyLjAwNzMgMTIuNjk1NSAyNy41NzA2QzExLjQzNyAyMy4xMzQgMTMuMDU4MSAyMC4yMzQxIDEzLjkyMjkgMTguOTg3NUMxNC40OTk1IDE4LjE1NjQgMTQuNDQ4NSAxNi4zODUyIDEzLjc2OTkgMTMuNjczN0MxNi4yMzM1IDEzLjM1ODkgMTguMTM0NyAxNC4xMzQzIDE5LjQ3MzQgMTYuMDAwMUMxOS40NzQ3IDE2LjAxMDggMjEuMjI4NSAxNC45NTcyIDI0LjAwMDMgMTQuOTU3MkMyNi43NzIgMTQuOTU3MiAyNy43NTUzIDE1LjgxNTQgMjguNTE0MiAxNi4wMDAxQzI5LjI3MzEgMTYuMTg0OCAyOS44OCAxMi43MzQxIDM0LjU2NjggMTMuNjczN0MzMy41ODgzIDE1LjU5NjkgMzIuNzY4OSAxOC4wMDAxIDMzLjM5NDMgMTguOTg3NUMzNC4wMTk4IDE5Ljk3NDkgMzYuNDc0NSAyMy4xMTQ3IDM0Ljk2NjYgMjcuNTcwNkMzMy45NjE0IDMwLjU0MTMgMzEuOTg1MyAzMi4zNTIzIDI5LjAzODQgMzMuMDAzN0MyOC43MDA1IDMzLjExMTUgMjguNTMxNSAzMy4yODU1IDI4LjUzMTUgMzMuNTI1NUMyOC41MzE1IDMzLjg4NTYgMjguOTg4NCAzMy45MjQ5IDI5LjY0NjUgMzUuNjExN0MzMC4wODUzIDM2LjczNjIgMzAuMTE3IDM5Ljk0OCAyOS43NDE2IDQ1LjI0N0MyOC43OTA2IDQ1LjQ4OTEgMjguMDUwOCA0NS42NTE2IDI3LjUyMjEgNDUuNzM0N0MyNi41ODQ3IDQ1Ljg4MiAyNS41NjY5IDQ1Ljk2NDYgMjQuNTY2OSA0NS45OTY1QzIzLjU2NjkgNDYuMDI4NCAyMy4yMTk2IDQ2LjAyNDggMjEuODM3IDQ1Ljg5NjFDMjAuOTE1NCA0NS44MTAzIDIwLjAzMDggNDUuNjY4OCAxOS4xODMzIDQ1LjQ3MTZaIiAvPgoJPC9nPgo8L3N2Zz4K',
  },
  {
    type: 'Telegram',
    value: '@varich_official',
    link: 'https://t.me/varich_official',
    logo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgNDggNDgiPgoJPHBhdGggZD0iTTAgMGg0OHY0OEgweiIgZmlsbD0ibm9uZSIgLz4KCTxwYXRoIGQ9Ik00MS40MTkzIDcuMzA4OTlDNDEuNDE5MyA3LjMwODk5IDQ1LjMwNDYgNS43OTM5OSA0NC45ODA4IDkuNDczMjhDNDQuODcyOSAxMC45ODgzIDQzLjkwMTYgMTYuMjkwOCA0My4xNDYxIDIyLjAyNjJMNDAuNTU1OSAzOS4wMTU5QzQwLjU1NTkgMzkuMDE1OSA0MC4zNDAxIDQxLjUwNDggMzguMzk3NCA0MS45Mzc3QzM2LjQ1NDcgNDIuMzcwNSAzMy41NDA4IDQwLjQyMjcgMzMuMDAxMSAzOS45ODk4QzMyLjU2OTQgMzkuNjY1MiAyNC45MDY4IDM0Ljc5NTUgMjIuMjA4NiAzMi40MTQ4QzIxLjQ1MzEgMzEuNzY1NSAyMC41ODk3IDMwLjQ2NjkgMjIuMzE2NSAyOC45NTE5TDMzLjY0ODcgMTguMTMwNUMzNC45NDM4IDE2LjgzMTkgMzYuMjM4OSAxMy44MDE5IDMwLjg0MjYgMTcuNDgxMkwxNS43MzMxIDI3Ljc2MTZDMTUuNzMzMSAyNy43NjE2IDE0LjAwNjMgMjguODQzNyAxMC43Njg2IDI3Ljg2OThMMy43NTM0MiAyNS43MDU1QzMuNzUzNDIgMjUuNzA1NSAxLjE2MzIxIDI0LjA4MjMgNS41ODgxNSAyMi40NTlDMTYuMzgwNyAxNy4zNzI5IDI5LjY1NTUgMTIuMTc4NiA0MS40MTkzIDcuMzA4OTlaIiAvPgo8L3N2Zz4K'
  }
];
