import { createRouter, createWebHistory } from 'vue-router'
import registerView from '../views/register.vue'
import loginView from '../views/login.vue'
import homeView from '../views/home.vue'
import discussionView from '../views/discussion.vue'
import discussionPostView from '../views/discussionPost.vue'
import userBookmarksView from '../views/userBookmarks.vue'
import userDiscussionView from '../views/userDiscussionView.vue'
import settingProfileView from '../views/settingProfile.vue'
import settingAccountView from '../views/settingAccount.vue'

import sdIntroView from '../views/sdIntro.vue'
import sdCacahView from '../views/sdCacah.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/register',
      name: 'register',
      component: registerView
    },
    {
      path: '/login',
      name: 'login',
      component: loginView
    },
    {
      path: '/',
      name: 'home',
      component: homeView,
    },
    {
      path: '/discussion',
      name: 'discussion',
      component: discussionView,
    },
    {
      path: '/discussion/:postId',
      name: 'discussionId',
      component: discussionPostView,
    },
    {
      path: '/user/bookmarks',
      name: 'user-bookmarks',
      component: userBookmarksView,
    },
    {
      path: '/user/discussion',
      name: 'user-discussion',
      component: userDiscussionView,
    },
    {
      path: '/settings/profile',
      name: 'settings-profile',
      component: settingProfileView,
    },
    {
      path: '/settings/account',
      name: 'settings-account',
      component: settingAccountView,
    },
    {
      path: '/sd/introduction',
      name: 'sd-intro',
      component: sdIntroView,
    },
    {
      path: '/sd/bilangan-cacah',
      name: 'sd-cacah',
      component: sdCacahView,
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue')
    // }
  ]
})



export default router
