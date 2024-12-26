import {UserType} from "./user";

/**
 * 队伍类
 */
export type TeamType = {
    id: number;
    userId: number;
    name: string;
    description?: string;
    expireTime?: Date;
    maxNum: number;
    passWord?: string;
    // todo 定义枚举值更规范
    status: number;
    createTime: Date;
    updateTime: Date;
    createUser?: UserType;
    hasJoin?: boolean;
    hasJoinNum?: number;
};