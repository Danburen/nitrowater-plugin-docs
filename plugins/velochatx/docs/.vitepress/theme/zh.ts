import {defineConfig} from "vitepress";

const guideSidebar = [
    {
        text: '介绍',
        collapsed: false,
        items: [
            { text: '什么是VeloChatX',link: '/guide/intro/whats-this' },
            { text: '开始使用',link: '/guide/intro/get-start' },
            { text: '平台支持', link: '/guide/intro/platforms' },
        ],
    },
    {
        text: '配置',
        collapsed: false,
        items:[
            { text: '主配置',link: '/guide/config/main' },
            { text: '消息与本地化',link: '/guide/config/messages' },
            { text: '服务器与频道',link: '/guide/config/cross-server-chat' },
            { text: '玩家进出广播',link: '/guide/config/passive-broadcast' },
            { text: '定时广播',link: '/guide/config/active-broadcast' },
            { text: '配置维护与升级',link: '/guide/config/maintenance' },
        ]
    },
    {
        text: '实验性功能',
        collapsed: false,
        items: [
            { text: 'NitroWater 远程平台（实验性）', link: '/guide/remote' },
            { text: '隐私协议', link: '/privacy' },
        ],
    },
    {
        text: '权限和指令',
        link: '/reference/cmdsAndPerms'
    },
    {
        text: '占位符',link: '/reference/placeholder'
    },
    {
        text: '未来计划', link: '/roadmap'
    },
];

export const zhThemeConfig = {
    nav: [
        { text: '首页', link: '/' },
        { text: '指南', link: '/guide/intro/whats-this' },
        { text: '参考', link: '/reference/cmdsAndPerms' },
        { text: '实验性', link: '/guide/remote' },
        { text: '未来计划', link: '/roadmap' },
    ],
    sidebar: {
        '/guide/': guideSidebar,
        '/privacy': guideSidebar,
        '/roadmap': guideSidebar,
        '/reference/':[
            {
                text: '参考',
                items:[
                    {
                        text: '权限和指令',
                        link: '/reference/cmdsAndPerms'
                    },
                    {
                        text: '占位符',link: '/reference/placeholder'
                    }
                ]
            }
        ]
    },
    footer:{
        copyright: 'Copyright © 2026 Danburen. All Rights Reserved'
    },
    lastUpdated: {
        text: '最后更新于',
        formatOptions: {
            dateStyle: 'full',
            timeStyle: 'medium'
        }
    }
}
