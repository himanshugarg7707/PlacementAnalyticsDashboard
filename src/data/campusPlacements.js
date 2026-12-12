// Each report keeps the period and scope used by its publisher.
export const campusPlacements = [
  {
    id: 'chitkara-punjab', name: 'Chitkara University, Punjab', shortName: 'Chitkara Punjab',
    reports: [{
      title: 'Engineering salary highlights', period: 'Year not specified by publisher', scope: 'Highest reported Amazon offer; individual outcome',
      url: 'https://www.chitkara.edu.in/blogs/highest-paying-engineering-branches-in-india/',
      recruiterPackages: { Amazon: '₹1.11 crore (highest reported)' },
    }, {
      title: 'Engineering placement information', period: 'Historical recruiter examples', scope: 'Engineering graduates',
      url: 'https://www.chitkara.edu.in/engineering/cse/',
      recruiters: ['Amazon', 'Cognizant', 'Deloitte', 'HCL', 'Infosys', 'Microsoft', 'Wipro', 'Zscaler'],
    }, {
      title: 'Engineering brochure', period: '2025 publication', scope: 'University recruiter examples across academic programs',
      url: 'https://chitkara.edu.in/pdf/2025/brochure/engineering-brochure-2025.pdf',
      recruiters: ['Accenture', 'Adani', 'Adobe', 'Amazon', 'Deloitte', 'EY', 'GE', 'Google', 'HDFC Bank', 'Honda', 'HP', 'IBM', 'Infosys', 'Kellogg’s', 'KPMG', 'L&T', 'Mahindra', 'Marriott', 'Microsoft', 'PepsiCo', 'Pfizer', 'Reliance', 'Samsung', 'Tata', 'Zara'],
    }],
  },
  {
    id: 'iit-delhi', name: 'Indian Institute of Technology Delhi', shortName: 'IIT Delhi',
    reports: [{
      title: 'Annual report', period: '2024–25', scope: 'Institute placements including DMS and OCS',
      url: 'https://rti.iitd.ac.in/sites/default/files/inst_manuals/AR-2024-25-E.pdf',
      metrics: { 'Students placed': 1359, 'Offers': 1481, 'Companies hiring': 378, 'Job profiles': 534 },
    }],
  },
  {
    id: 'iit-madras', name: 'Indian Institute of Technology Madras', shortName: 'IIT Madras',
    reports: [{
      title: 'Institute placement update', period: '2023–24', scope: 'Campus placement phases I and II as reported by the institute',
      url: 'https://www.iitm.ac.in/hi/node/16331',
      metrics: { 'Students placed': 1091, 'Companies hiring': 256, 'Median salary': '₹19.6 LPA', 'Average salary': '₹22 LPA' },
    }, {
      title: 'Placement and internship brochure', period: '2023–24 publication', scope: 'Recruiter examples shown in the placement and internship brochure',
      url: 'https://placement.iitm.ac.in/downloads/P%26I_brochure.pdf',
      recruiters: ['Apple', 'Amazon', 'Microsoft', 'Samsung', 'EY', 'BNY Mellon', 'WorldQuant', 'Qualcomm', 'SLB', 'HSBC', 'Google', 'NVIDIA', 'ISRO', 'ICICI Bank', 'BlackBuck', 'Halma'],
    }],
  },
  {
    id: 'iit-kanpur', name: 'Indian Institute of Technology Kanpur', shortName: 'IIT Kanpur',
    reports: [{
      title: 'Phase 1 placement update', period: '2024–25', scope: 'Phase 1, including pre-placement offers',
      url: 'https://www.iitk.ac.in/campus-placements-2024',
      metrics: { 'Offers': 1109, 'Participating companies': '250+' },
      recruiters: ['BPCL', 'NPCI', 'Databricks', 'Microsoft', 'Google', 'Oracle', 'Qualcomm', 'Intel', 'Texas Instruments', 'Meesho', 'Shiprocket', 'Reliance', 'Meril Life', 'Deutsche Bank', 'ICICI Bank', 'American Express', 'SLB', 'Micron', 'Cars24', 'FedEx'],
    }],
  },
  {
    id: 'iit-guwahati', name: 'Indian Institute of Technology Guwahati', shortName: 'IIT Guwahati',
    reports: [{
      title: 'Centre for Career Development placement report', period: '2024–25', scope: 'Students registered for campus placement',
      url: 'https://www.iitg.ac.in/ccd/assets/docs/reports/Placement_reports_2024_25.pdf',
      metrics: { 'Students registered': 1606, 'Students placed': 1001 },
    }],
  },
  {
    id: 'iit-kharagpur', name: 'Indian Institute of Technology Kharagpur', shortName: 'IIT Kharagpur',
    reports: [{
      title: 'Career Development Centre', period: '2025–26', scope: 'Campus placement session',
      url: 'https://cdc.iitkgp.ac.in/',
      metrics: { 'Placement offers': '1,800+' },
    }],
  },
  {
    id: 'iit-hyderabad', name: 'Indian Institute of Technology Hyderabad', shortName: 'IIT Hyderabad',
    reports: [{
      title: 'Office of Career Services brochure', period: '2024–25', scope: 'Placement statistics in the institute brochure',
      url: 'https://ocs.iith.ac.in/Overall%20Internship%20Brochure%202025-2026.pdf',
      metrics: { 'Students placed': 617, 'Offers': 668, 'Average annual package': '₹20.81 LPA', 'Highest annual package': '₹66.13 LPA' },
    }],
  },
  {
    id: 'iit-bhu', name: 'Indian Institute of Technology (BHU) Varanasi', shortName: 'IIT BHU',
    reports: [{
      title: 'Institute open house report', period: '2024–25', scope: 'Placement snapshot presented in May 2025',
      url: 'https://iitbhu.ac.in/contents/institute/academics/fresher/doc/open_house.pdf',
      metrics: { 'Students placed': 1355, 'Pre-placement offers': 289, 'Highest offer': '₹2.2 crore' },
    }],
  },
  {
    id: 'nit-trichy', name: 'National Institute of Technology Tiruchirappalli', shortName: 'NIT Trichy',
    reports: [{
      title: 'Training and Placement statistics', period: '2024–25', scope: 'Percentage of registered undergraduate students placed',
      url: 'https://www.nitt.edu/home/students/facilitiesnservices/tp/',
      metrics: { 'Overall UG placement rate': '86.2%' },
      branchColumns: ['Placement rate'],
      branches: {
        'Civil Engineering': ['71.1%'], 'Computer Science and Engineering': ['97.3%'],
        'Electrical and Electronics Engineering': ['95.7%'], 'Electronics and Communication Engineering': ['90.0%'],
        'Mechanical Engineering': ['88.3%'], 'Metallurgical and Materials Engineering': ['78.6%'],
        'Production Engineering': ['75.8%'], 'Instrumentation and Control Engineering': ['90.3%'],
        'Chemical Engineering': ['84.9%'], 'Architecture': ['100%'],
      },
    }],
  },
  {
    id: 'nit-rourkela', name: 'National Institute of Technology Rourkela', shortName: 'NIT Rourkela',
    reports: [{
      title: 'Career Development Centre placement statistics', period: '2024–25', scope: 'Institute offers; branch breakdown covers B.Tech.',
      url: 'https://www.nitrkl.ac.in/CDC/PlacementStatistics/?id=2024-25',
      metrics: { 'Total job offers': 1290, 'B.Tech. students placed': 783, 'B.Tech. job offers': 875 },
      branchColumns: ['Students placed', 'Offers'],
      branches: {
        'Biotechnology and Medical Engineering': [31, 33], 'Civil Engineering': [56, 62], 'Chemical Engineering': [50, 54],
        'Ceramic Engineering': [41, 47], 'Computer Science and Engineering': [128, 144], 'Electronics and Communication Engineering': [125, 134],
        'Electrical Engineering': [103, 116], 'Food Process Engineering': [24, 25], 'Industrial Design': [22, 30],
        'Mechanical Engineering': [112, 134], 'Metallurgical and Materials Engineering': [57, 59], 'Mining Engineering': [34, 37],
      },
    }],
  },
  {
    id: 'nit-surathkal', name: 'National Institute of Technology Karnataka, Surathkal', shortName: 'NIT Surathkal',
    reports: [{
      title: 'Institute annual report', period: '2024–25', scope: 'Recruiter examples named in the report',
      url: 'https://www.nitk.ac.in/document/attachments/9369/NITK_Annual____Audit_Report__2024-25.pdf',
      recruiters: ['Accenture', 'Adobe', 'AMD', 'Arista Networks', 'Arm', 'Barclays', 'Caterpillar', 'Citi India', 'Collins Aerospace', 'Dell', 'Deloitte', 'Deutsche Bank', 'Goldman Sachs', 'Google', 'Honda', 'Hyundai', 'Honeywell', 'Intel', 'Intuit', 'Microsoft', 'Nutanix', 'Oracle', 'Palo Alto Networks', 'PwC', 'Qualcomm', 'Salesforce', 'SAP Labs', 'Samsung', 'Siemens', 'Texas Instruments', 'Uber', 'Visa', 'Western Digital', 'Wells Fargo', 'ZS Associates'],
    }],
  },
  {
    id: 'nit-warangal', name: 'National Institute of Technology Warangal', shortName: 'NIT Warangal',
    reports: [{
      title: 'Campus placement brochure', period: '2024–25', scope: 'Overall placement statistics',
      url: 'https://beta.nitw.ac.in/media/media_library/files/ccpd_broc_2025_2025-8-25-13-33-45.pdf',
      metrics: { 'Placement rate': '81.4%', 'Average CTC': '₹14.35 LPA', 'Highest CTC': '₹64.3 LPA' },
    }],
  },
  {
    id: 'bits-pilani', name: 'Birla Institute of Technology and Science, Pilani', shortName: 'BITS Pilani',
    reports: [{
      title: 'Placement office overview', period: '2024–25', scope: 'Company visits across BITS campuses as stated by the Pilani placement office',
      url: 'https://www.bits-pilani.ac.in/placements/pilani/',
      metrics: { 'Companies visiting across campuses': 'About 300' },
    }],
  },
  {
    id: 'dtu', name: 'Delhi Technological University', shortName: 'DTU',
    reports: [{
      title: 'University Court placement update',
      recruiterPackages: { Ebullient: '₹85 LPA (highest reported)' }, period: '2024–25', scope: 'In-progress report through 20 March 2025',
      url: 'https://dtu.ac.in/Web/quick_links/pdf/court/7_court.pdf',
      metrics: { 'Offers': 1597, 'Companies visiting': '300+', 'Highest package': '₹85 LPA', 'Average package': '₹15.75 LPA' },
      recruiters: ['Google', 'Atlassian', 'Ebullient', 'Apple', 'Microsoft', 'Amazon', 'Fast Retailing', 'Uber', 'CRED', 'Intuit', 'Texas Instruments', 'Zomato', 'Hike', 'JPMorgan Chase', 'EdCIL', 'GAIL', 'BPCL', 'Samsung', 'Synopsys', 'Maruti Suzuki', 'McKinsey', 'Paytm', 'Bain', 'PwC'],
    }],
  },
  {
    id: 'nsut', name: 'Netaji Subhas University of Technology', shortName: 'NSUT',
    reports: [{
      title: 'Training and Placement company list', period: 'Historical recruiter examples', scope: 'Selected companies listed as campus visitors',
      url: 'https://convocation.nsut.ac.in/en/for-students/existing-students/training-%26-placement',
      recruiters: ['Accenture', 'Adobe', 'Amazon India', 'Amdocs', 'BPCL', 'D. E. Shaw', 'Deloitte', 'dunnhumby', 'EY', 'Evalueserve', 'Hitachi', 'JPMorgan Chase', 'KPMG', 'Lenskart', 'Reliance Industries', 'Reliance Jio', 'Rockwell Automation', 'Samsung', 'SAP Labs'],
    }],
  },
  {
    id: 'thapar', name: 'Thapar Institute of Engineering & Technology', shortName: 'Thapar Institute',
    reports: [{
      title: 'Campus placement data', period: '2022–23', scope: 'Institute figures through 15 July 2023',
      url: 'https://www.thapar.edu/placements/pages/placement-data',
      metrics: { 'Companies visiting': 334, 'Students placed': 1774, 'Offers': 1884 },
    }, {
      title: 'Organisations visiting for recruitment', period: 'Historical recruiter examples', scope: 'Selected organisations from the institute directory',
      url: 'https://emailer.thapar.edu/placements/pages/organisations-visiting-for-recruitments',
      recruiters: ['McKinsey & Company', 'Miles Education', 'Siemens Industry Software', 'Titan Company', 'UBS Business Solutions'],
    }],
  },
  {
    id: 'kiit', name: 'Kalinga Institute of Industrial Technology', shortName: 'KIIT',
    reports: [{
      title: 'Campus placement update', period: '2025 graduating batch', scope: 'University campus placement programme',
      url: 'https://kiit.ac.in/placement/campus-placement-2025-graduating-batch/',
      metrics: { 'Companies visiting': 'Over 757', 'Offers': 'About 4,621', 'Eligible students': 'About 5,000' },
    }],
  },
  {
    id: 'vit-vellore', name: 'Vellore Institute of Technology, Vellore', shortName: 'VIT Vellore',
    reports: [{
      title: 'VIT decent work report', period: '2022–23', scope: 'B.Tech. at the Vellore campus',
      url: 'https://vit.ac.in/files/sustainability-initiatives/SDG-Report/SDG-8-Decent-Work-and-Economic-Growth.pdf',
      metrics: { 'B.Tech. students registered': 3911, 'B.Tech. students placed': 3495, 'B.Tech. placement rate': '89.36%' },
    }],
  },
  {
    id: 'mit-manipal', name: 'Manipal Institute of Technology, Manipal', shortName: 'MIT Manipal',
    reports: [{
      title: 'School of Computer Engineering', period: 'Historical recruiter examples', scope: 'School of Computer Engineering graduates',
      url: 'https://evbab.manipal.edu/mit/department-faculty/department-list/school-of-computer-engineering.html',
      recruiters: ['Microsoft', 'Amazon', 'Deloitte', 'Goldman Sachs', 'Oracle', 'Cisco', 'Samsung'],
    }],
  },
  {
    id: 'lpu', name: 'Lovely Professional University', shortName: 'LPU',
    reports: [{
      title: 'Placement outcome highlights', period: 'Class of 2025', scope: 'Selected student outcomes highlighted by LPU',
      url: 'https://happenings.lpu.in/lpu-records-exceptional-placement-outcomes-for-classes-of-2025-and-2026-highest-package-reaches-rs-2-5-crore/',
      recruiterPackages: { Microsoft: '₹51 LPA', Google: '₹58 LPA' },
      recruiterOffers: { Microsoft: 3, Google: 1 },
    }, {
      title: 'Computer Science and Engineering placement report', period: 'Multi-year recruiter examples', scope: 'School of Computer Science and Engineering',
      url: 'https://www.lpu.in/schools/computer-science-engineering/pdf/cse-placement-report.pdf',
      recruiters: ['Cognizant', 'DXC Technology', 'Capgemini', 'Infosys', 'Wipro', 'Mphasis', 'Mindtree', 'Amazon', 'Microsoft', 'Cisco', 'IBM', 'Accenture', 'Bosch', 'EY', 'PwC', 'Deloitte', 'JPMorgan Chase', 'TCS'],
    }],
  },
  {
    id: 'pec', name: 'Punjab Engineering College, Chandigarh', shortName: 'PEC Chandigarh',
    reports: [{
      title: 'Training and Placement statistics', period: '2024–25', scope: 'College placement summary',
      url: 'https://pec.ac.in/tnp/placement-information',
      metrics: { 'Eligible students': 694, 'Highest package': '₹61.03 LPA', 'Average package': '₹13.61 LPA', 'Median package': '₹12 LPA' },
    }],
  },
  {
    id: 'amrita-bengaluru', name: 'Amrita Vishwa Vidyapeetham, Bengaluru', shortName: 'Amrita Bengaluru',
    reports: [{
      title: 'Electronics and Communication Engineering brochure', period: 'Historical recruiter examples', scope: 'Bengaluru ECE department',
      url: 'https://webfiles.amrita.edu/2022/05/ece-engineering-bengaluru-brochure.pdf',
      recruiters: ['Intel', 'EY', 'Infosys', 'IBM', 'Microsoft', 'Arista Networks', 'Synopsys', 'Wipro', 'Cognizant', 'HP', 'Dell', 'Bosch', 'National Instruments', 'Tata Elxsi', 'Oracle', 'Accenture', 'Ericsson', 'HCL', 'Caterpillar', 'Microchip', 'TCS', 'Capgemini', 'Nokia', 'Alstom', 'Hexaware', 'L&T Technology Services', 'Hyundai Mobis', 'Volvo', 'Samsung', 'Sony', 'Continental', 'Quest Global', 'Genpact'],
    }],
  },
  {
    id: 'chandigarh-university', name: 'Chandigarh University', shortName: 'Chandigarh University',
    reports: [{
      title: 'University Placement Day report', period: '2024–25 batch', scope: 'University placement offers',
      url: 'https://www.cuchd.in/placements/placement-day.php',
      metrics: { 'Placement offers': '10,000+', 'Companies': '1,300+' },
    }],
  },
  {
    id: 'coep', name: 'COEP Technological University, Pune', shortName: 'COEP Tech',
    reports: [{
      title: 'University placement report', period: '2023–24', scope: 'Placement offers reported in the university summary',
      url: 'https://www.coeptech.ac.in/wp-content/uploads/2024/08/placement-report-2023-24.pdf',
      metrics: { 'Placement offers': '563+' },
    }],
  },
  {
    id: 'mnnit-allahabad', name: 'Motilal Nehru National Institute of Technology Allahabad', shortName: 'MNNIT Allahabad',
    reports: [{
      title: 'Institute annual report', period: '2024–25', scope: 'B.Tech. placement summary; selected departments shown',
      url: 'https://mnnit.ac.in/images/newstories/2026/notices/Annual_Report_Audit_Report_for_the_year_2024-25_English.pdf',
      metrics: { 'Eligible students': 844, 'Students placed': 703, 'Placement rate': '83.29%' },
      branchColumns: ['Eligible students', 'Students placed', 'Placement rate'],
      branches: {
        'Electrical Engineering': [78, 62, '79.49%'], 'Electronics and Communication Engineering': [143, 117, '81.82%'],
        'Mechanical Engineering': [119, 99, '83.19%'], 'Production and Industrial Engineering': [30, 24, '80%'],
      },
    }],
  },
  {
    id: 'srmist', name: 'SRM Institute of Science and Technology', shortName: 'SRMIST',
    reports: [{
      title: 'Electronics and Communication Engineering placement report', period: '2024–25', scope: 'Selected undergraduate ECE employers, Kattankulathur',
      url: 'https://webstor.srmist.edu.in/web_assets/downloads/2025/ece-placement-report-2005-2025.pdf',
      recruiterOffers: { Accenture: 15, Alstom: 2, Amazon: 1, 'Arka Aerospace': 1, 'Ather Energy': 1,
        Capgemini: 14, Cognizant: 5, 'Dassault Systèmes': 2, Deloitte: 4, 'Federal Bank': 3, 'HCLTech': 7, 'Honeywell Automation India': 3 },
    }],
  },
  {
    id: 'iiit-delhi', name: 'Indraprastha Institute of Information Technology Delhi', shortName: 'IIIT Delhi',
    reports: [{
      title: 'Training and Placement internship statistics', period: '2024–25', scope: 'Internship recruiters; final year offers cover the 2025 UG and PG batch',
      url: 'https://www.iiitd.ac.in/placement/internships/stats',
      metrics: { 'Final year internship offers': 210 },
      recruiters: ['Salesforce', 'Google', 'Microsoft', 'PayPal', 'Qualcomm', 'Amazon', 'Rubrik', 'BNY Mellon', 'Fast Retailing', 'Goldman Sachs', 'IBM Research', 'RBS', 'Walmart', 'Samsung', 'Synopsys', 'Ciena', 'Western Digital', 'UKG', 'Axtria', 'Chegg', 'NXP', 'Keysight', 'Renesas', 'STMicroelectronics', 'Uber', 'Atlassian', 'D. E. Shaw', 'Schrödinger'],
    }],
  },
  {
    id: 'iit-roorkee', name: 'Indian Institute of Technology Roorkee', shortName: 'IIT Roorkee',
    reports: [{
      title: 'NIRF 2026 institute submission', period: '2024–25', scope: 'Four-year undergraduate programs in the overall submission',
      url: 'https://www.iitr.ac.in/Careers/static/NIRF/2026/Overall_2026.pdf',
      metrics: { 'Graduated in the stipulated time': 1067, 'Students placed': 711, 'Median salary': '₹18 LPA', 'Selected for higher studies': 356 },
    }],
  },
  {
    id: 'mnit-jaipur', name: 'Malaviya National Institute of Technology Jaipur', shortName: 'MNIT Jaipur',
    reports: [{
      title: 'Training and Placement brochure', period: '2023–24 publication', scope: 'Past recruiter examples listed in the brochure',
      url: 'https://placements.mnit.ac.in/public/assets/docs/Placement_Flier_2023-24.pdf',
      recruiters: ['Addverb', 'Adobe', 'Airtel', 'Amazon', 'Apple', 'Arcesium', 'Bajaj Auto', 'BEL', 'BHEL', 'BPCL', 'Capgemini', 'Dassault Systèmes', 'Deloitte', 'D. E. Shaw', 'Deutsche Bank', 'Flipkart', 'GAIL', 'GE', 'Goldman Sachs', 'Hero MotoCorp', 'HPCL', 'JCB', 'JPMorgan Chase', 'L&T', 'Maruti Suzuki', 'MathWorks', 'MediaTek', 'Mercedes-Benz', 'Micron', 'Oracle', 'Paytm', 'Qualcomm', 'Reliance', 'Salesforce', 'Samsung Electronics', 'Schneider Electric', 'Siemens', 'Tata Motors', 'Tata Power', 'Tata Steel', 'Texas Instruments', 'Toshiba', 'ZS Associates'],
    }],
  },
];
