import { AspectRatio } from './types';
import { 
  LayoutDashboard, 
  Wand2, 
  Image as ImageIcon, 
  BarChart3,
  MessageSquare
} from 'lucide-react';

export const STYLE_PRESETS = [
  { id: 'none', label: 'No Style' },
  { id: 'photorealistic', label: 'Photorealistic' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'anime', label: 'Anime / Manga' },
  { id: 'digital-art', label: 'Digital Art' },
  { id: 'oil-painting', label: 'Oil Painting' },
  { id: '3d-render', label: '3D Render' },
  { id: 'cyberpunk', label: 'Cyberpunk' },
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string; icon: string }[] = [
  { value: '1:1', label: 'Square (1:1)', icon: '▢' },
  { value: '16:9', label: 'Landscape (16:9)', icon: '▭' },
  { value: '9:16', label: 'Portrait (9:16)', icon: '▯' },
  { value: '4:3', label: 'Classic (4:3)', icon: '▤' },
];

export const NAV_ITEMS = [
  { label: 'Home', icon: LayoutDashboard, view: 'LANDING' },
  { label: 'Create', icon: Wand2, view: 'GENERATOR' },
  { label: 'Gallery', icon: ImageIcon, view: 'GALLERY' },
  { label: 'Analytics', icon: BarChart3, view: 'ADMIN' },
  { label: 'Contact', icon: MessageSquare, view: 'CONTACT' },
] as const;

export const MOCK_USER = {
  name: 'Abdiwahaab',
  email: 'abdi@somaliai.com',
  credits: 150,
  avatar: 'https://picsum.photos/seed/useravatar/64/64',
};