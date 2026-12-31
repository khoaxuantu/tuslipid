import { WorkProps } from "@/components/about/types";
import { BlogProps } from "@/components/blogs/types";
import { JSX, SVGProps } from "react";
import CodepenIcon from "../components/global/icons/CodepenIcon";
import DevToIcon from "../components/global/icons/DevToIcon";
import DiscordIcon from "../components/global/icons/DiscordIcon";
import FbIcon from "../components/global/icons/FbIcon";
import GithubIcon from "../components/global/icons/GithubIcon";
import LinkedinIcon from "../components/global/icons/LinkedinIcon";
import MailIcon from "../components/global/icons/MailIcon";
import RedditIcon from "../components/global/icons/RedditIcon";

export interface SocialMediaProps {
  id: string;
  url: string;
  icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
}

export interface RoutingProps {
  url: string;
  content: string;
}

export interface TraitProps {
  title: string;
  href: string;
}

interface ActivityProps {
  title: string;
  time: string;
  position: string;
  location: string;
}

export const SOCIAL_MEDIA_INFO_LIST: SocialMediaProps[] = [
  {
    id: "mail",
    url: "mailto:tungxk2908@gmail.com",
    icon: MailIcon,
  },
  {
    id: "linkedin",
    url: "https://www.linkedin.com/in/xuan-khoa-tu-nguyen/",
    icon: LinkedinIcon,
  },
  {
    id: "github",
    url: "https://github.com/khoaxuantu",
    icon: GithubIcon,
  },
  {
    id: "facebook",
    url: "https://www.facebook.com/xuankhoatu.nguyen/",
    icon: FbIcon,
  },
  {
    id: "discord",
    url: "https://discordapp.com/users/623530338869837825",
    icon: DiscordIcon,
  },
  {
    id: "reddit",
    url: "https://www.reddit.com/user/khoaxuantu",
    icon: RedditIcon,
  },
  {
    id: "dev-to",
    url: "https://dev.to/khoaxuantu",
    icon: DevToIcon,
  },
  {
    id: "codepen",
    url: "https://codepen.io/khoaxuantu",
    icon: CodepenIcon,
  },
];

export const NAV_BTN_INFO_LIST: RoutingProps[] = [
  {
    url: "/about",
    content: "About",
  },
  {
    url: "/traits",
    content: "Traits",
  },
  {
    url: "/projects",
    content: "Projects",
  },
  {
    url: "/blogs",
    content: "Blogs",
  },
  {
    url: "/contact",
    content: "Contact",
  },
];

