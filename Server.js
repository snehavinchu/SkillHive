
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Courses data (same as your original file)
const courses = [
  {
    id: 1,
    title: "Introduction to Python Programming",
    field: "programming",
    level: "Beginner",
    interests: ["engineering", "coding", "software", "development", "tech"],
    goals: ["career", "skills", "job"],
    description: "Learn Python from scratch with hands-on projects",
    platform: "freeCodeCamp",
    duration: "8 weeks",
    certificateUrl: "https://coursera.org/verify/ABC123XYZ"
  },
  {
    id: 2,
    title: "Frontend Web Development with HTML & CSS",
    field: "design",
    level: "Beginner",
    interests: ["design", "web", "frontend"],
    goals: ["skills", "portfolio"],
    description: "Build responsive websites using HTML and CSS",
    platform: "Coursera",
    duration: "6 weeks",
    certificateUrl: "https://coursera.org/verify/COURSE-FRONTEND-XXXXX"
  },
  {
    id: 3,
    title: "Data Science Foundations",
    field: "data science",
    level: "Intermediate",
    interests: ["data science", "data analysis", "python", "statistics"],
    goals: ["career", "research"],
    description: "Essential data science concepts and practical examples",
    platform: "edX",
    duration: "10 weeks",
    certificateUrl: "https://verify.edx.org/cert/EDX-DATA-SCIENCE-YYYYY"
  },
  {
    id: 4,
    title: "Digital Marketing Basics",
    field: "marketing",
    level: "Beginner",
    interests: ["marketing", "content", "seo"],
    goals: ["business", "startup"],
    description: "Start marketing your product effectively with modern tools",
    platform: "Google Digital Garage",
    duration: "4 weeks",
    certificateUrl: "https://digitalgarage.withgoogle.com/certificates/GDG-MARKETING-ZZZZZ"
  },
  {
    id: 5,
    title: "Full-Stack Web Development",
    field: "programming",
    level: "Advanced",
    interests: ["engineering", "web", "full-stack", "javascript"],
    goals: ["career", "skills", "job"],
    description: "Become a full-stack web developer with hands-on projects",
    platform: "Simplilearn",
    duration: "12 weeks",
    certificateUrl: "https://www.simplilearn.com/free-full-stack-java-developer-course-skillup?tag=java"
  },
  {
    id: 6,
    title: "Entrepreneurship 101",
    field: "business",
    level: "Beginner",
    interests: ["business", "startup", "entrepreneurship"],
    goals: ["business", "startup", "skills"],
    description: "Learn the fundamentals of starting and running a business",
    platform: "Udemy",
    duration: "5 weeks",
    certificateUrl: "https://www.udemy.com/certificate/ENTREPRENEURSHIP-101-AAAAA"
  },
  {
    id: 7,
    title: "Graphic Design Basics",
    field: "design",
    level: "Beginner",
    interests: ["design", "graphic", "creativity"],
    goals: ["skills", "portfolio"],
    description: "Master the basics of graphic design using popular tools",
    platform: "Canva Design School",
    duration: "3 weeks",
    certificateUrl: "https://www.canva.com/learn/certificates/GRAPHIC-DESIGN-CCCCC"
  },
  {
    id: 8,
    title: "Machine Learning Fundamentals",
    field: "data science",
    level: "Advanced",
    interests: ["data science", "machine learning", "ai", "python"],
    goals: ["career", "research", "skills"],
    description: "Understand machine learning concepts and algorithms",
    platform: "Kaggle Learn",
    duration: "8 weeks",
    certificateUrl: "https://www.kaggle.com/learn/certificates/MACHINE-LEARNING-DDDDD"
  },
  {
    id: 9,
    title: "Project Management Essentials",
    field: "business",
    level: "Beginner",
    interests: ["business", "management", "leadership"],
    goals: ["career", "skills"],
    description: "Learn business finance foundations and management principles",
    platform: "Great Learning",
    duration: "4 hours",
    certificateUrl: "https://www.mygreatlearning.com/academy/learn-for-free/courses/business-finance-foundations"
  }
];

// Recommendation logic (moved from frontend)
function analyzeAndRecommend({ goals, interests, field }) {
  const goalsLower = (goals || "").toLowerCase();
  const interestsLower = (interests || "").toLowerCase();
  const fieldLower = (field || "").toLowerCase();

  const scored = courses.map(course => {
    let score = 0;
    const courseField = (course.field || "").toLowerCase();

    if (courseField.includes(fieldLower) || fieldLower.includes(courseField)) {
      score += 50;
    }

    (course.interests || []).forEach(interest => {
      if (interestsLower.includes(interest.toLowerCase())) {
        score += 15;
      }
    });

    (course.goals || []).forEach(goal => {
      if (goalsLower.includes(goal.toLowerCase())) {
        score += 20;
      }
    });

    return { ...course, score };
  });

  let topCourses = scored
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  if (topCourses.length === 0) {
    topCourses = courses.slice(0, 3).map(c => ({ ...c, score: 0 }));
  }

  return topCourses;
}

// API route
app.post("/api/recommendations", (req, res) => {
  const { name, email, goals, interests, field } = req.body;

  if (!name || !email || !goals || !interests || !field) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const recommendations = analyzeAndRecommend({ goals, interests, field });

  res.json({
    name,
    field,
    recommendations
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});