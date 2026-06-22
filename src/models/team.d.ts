

/*
队伍信息类别
 */
export  type teamType={
    id: number
    name:String ,
    description: String,
    expireTime?:Date ,//可有可无加‘？’
    maxNum: number,
    password?:String ,
    status: number,
    updateTime:Date ,
    createTime: Date,
    creatUser?:UserType;
    teamJoinNum?: number,
}


