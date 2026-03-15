const jwt = require("jsonwebtoken");

const generateToken = (payload)=>{
    console.log(payload)
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: 60 *3600});
    return token;
}

const validateToken = (token)=>{
    try {
        
        var decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded){
            return {status: 1}
        }else{
            return {status: 0}
        }
      } catch(err) {
        return {status: 0}
      }
}

const largeText = `Sayak Ghosh
MERN Stack Developer (PostgreSQL-Focused)
India | 3+ Years Experience
 sayakghosh353@gmail.com |  +91 8961356650
 
Professional Summary
MERN Stack Developer with 3+ years of hands-on experience building backend-heavy, scalable web applications using Node.js, Express.js, React, and PostgreSQL. Strong expertise in relational database design, REST API development, authentication, and performance optimization. Proven experience working in startup and product-based environments, contributing to end-to-end development, deployment, production support, and client communication. Comfortable with Docker, Git-based workflows, and cloud environments. 

Technical Skills
Frontend
•	React.js, Redux, JavaScript (ES6+), HTML5, CSS3
•	REST API integration, form handling, basic performance optimization
Backend
•	Node.js, Express.js
•	RESTful API design, MVC architecture
•	Authentication & Authorization (JWT, role-based access control)
Databases
•	PostgreSQL (Primary): schema design, joins, indexes, constraints, query optimization, ERD
•	MySQL: relational schema design, joins, basic performance tuning
•	MongoDB: CRUD operations, aggregation framework
•	Redis: caching, session management, socket ID storage
DevOps & Tools
•	Docker, Docker Compose (basic)
•	Git, GitHub / GitLab
•	PM2, Linux fundamentals
•	CI/CD fundamentals
Cloud & Others
•	AWS EC2 (basic deployment)
•	Logging & debugging (application and server logs)
•	Agile / Sprint-based development (Azure DevOps, Jira)

Key Projects & Functionalities
Real-Time Notification & User Activity Tracking System
•	Implemented real-time notifications using Socket.IO.
•	Tracked user login hours by storing socket IDs in Redis.
•	Ensured reliable disconnect handling and session cleanup.
Production Infrastructure & Deployment Management
•	Managed Linux-based virtual machines/Cloud hosting production codebases and databases.
•	Set up and maintained Docker-based deployments and CI/CD pipelines using Git for faster, reliable releases.
•	Used Nginx as a reverse proxy and PM2 to keep Node.js services running continuously in production.
•	Managed Git branching strategies and reviewed pull requests to ensure code quality before merges. Maintaining proper git tags for production releases.
GIS-Based Map Visualization Platform
•	Integrated OpenLayers to render digitized geospatial data over Google Maps and Bing Maps.
•	Used GeoServer to serve map layers (WMS).
•	Enabled layer toggling, zooming, and efficient rendering for large datasets.
Payment Integration Module
•	Integrated Razorpay payment gateway for secure transactions.
•	Implemented order creation, payment verification, and webhook handling.
•	Ensured transaction integrity and error handling for failed or partial payments.

Professional Experience
Associate Software Developer
Cyberswift Infotech Private Ltd | Apr 2024 – Present
•	Built scalable React applications using hooks, reusable components, and modern best practices.

•	Implemented protected routing, role-based access, and optimized rendering performance.	
•	Integrated REST APIs and handled complex state management using Redux Toolkit.
•	Developed and maintained backend services using Node.js, Express.js, and PostgreSQL for business-critical applications.
•	Designed normalized PostgreSQL schemas, implemented complex joins, constraints, and indexes to improve query performance.
•	Built REST APIs consumed by React-based frontend applications.
•	Implemented JWT-based authentication and authorization.
•	Implemented a chain-wise, role-based approval workflow, ensuring controlled and auditable multi-level approvals.
•	Collaborated with mobile developers and QA teams in an Agile environment.

Software Developer
Kogito IT Services | 2023 – 2024
•	Contributed to full-stack JavaScript development with PostgreSQL as the primary database.
•	Managed centralized state with Redux toolkit.
•	Created reusable backend modules and middleware for validation and error handling.
•	Optimized SQL queries, reducing API response times.
•	Participated in code reviews and sprint planning.

Software Developer
Busfam | 2023
•	Focused on backend API development using Node.js and Express.js.
•	Integrated MySql with application logic and handled transactional queries.
•	Assisted in deployment and environment configuration.
•	Supported feature enhancements and bug fixes.

Education
•	B.Sc. – Kalinga University | 65% (2018 – 2021)
•	Diploma in Civil Engineering | 73% (2015 – 2018)
•	Higher Secondary (12th) – Boral High School | 71% (2015)
•	Secondary (10th) – Ballygunge Govt. High School | 65% (2013)

Additional Information
•	Strong preference and deep hands-on experience with PostgreSQL over MongoDB.
•	Comfortable working in fast-paced startup environments.
•	Open to pan-India and international relocation opportunities.

My father's name is Mr. Sukamal Ghosh. My Mother's name is Kamala Ghosh. I have one elder brother named Soikat Ghosh. 
My hobbies include playing chess, reading books. I am currently staying in Kolkata, West Bengal, India. 
I am open to relocation for the right opportunity. 

Generative AI & RAG Experience

Hands-on experience designing and implementing Retrieval-Augmented Generation (RAG) pipelines to build intelligent, context-aware AI applications. Worked with vector databases such as Pinecone and Weaviate for semantic indexing and similarity search, along with **embedding models** to enable efficient information retrieval.

Developed AI-powered semantic search systems and question-answering chatbots capable of retrieving relevant knowledge and generating contextual responses. Experienced in building end-to-end GenAI workflows, including data ingestion, embedding generation, vector storage, retrieval, and LLM-based response generation.

Familiar with integrating Large Language Models (LLMs) with backend services to create scalable AI features for modern web applications.


`

function createChunks(text, chunkSize = 100) {
  const words = text.split(/\s+/); // split by whitespace
  const chunks = [];

  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize).join(" ");
    chunks.push(chunk);
  }

  return chunks;
}



//   const vectorArr = [
//     {
//       id: 'A',
//       values: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1],
//       metadata: { genre: "comedy", year: 2020 },
//     },
//     {
//       id: 'B',
//       values: [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
//       metadata: { genre: "documentary", year: 2019 },
//     },
//     {
//       id: 'C',
//       values: [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
//       metadata: { genre: "comedy", year: 2019 },
//     },
//     {
//       id: 'D',
//       values: [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4],
//       metadata: { genre: "drama" },
//     }
// ]

module.exports = {generateToken, validateToken, largeText, createChunks};