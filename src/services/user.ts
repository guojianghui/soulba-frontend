import myAxios from "../plugins/myAxios.ts";


export const getCurrentUser = async () => {
    // //查看前端是否有缓存
    // const currentUser = getCurrentUserState();
    // if (currentUser) {
    //     return currentUser;
    // }
    //前端缓存不存在用户信息 则从远端获取
    const res = await myAxios.get('/user/current');
    // @ts-ignore
    if(res.code === 0){
        //将获取的当前登录信息 存入前端缓存
        // setCurrentUserState(res.data);
        return res.data;
    }
    return null;
}

