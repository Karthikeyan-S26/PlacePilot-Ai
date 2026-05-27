import bcrypt from 'bcryptjs';
import { prisma } from '../../config/db.js';
import { Role } from '@prisma/client';
import { 
  generateAccessToken, 
  generateRefreshToken, 
  verifyRefreshToken, 
  TokenPayload 
} from '../../utils/jwt.js';

export interface RegisterInput {
  name: string;
  email: string;
  password?: string;
  college: string;
  year: number;
  branch: string;
  role?: Role;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  /**
   * Registers a new user and creates their profile.
   */
  static async register(input: RegisterInput): Promise<AuthTokens & { userId: string }> {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw { statusCode: 409, message: 'Email address is already registered' };
    }

    // Default password if none provided (e.g. if OAuth was used in future, but here password is required)
    const rawPassword = input.password || Math.random().toString(36).substring(2, 10);
    const passwordHash = await bcrypt.hash(rawPassword, 12);

    const role = input.role || Role.STUDENT;

    // Use Prisma Transaction to ensure atomicity
    const newUser = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: input.email,
          passwordHash,
          role,
        },
      });

      await tx.profile.create({
        data: {
          userId: user.id,
          name: input.name,
          collegeName: input.college,
          year: Number(input.year),
          branch: input.branch,
        },
      });

      // Initialize default streak on registration for students
      if (role === Role.STUDENT) {
        await tx.streak.create({
          data: {
            userId: user.id,
            currentCount: 0,
            longestStreak: 0,
            freezesRemaining: 3,
            lastActiveAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // set to yesterday so checkin today works
          },
        });
      }

      return user;
    });

    const payload: TokenPayload = {
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    };

    return {
      userId: newUser.id,
      accessToken: generateAccessToken(payload),
      refreshToken: generateRefreshToken(payload),
    };
  }

  /**
   * Logins an existing user.
   */
  static async login(email: string, password?: string): Promise<AuthTokens & { userId: string; role: Role }> {
    if (!email || !password) {
      throw { statusCode: 400, message: 'Email and password are required' };
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw { statusCode: 401, message: 'Invalid email or password' };
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw { statusCode: 401, message: 'Invalid email or password' };
    }

    const payload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      userId: user.id,
      role: user.role,
      accessToken: generateAccessToken(payload),
      refreshToken: generateRefreshToken(payload),
    };
  }

  /**
   * Refreshes the access token using a valid refresh token.
   */
  static async refresh(refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken) {
      throw { statusCode: 400, message: 'Refresh token is required' };
    }

    try {
      const decoded = verifyRefreshToken(refreshToken);

      // Verify that user still exists in our database
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user) {
        throw { statusCode: 404, message: 'User not found' };
      }

      const payload: TokenPayload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      };

      return {
        accessToken: generateAccessToken(payload),
        refreshToken: generateRefreshToken(payload), // Rotation
      };
    } catch (error: any) {
      throw { statusCode: 401, message: 'Session expired. Please log in again.' };
    }
  }

  /**
   * Fetches user profile data along with streak status.
   */
  static async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        profile: true,
        streak: {
          select: {
            currentCount: true,
            longestStreak: true,
            freezesRemaining: true,
            lastActiveAt: true,
          },
        },
      },
    });

    if (!user) {
      throw { statusCode: 404, message: 'User profile does not exist' };
    }

    return user;
  }
}
