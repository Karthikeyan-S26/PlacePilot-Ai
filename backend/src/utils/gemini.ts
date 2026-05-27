import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env.js';
import { NodeCategory, Difficulty } from '@prisma/client';

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export interface GeneratedRoadmapNode {
  title: string;
  category: NodeCategory;
  difficulty: Difficulty;
  description: string;
  orderIndex: number;
  isLocked: boolean;
}

export interface GeneratedRoadmap {
  company: string;
  role: string;
  nodes: GeneratedRoadmapNode[];
}

export interface GeneratedQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

/**
 * Ensures Gemini output conforms perfectly to database Schema Enums.
 */
function cleanCategory(category: string): NodeCategory {
  const normalized = category.trim().toUpperCase();
  const validCategories: Record<string, NodeCategory> = {
    DSA: NodeCategory.DSA,
    DBMS: NodeCategory.DBMS,
    DATABASE: NodeCategory.DBMS,
    OS: NodeCategory.OS,
    OPERATING_SYSTEMS: NodeCategory.OS,
    OPERATING_SYSTEM: NodeCategory.OS,
    CN: NodeCategory.CN,
    NETWORKS: NodeCategory.CN,
    NETWORKING: NodeCategory.CN,
    OOP: NodeCategory.OOP,
    OOPS: NodeCategory.OOP,
    OBJECT_ORIENTED: NodeCategory.OOP,
    QUANT: NodeCategory.QUANT,
    APTITUDE: NodeCategory.QUANT,
    LOGICAL: NodeCategory.LOGICAL,
    REASONING: NodeCategory.LOGICAL,
    VERBAL: NodeCategory.VERBAL,
    ENGLISH: NodeCategory.VERBAL,
    WEB: NodeCategory.WEB,
    WEB_DEV: NodeCategory.WEB,
    FRONTEND: NodeCategory.WEB,
    BACKEND: NodeCategory.WEB,
    DATA: NodeCategory.DATA,
    DATA_SCIENCE: NodeCategory.DATA,
    CLOUD: NodeCategory.CLOUD,
    AWS: NodeCategory.CLOUD,
    DEVOPS: NodeCategory.DEVOPS,
  };

  return validCategories[normalized] || NodeCategory.DSA;
}

function cleanDifficulty(difficulty: string): Difficulty {
  const normalized = difficulty.trim().toUpperCase();
  if (normalized === 'EASY' || normalized === 'BEGINNER') return Difficulty.BEGINNER;
  if (normalized === 'MEDIUM' || normalized === 'INTERMEDIATE') return Difficulty.INTERMEDIATE;
  if (normalized === 'HARD' || normalized === 'ADVANCED') return Difficulty.ADVANCED;
  return Difficulty.BEGINNER;
}

export const generateRoadmapFromAI = async (
  company: string,
  role: string
): Promise<GeneratedRoadmap> => {
  if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY.includes('YOUR_GEMINI_')) {
    console.warn('[Gemini] Missing API Key. Using high-quality mock roadmap.');
    return getMockRoadmap(company, role);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' },
    });

    const categories = Object.values(NodeCategory).join(', ');
    const difficulties = Object.values(Difficulty).join(', ');

    const prompt = `
      You are an expert technical interviewer and curriculum designer. 
      Generate a company-specific, role-specific placement preparation roadmap for a student targeting:
      Company: "${company}"
      Role: "${role}"

      The roadmap must contain exactly 5 structured topic nodes ordered logically from basic to advanced.
      The output must strictly be a JSON object matching this TypeScript interface structure:
      
      {
        company: string;
        role: string;
        nodes: Array<{
          title: string;
          category: ${categories}; // Must use exactly one of these strings
          difficulty: ${difficulties}; // Must use exactly one of these strings
          description: string; // Brief detail on what the user must learn
          orderIndex: number; // 1-based order
          isLocked: boolean; // First node (orderIndex: 1) MUST be false, others MUST be true
        }>;
      }

      Provide ONLY the raw JSON object. Do not enclose it in markdown code blocks.
    `;

    const result = await model.generateContent(prompt);
    const textResponse = result.response.text();
    const parsed: GeneratedRoadmap = JSON.parse(textResponse);

    // Deep sanitize to prevent Prisma enum failures
    parsed.nodes = parsed.nodes.map((node) => ({
      title: node.title || 'Untitled Node',
      category: cleanCategory(node.category),
      difficulty: cleanDifficulty(node.difficulty),
      description: node.description || 'No description provided.',
      orderIndex: Number(node.orderIndex) || 1,
      isLocked: node.orderIndex === 1 ? false : true,
    }));

    return parsed;
  } catch (error) {
    console.error('[Gemini AI Engine] Generation error, falling back to mock:', error);
    return getMockRoadmap(company, role);
  }
};

