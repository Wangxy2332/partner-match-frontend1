import Index from "../Pages/Index.vue";
import Team from "../Pages/Team.vue";
import UserUpdatePage from "../Pages/UserUpdatePage.vue";

import SearchPage from "../Pages/SearchPage.vue";
import EditUserPage from "../Pages/EditUserPage.vue";
import SearchResultPage from "../Pages/SearchResultPage.vue";
import UserLoginPage from "../Pages/UserLoginPage.vue";
import TeamAddPage from "../Pages/TeamAddPage.vue";
import TeamUpdatePage from "../Pages/TeamUpdatePage.vue";
import User from "../Pages/User.vue";
import UserTeamJoinPage from "../Pages/UserTeamJoinPage.vue";
import UserTeamCreatePage from "../Pages/UserTeamCreatePage.vue";


const routes = [
    {path: '/index', title:'首页',component: Index},
    {path: '/team', title:'队伍',component: Team},
    {path: '/user', title:'用户个人',component: User},
    {path: '/Search', title:'搜索',component: SearchPage},
    {path: '/user/edit',title:'用户修改', component: EditUserPage },
    {path: '/user/list', title:'用户列表',component: SearchResultPage  },
    {path: '/user/login',title:'用户登录', component: UserLoginPage  },
    {path: '/team/add', title:'创建队伍',component: TeamAddPage  },
    {path: '/team/update', title:'队伍更新',component: TeamUpdatePage  },
    {path: '/user/update',title:'用户更新', component: UserUpdatePage  },
    {path: '/user/team/join', title:'用户加入队伍',component: UserTeamJoinPage  },
    {path: '/user/team/create', title: '用户创建队伍',component: UserTeamCreatePage  },
]
export default routes;