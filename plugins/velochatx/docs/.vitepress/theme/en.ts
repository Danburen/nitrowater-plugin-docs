import {defineConfig} from "vitepress";

const guideSidebar = [
    {
        text: 'Introduction',
        collapsed: false,
        items: [
            { text: 'What is VeloChatX', link: '/en/guide/intro/whats-this' },
            { text: 'Getting Started', link: '/en/guide/intro/get-start' },
            { text: 'Platform Support', link: '/en/guide/intro/platforms' },
        ],
    },
    {
        text: 'Configuration',
        collapsed: false,
        items: [
            { text: 'Main Configuration', link: '/en/guide/config/main' },
            { text: 'Messages & Localization', link: '/en/guide/config/messages' },
            { text: 'Servers & Channels', link: '/en/guide/config/cross-server-chat' },
            { text: 'Entry/Exit Broadcasts', link: '/en/guide/config/passive-broadcast' },
            { text: 'Scheduled Broadcasts', link: '/en/guide/config/active-broadcast' },
            { text: 'Config Maintenance', link: '/en/guide/config/maintenance' },
        ]
    },
    {
        text: 'Experimental',
        collapsed: false,
        items: [
            { text: 'NitroWater Remote Platform (Experimental)', link: '/en/guide/remote' },
            { text: 'Privacy Policy', link: '/en/privacy' },
        ],
    },
    {
        text: 'Permissions & Commands',
        link: '/en/reference/cmdsAndPerms'
    },
    {
        text: 'Placeholders', link: '/en/reference/placeholder'
    },
    {
        text: 'Roadmap', link: '/en/roadmap'
    },
];

export const enThemeConfig = {
    nav: [
        { text: 'Home', link: '/en/' },
        { text: 'Guide', link: '/en/guide/intro/whats-this' },
        { text: 'Reference', link: '/en/reference/cmdsAndPerms' },
        { text: 'Experimental', link: '/en/guide/remote' },
        { text: 'Roadmap', link: '/en/roadmap' },
    ],
    sidebar: {
        '/en/guide/': guideSidebar,
        '/en/privacy': guideSidebar,
        '/en/roadmap': guideSidebar,
        '/en/reference/': [
            {
                text: 'Reference',
                items: [
                    {
                        text: 'Permissions & Commands',
                        link: '/en/reference/cmdsAndPerms'
                    },
                    {
                        text: 'Placeholders', link: '/en/reference/placeholder'
                    }
                ]
            }
        ]
    },
    footer: {
        copyright: 'Copyright © 2026 Danburen. All Rights Reserved'
    },
    lastUpdated: {
        text: 'Last updated',
        formatOptions: {
            dateStyle: 'full',
            timeStyle: 'medium'
        }
    }
}