export const generateAssessmentQuestionsFromAI = async (
  topicTitle: string,
  category: NodeCategory,
  difficulty: Difficulty
): Promise<GeneratedQuestion[]> => {
  if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY.includes('YOUR_GEMINI_')) {
    console.warn('[Gemini] Missing API Key. Using high-quality mock questions.');
    return getMockQuestions(topicTitle);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' },
    });

    const prompt = `
      You are a technical examiner. Create 5 multiple-choice questions for the following topic:
      Topic: "${topicTitle}"
      Category: "${category}"
      Difficulty: "${difficulty}"

      Output must be a JSON array of questions, where each question fits this TypeScript structure:
      Array<{
        id: string; // unique short string like "q1", "q2"
        question: string;
        options: string[]; // exactly 4 unique options
        correctAnswer: string; // must exactly match one of the string options
      }>

      Make the questions challenging, specific to the category and difficulty, and strictly valid JSON.
    `;

    const result = await model.generateContent(prompt);
    const parsed: GeneratedQuestion[] = JSON.parse(result.response.text());
    return parsed;
  } catch (error) {
    console.error('[Gemini AI Engine] Question generation error, falling back to mock:', error);
    return getMockQuestions(topicTitle);
  }
};

// Fallback high-fidelity mocks in case API key is missing or calls fail
const getMockRoadmap = (company: string, role: string): GeneratedRoadmap => {
  return {
    company,
    role,
    nodes: [
      {
        title: 'Basic Data Structures & Algorithms',
        category: NodeCategory.DSA,
        difficulty: Difficulty.BEGINNER,
        description: `Core data structures required for ${company} recruitment. Covers Arrays, Strings, and Time Complexity basics.`,
        orderIndex: 1,
        isLocked: false,
      },
      {
        title: 'Relational Database Operations & SQL',
        category: NodeCategory.DBMS,
        difficulty: Difficulty.BEGINNER,
        description: `Focuses on writing optimized SQL queries, understanding Normalization, and indexing patterns common in ${company} assessments.`,
        orderIndex: 2,
        isLocked: true,
      },
      {
        title: 'Object-Oriented Programming (OOP) Principles',
        category: NodeCategory.OOP,
        difficulty: Difficulty.INTERMEDIATE,
        description: `Deep dive into Encapsulation, Inheritance, Polymorphism, and Abstraction. Includes basic class design patterns.`,
        orderIndex: 3,
        isLocked: true,
      },
      {
        title: 'Operating Systems & Process Memory',
        category: NodeCategory.OS,
        difficulty: Difficulty.INTERMEDIATE,
        description: `Learn how operating systems handle thread scheduling, deadlocks, and virtual memory allocation.`,
        orderIndex: 4,
        isLocked: true,
      },
      {
        title: 'Advanced System & Design Coding',
        category: NodeCategory.DEVOPS,
        difficulty: Difficulty.ADVANCED,
        description: `Learn to scale apps, handle caching, and structural patterns expected during the technical rounds for a ${role} role.`,
        orderIndex: 5,
        isLocked: true,
      },
    ],
  };
};

const getMockQuestions = (topicTitle: string): GeneratedQuestion[] => {
  return [
    {
      id: 'q1',
      question: `Which of the following data structures is most suitable for solving problems related to "${topicTitle}" that require Last-In-First-Out (LIFO) traversal?`,
      options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
      correctAnswer: 'Stack',
    },
    {
      id: 'q2',
      question: `In a standard technical interview question for "${topicTitle}", what is the optimal average-case time complexity of lookup in a Hash Map?`,
      options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
      correctAnswer: 'O(1)',
    },
    {
      id: 'q3',
      question: `When implementing processes related to "${topicTitle}", what major concern occurs when two processes wait infinitely for each other to release resources?`,
      options: ['Race Condition', 'Segmentation Fault', 'Deadlock', 'Stack Overflow'],
      correctAnswer: 'Deadlock',
    },
    {
      id: 'q4',
      question: `Which OOP pillar allows us to represent essential features without including background details, frequently used in "${topicTitle}" design patterns?`,
      options: ['Polymorphism', 'Abstraction', 'Encapsulation', 'Inheritance'],
      correctAnswer: 'Abstraction',
    },
    {
      id: 'q5',
      question: `Which of the following is considered an anti-pattern when writing operations relating to "${topicTitle}"?`,
      options: [
        'Using descriptive variable names',
        'Hardcoding credentials and configurations',
        'Implementing unit tests',
        'Documenting API signatures',
      ],
      correctAnswer: 'Hardcoding credentials and configurations',
    },
  ];
};