export const WORK_INFO_LIST: WorkProps[] = [
  {
    name: "FPT Software (Senior)",
    content: {
      title: "Software Engineer",
      company: "FPT Software",
      time: "07/2026 - Ongoing",
      location: "Hanoi, Vietnam",
      description: [
        `<b>The US client - Internet of Things domain</b>`,
        `Spearheaded the rebuilding of the IoT firmware delivery backend service from vendor \
        outsourcing to in-house client, covering control plane and data plane architecture, scaling
        1000+ firmware binary versions and ~400 thousands connected devices.`,
        `Designed 35+ APIs composed of contracts on over-the-air (OTA) connected devices, \
        bluetooth-low-energy (BLE) communication flow, firmware stores and device stores.`,
        `Designed 3 core entites (firmware, device, phone) composed of 15+ relational database \
        tables.`,
        `Designed 2+ new repositories, 4+ CI/CD pipelines on 5 isolated environments (production, \
        preview, e2e testing, development cloud and localhost).`,
        `Designed database seeding baselines for 5 environments, providing a testing dataset of \
        1000+ firmware, 300+ thousands connected devices and 300+ thousands phones.`,
        `Deployed API services complied with multi-cloud compatibility, including AWS and \
        Alibaba Cloud.`,
        `Proficient in a range of technologies, including Node.js, Next.js, MySQL, Docker, AWS, \
        Alibaba Cloud, Gitlab, Claude.`,
        ``,
        `<b>The Singapore client - Aviation domain</b>`,
        `Joined a squad maintaining systems for a Emergency Operations Center client that monitor \
        ~500 flights/day and emit 375+ thousands flight maintenance events per month.`,
        `Proficient in a range of technologies, including Java, Next.js, DynamoDB, Redis, Docker,\
        AWS, Bitbucket, Github Copilot.`,
        `Updating...`,
      ],
    },
  },
  {
    name: "PIXTA Vietnam Co. Ltd (Middle)",
    content: {
      title: "Software Engineer - Potonow",
      company: "Pixta",
      time: "04/2024 - 07/2026",
      location: "Hanoi, Vietnam",
      description: [
        `Spearheaded the development and maintenance of the <a href="https://potonow.vn" target="_blank" rel="noreferrer">Potonow</a> product,
        resulting in more than 24000 registered users (~5500 photographers), 3300 bookings, 13000
        offers, and ~20% conversion rate.`,
        `Overhauled the code base architecture and conventions, and optimized core modules,
        significantly reducing development time and error prone, and maintaining a bug rate of ~8%
        per quarter.`,
        `Scaled up the system to be able to handle traffic at 60 requests per second stably and up
        to 5000 requests per second.`,
        `Collaborated closely with the product owner and managers to plan, architect, and execute
        the end-to-end product lifecycle::
        <ul style="padding-top: var(--spacing-y-1);list-style-type:disc; list-style-position:inside">
          <li>Engineered the core business domains for the platform's central photoshoot management system.</li>
          <li>Designed and operated payment integrations, featuring compatibility between 6+ versions of fee models and add-ons.</li>
          <li>Designed and implemented a localized multi-channel communication system, supporting real-time chat, transactional mailing, and push notifications; and featuring a dynamic engine running 100+ customizable templates.</li>
          <li>Built a secure, scalable module for user management that handles authentication, RBAC, and user profile lifecycles.</li>
          <li>Authored robust, SEO-optimized blogs integrated directly into the core application layout, resulted in 150 published articles.</li>
          <li>Designed and implemented a centralized gallery storage that serves 100+ thousands images with ~500GB in total.</li>
          <li>Connected the platform's backend on AWS to the Gemini Enterprise Agent Platform to enable the AI suggestion module on clients.</li>
          <li>Integrated AWS CloudWatch with Slack and mailing channels to alert the development team to critical system events in real time.</li>
        </ul>`,
        `Proficient in a range of technologies, including Next.js, NestJS, MongoDB,
        ChakraUI, Docker, Terraform, AWS, GCP, Firebase.`,
      ],
    },
  },
  {
    name: "PIXTA Vietnam Co. Ltd (Junior)",
    content: {
      title: "Web Developer - PixtaStock",
      company: "Pixta",
      time: "06/2023 - 04/2024",
      location: "Hanoi, Vietnam",
      description: [
        `Developed and maintained <a href="https://pixtastock.com" target="_blank" rel="noreferrer">PixtaStock</a>'s
        item flow system, which processes from 20000 to 40000 media items per day.`,
        `Stabilized internal workers of the EPS-format item flow, assured them to process fluently
        up to 25000 files per day.`,
        `Contributed 30% effort to migrating all the media processing flow databases from MongoDB
        to MySQL, preserving 270GB data.`,
        `Collaborated closely with the Japan product design team to maintain PixtaStock's
        frontend, admin panel, and internal tools.`,
        `Optimized the footage thumbnail and updated approximately 28M records for the related
        footage metadata.`,
        `Provided technical support to resolve and monitor PixtaStock's issues reported
        by the customers.`,
        `Proficient in a range of technologies, including Ruby on Rails, React, NodeJS, MySQL,
        MongoDB, Docker, Kubernetes, AWS.`,
      ],
    },
  },
  {
    name: "Pegatron",
    content: {
      title: "MIS Developer Intern",
      company: "Pegatron",
      time: "02/2022 - 06/2022",
      location: "Taipei, Taiwan",
      description: [
        `Participated in the Shop Floor Information System (SFIS) development team, \
which processes the data to integrate it with Pegatron's manufacturing process \
among 7 global and 2 local factories.`,
        `Learned how to track and update the data flow, manage and develop Pegatron's \
databases via Oracle Database.`,
        `Published 30 SQL data transformation scripts, which were applied to the factory data \
transformation processes.`,
      ],
    },
  },
  {
    name: "Techman Robot Inc.",
    content: {
      title: "Robotic Automation Engineering Trainee",
      company: "Techman",
      time: "06/2020 - 08/2020",
      location: "Taoyuan, Taiwan",
      description: [
        `Got training in practical robotic processing and functioning. \
(Robotic arm, AI, IoT, Computer vision)`,
        `Developed the TM robotic automation project and presented the project \
at the 2020 Taipei Industrial Automation Exhibition.`,
        `Won the First Prize in the Projects competition held by the company.`,
      ],
    },
  },
];

