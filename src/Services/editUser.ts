import myAxios from "../plugins/myAxios.ts";

export const getEditUser = async () => {

    const res = await myAxios.get('/user/current')
    if (res.code === 0) {
        return res.data.data;
    }
}