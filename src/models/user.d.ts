/**
 * 用户类
 */
export type UserType = {
    userId: number;
    username: string;
    userAccount: string;
    avatarUrl?: string;
    gender: number;
    profile?: string;
    phone?: string;
    email?: string;
    userStatus: number;
    userRole: number;
    planetCode: string;
    tags?: string[];
    createTime: Date;
};