export const ACTIVITY_INFO_LIST: ActivityProps[] = [
  {
    title: "GDG DevFest Hanoi 2026",
    time: "11/2026",
    position: "GDG Hanoi Technical Core Team",
    location: "Hanoi",
  },
  {
    title: "Google I/O Extended Hanoi x AI Riser Vietnam 2026",
    time: "08/2026",
    position: "GDG Hanoi Technical Core Team",
    location: "Hanoi",
  },
  {
    title: "Build with AI Hanoi 2026",
    time: "04/2026",
    position: "GDG Hanoi Technical Core Team",
    location: "Hanoi",
  },
  {
    title: "GDG DevFest Hanoi 2025",
    time: "11/2025",
    position: "GDG Hanoi Technical Core Team",
    location: "Hanoi",
  },
  {
    title: "Google I/O Extended Hanoi 2025",
    time: "07/2025",
    position: "GDG Hanoi Technical Core Team",
    location: "Hanoi",
  },
  {
    title: "Build with AI Hanoi 2025",
    time: "04/2025",
    position: "GDG Hanoi Technical Core Team",
    location: "Hanoi",
  },
  {
    title: "GDG DevFest Hanoi 2024",
    time: "11/2024",
    position: "GDG Hanoi Technical Core Team Extended",
    location: "Hanoi",
  },
  {
    title: "Google I/O Extended Hanoi 2024",
    time: "07/2024",
    position: "GDG Hanoi Technical Collaborator",
    location: "Hanoi",
  },
  {
    title: "NTUST-VSA Vietnam Culture Festival",
    time: "05/2019",
    position: "NTUST-VSA Onsite Technical Collaborator",
    location: "Taipei",
  },
];

export const TRAIT_INFO_LIST: TraitProps[] = [
  {
    title: "IQ",
    href: "/traits/iq",
  },
  {
    title: "EQ",
    href: "/traits/eq",
  },
  {
    title: "Personality",
    href: "/traits/personality",
  },
  {
    title: "ADHD",
    href: "/traits/adhd",
  },
];

