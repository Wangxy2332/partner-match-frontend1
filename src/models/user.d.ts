

/*
用户类别
 */
export type userType={
    id: number
    username: string,
    profile?: string,
    userAccount: string,
    avatarUrl?: string,  // 假设这里应该是avatarUrl
    gender: number,
    phone: string,
    email: string,
    userStatus: number,
    userRole: number,
    planetCode: string,
    tags: string[] | string | undefined,
    createTime: Date,
}


