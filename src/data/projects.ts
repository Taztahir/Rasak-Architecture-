import PortfolioImage from '../assets/Image1.jpeg';
import PortfolioImage2 from '../assets/Image2.jpeg';
import PortfolioImage3 from '../assets/Image3.jpeg';
import PortfolioImage4 from '../assets/Image4.jpeg';
import PortfolioImage5 from '../assets/Image5.jpeg';
import PortfolioImage6 from '../assets/Image6.jpeg';
import PortfolioImage7 from '../assets/Image7.jpeg';
import PortfolioImage8 from '../assets/Image8.jpeg';
import DocumentationImage from '../assets/Documentation1.jpeg';
import DocumentationImage2 from '../assets/Documentation2.jpeg';
import DocumentationImage3 from '../assets/Documentation3.jpeg';
import ExteriorImage from '../assets/RENDER1.jpeg';
import ExteriorImage2 from '../assets/RENDER2.jpeg';
import ExteriorImage3 from '../assets/RENDER3.jpeg';
import P4Image2 from '../assets/Site.jpeg';
import P4Image3 from '../assets/Site2.jpeg';
import ProjectVideo4 from '../assets/Videoatsite.mp4';
import ProjectVideo6 from '../assets/Videoatwork.mp4';
import Video4Thumbnail from '../assets/VideoThumbnail.jpeg';
import Video6Thumbnail from '../assets/VideoThumbnail2.jpeg';

export interface GalleryItem {
  src: string;
  type: 'image' | 'video';
}

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  summary: string;
  cover: string;
  gallery: GalleryItem[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Contemporary Residence',
    category: 'Interior Architecture',
    location: 'Lagos, Nigeria',
    summary:
      'A calm, contemporary home defined by warm natural textures, bespoke joinery, and functional architectural details.',
    cover: PortfolioImage,
    gallery: [
      { src: PortfolioImage, type: 'image' },
      { src: PortfolioImage2, type: 'image' },
      { src: PortfolioImage3, type: 'image' },
      { src: PortfolioImage4, type: 'image' },
    ],
  },
  {
    id: 2,
    title: 'Minimalist Living Space',
    category: 'Residential Interior',
    location: 'Lekki, Lagos',
    summary:
      'A bright, open-plan living space balancing clean spatial proportions, custom lighting, and tactile natural finishes.',
    cover: PortfolioImage5,
    gallery: [
      { src: PortfolioImage5, type: 'image' },
      { src: PortfolioImage6, type: 'image' },
      { src: PortfolioImage7, type: 'image' },
      { src: PortfolioImage8, type: 'image' },
    ],
  },
  {
    id: 3,
    title: 'Land Title & Survey Plans',
    category: 'Land Documentation',
    location: 'Lagos State',
    summary:
      'Comprehensive survey verification, Certificate of Occupancy processing, and statutory regulatory approvals.',
    cover: DocumentationImage,
    gallery: [
      { src: DocumentationImage, type: 'image' },
      { src: DocumentationImage2, type: 'image' },
      { src: DocumentationImage3, type: 'image' },
    ],
  },
  {
    id: 4,
    title: 'Site Preparation & Construction',
    category: 'On-Site Execution',
    location: 'Lagos, Nigeria',
    summary:
      'Full site mobilization, foundation engineering, and supervised structural implementation from ground-up.',
    cover: Video4Thumbnail,
    gallery: [
      { src: Video4Thumbnail, type: 'image' },
      { src: P4Image2, type: 'image' },
      { src: P4Image3, type: 'image' },
      { src: ProjectVideo4, type: 'video' },
    ],
  },
  {
    id: 5,
    title: 'Modern Villa Visualization',
    category: 'Architectural 3D Render',
    location: 'Residential Concept',
    summary:
      'Photorealistic architectural visualization detailing exterior massing, glazing, and landscape integration.',
    cover: ExteriorImage,
    gallery: [
      { src: ExteriorImage, type: 'image' },
      { src: ExteriorImage2, type: 'image' },
      { src: ExteriorImage3, type: 'image' },
    ],
  },
  {
    id: 6,
    title: 'Structural Implementation',
    category: 'Construction Management',
    location: 'Lagos, Nigeria',
    summary:
      'On-site engineering oversight ensuring structural precision, material quality, and timely project delivery.',
    cover: Video6Thumbnail,
    gallery: [
      { src: Video6Thumbnail, type: 'image' },
      { src: ProjectVideo6, type: 'video' },
    ],
  },
];