export const BLOG_INFO_DICT: { [id: string]: BlogProps } = {
  great_ytb_channels_1: {
    id: "great_ytb_channels_1",
    title: "Great Youtube Channels (Part 1)",
    brief_description: `I watch youtube a lot, and I make a list of youtube channels \
I have watched that you may find interesting. Here is part 1 of my list...`,
    url: "/great-ytb-channels-1",
    file: "great_ytb_channels_1.md",
    tags: ["casual"],
    date: new Date("Apr 26 2023 22:35:23 GMT+0800"),
    updatedAt: new Date("Apr 26 2023 22:35:23 GMT+0800"),
  },
  great_ytb_channels_2: {
    id: "great_ytb_channels_2",
    title: "Great Youtube Channels (Part 2)",
    brief_description: `I watch youtube a lot, and I make a list of youtube channels \
I have watched that you may find interesting. Here is part 2 of my list...`,
    url: "/great-ytb-channels-2",
    file: "great_ytb_channels_2.md",
    date: new Date("Apr 27 2023 13:30:59 GMT+0800"),
    tags: ["casual"],
    updatedAt: new Date("Apr 26 2023 22:35:23 GMT+0800"),
  },
  markdown_starter: {
    id: "markdown_starter",
    title: "Get Started with Markdown",
    brief_description: "My markdown theme which is generated by React Markdown.",
    url: "/markdown-starter",
    file: "markdown_starter.mdx",
    tags: ["casual"],
    date: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  learn_from_react_bun_boilerplate: {
    id: "learn_from_react_bun_boilerplate",
    title: "What I Learned After Re-creating a React Boilerplate",
    brief_description: `We can learn by re-creating something. This post is \
about which things I discovered just by a React boilerplate.`,
    url: "/learn-from-react-bun-boilerplate",
    file: "react_bun_boilerplate.md",
    tags: ["bun", "typescript", "code"],
    date: new Date("Sun Oct 22 2023 19:43:00 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  data_adapter_template: {
    id: "data_adapter_template",
    title: "A Template for Building Your Own Data Migration Code",
    brief_description: `Imagine you are facing a complex data migration task scenario involving \
many data sources and intricate transformations. You want to build an efficient script to migrate \
the data, what is your solution?`,
    url: "/data-adapter-template",
    file: "data_adapter_template.md",
    tags: ["typescript", "oop", "code"],
    date: new Date("Fri Mar 15 2024 13:58:21 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  mysql_notes: {
    id: "mysql_notes",
    title: "(My)SQL Notes",
    brief_description: `I did a MySQL challenge, but I forgot almost everything after that, so \
I left these notes here for further references.`,
    url: "/mysql-notes",
    file: "mysql_notes.md",
    tags: ["sql", "database"],
    date: new Date("Wed Jun 05 2024 20:38:49 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  how_did_my_coding_journey_start: {
    id: "how_did_my_coding_journey_start",
    title: "How Did My Coding Journey Start?",
    brief_description: `I did not start with Computer Science-based. My undergraduate major was \
Mechanical Engineering. So changing the major during the ongoing program was a stressful journey. \
Here I want to share how I overcome it.`,
    url: "/how-did-my-coding-journey-start",
    file: "how_did_my_coding_journey_start.md",
    tags: ["casual"],
    date: new Date("Fri Nov 29 2024 00:11:53 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  my_chosen_tech_stack: {
    id: "my_chosen_tech_stack",
    title: "My Chosen Tech Stack",
    brief_description: `Every programmer begins with a "starter pack" of tools and knowledge, but \
the sheer breadth and depth of programming can quickly become overwhelming.`,
    url: "/my-chosen-tech-stack",
    file: "my_chosen_tech_stack.md",
    tags: ["code"],
    date: new Date("Fri Jan 28 2025 01:03:16 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  frontend_101: {
    id: "frontend_101",
    title: "The Web Frontend 101",
    brief_description: `Can you summary your frontend knowledge to featured concepts so we can \
have an overview of what frontend development is?`,
    url: "/frontend-101",
    file: "frontend_101.md",
    tags: ["code"],
    date: new Date("Mon Feb 24 2025 21:59:22 GMT+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  my_trip_to_shanghai: {
    id: "a_trip_to_shanghai",
    title: "My Trip to Shanghai",
    brief_description:
      "I rewarded myself five days in Shanghai. It was exhausted, joyful and memorable. 🤓",
    url: "/my-trip-to-shanghai",
    file: "a_trip_to_shanghai.mdx",
    tags: ["casual"],
    date: new Date("2025-08-29T00:00:00.000+0700"),
    updatedAt: new Date("Thu Mar 23 2023 23:10:33 GMT+0700"),
  },
  me_at_ado_stadium_live_2026: {
    id: "me_at_ado_stadium_live_2026",
    title: 'Me at Ado Stadium Live 2026 "Ao"',
    brief_description: `This is the first time I went to my favorite singer's live concert; \
perhaps it is my most awesome experience so far... ߹𖥦߹`,
    url: "/me-at-ado-stadium-live-2026",
    file: "me_at_ado_stadium_live_2026.mdx",
    tags: ["casual"],
    date: new Date("2026-07-06T00:00:00.000+0700"),
    updatedAt: new Date("2026-08-29T00:00:00.000+0700"),
  },
  my_love_language: {
    id: "my_love_language",
    title: "My Love Language",
    brief_description: "...",
    url: "/my-love-language",
    file: "my_love_language.md",
    tags: ["casual"],
    date: new Date("2026-09-20T00:00:00.000+0700"),
    updatedAt: new Date("2026-09-20T00:00:00.000+0700"),
  },
};

export const BLOG_INFO_LIST: { dictKey: string; date: string }[] = [
  { dictKey: "great_ytb_channels_1", date: "Apr 26 2023 22:35:23 GMT+0800" },
  { dictKey: "great_ytb_channels_2", date: "Apr 27 2023 13:30:59 GMT+0800" },
  { dictKey: "markdown_starter", date: "Thu Mar 23 2023 23:10:33 GMT+0700" },
  {
    dictKey: "learn_from_react_bun_boilerplate",
    date: "Sun Oct 22 2023 19:43:00 GMT+0700",
  },
  {
    dictKey: "data_adapter_template",
    date: "Fri Mar 15 2024 13:58:21 GMT+0700",
  },
  { dictKey: "mysql_notes", date: "Wed Jun 05 2024 20:38:49 GMT+0700" },
  {
    dictKey: "how_did_my_coding_journey_start",
    date: "Fri Nov 29 2024 00:11:53 GMT+0700",
  },
  {
    dictKey: "my_chosen_tech_stack",
    date: "Fri Jan 28 2025 01:03:16 GMT+0700",
  },
  { dictKey: "frontend_101", date: "Mon Feb 24 2025 21:59:22 GMT+0700" },
  { dictKey: "my_trip_to_shanghai", date: "2025-08-29T00:00:00.000+0700" },
  {
    dictKey: "me_at_ado_stadium_live_2026",
    date: "2026-07-06T00:00:00.000+0700",
  },
  {
    dictKey: "my_love_language",
    date: "2026-09-20T00:00:00.000+0700",
  },
];
