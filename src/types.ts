/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  details: string;
  imageUrl: string;
  link?: string;
  launchYear: string;
  client?: string;
  roles?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  current: boolean;
  description: string;
  points: string[];
  skills: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  wechat: string;
  wechatQrCode: string; // Base64 or an image URL, we can supply a placeholder or let them upload
  location: string;
  availability: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  subBio: string;
  avatarUrl: string;
  resumeUrl?: string;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  contact: ContactInfo;
}

export type ActiveTab = 'work' | 'about' | 'contact';
