import React from 'react';

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export interface GenerationSettings {
  prompt: string;
  negativePrompt: string;
  aspectRatio: AspectRatio;
  steps: number;
  cfgScale: number;
  stylePreset: string;
  seed?: number;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: string;
  aspectRatio: AspectRatio;
  settings: GenerationSettings;
}

export enum View {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  GENERATOR = 'GENERATOR',
  GALLERY = 'GALLERY',
  ADMIN = 'ADMIN',
  CONTACT = 'CONTACT',
}

export interface User {
  name: string;
  email: string;
  credits: number;
  avatar: string;
}

export interface NavItem {
  label: string;
  icon: React.ComponentType<any>;
  view: View;
}