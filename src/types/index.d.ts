export type BannerProps = {
  banner: 
  { title: string; 
    productImage: string; 
    content?: string; 
    button?: Button ;
    productT?:string;
    productD?:string;
  };
};

export type Testimonial = {
  stars: number;
  title: string;
  description: string;
  avatar: string;
  name: string;
  designation: string;
  content:string
};
export interface BlogCard {
  id: number;
  category: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  duration: number;
  href: string;
}
export interface FAQItem {
  question: string;
  answer: string;
}
export interface IChildNavigationLink {
  name: string;
  url: string;
}

export type INavigationLink =
  | {
      img: string;      
      name?: string;
      url?: string;
      hasChildren?: never;
      children?: never;
    }
  | {
      name: string;  
      url: string;
      hasChildren?: boolean;
      children?: IChildNavigationLink[];
      img?: string;
    };

export interface IndustryCard {
  title: string;
  description: string;
  icon: string;
  alt: string;
}
export interface SectionHeaderProps {
  title: string;
  description?: string;
  skewtext?: string;
  skewBg?: string;
  alignment?: 'left' | 'center' | 'right';
  textColor?: string;
  rotateY?: string;
}
export type TeamMember = {
  name: string;
  role: string;
  img: string;
};
export type RegularPage = {
  frontmatter: {
    title: string;
    image?: string;
    description?: string;
    meta_title?: string;
    layout?: string;
    draft?: boolean;
  };
  content: string;
  slug?: string;
};

export type Post = {
  frontmatter: {
    title: string;
    meta_title?: string;
    description?: string;
    image?: string;
    categories: string[];
    author: string;
    tags: string[];
    date?: string;
    draft?: boolean;
  };
  slug?: string;
  content?: string;
};

export type Author = {
  frontmatter: {
    title: string;
    image?: string;
    description?: string;
    meta_title?: string;
    social: [
      {
        name: string;
        icon: string;
        link: string;
      },
    ];
  };
  content?: string;
  slug?: string;
};

export type Feature = {
  button: button;
  image: string;
  bulletpoints: string[];
  content: string;
  title: string;
};

export type Testimonial = {
  name: string;
  designation: string;
  avatar: string;
  content: string;
};

export type Call_to_action = {
  enable?: boolean;
  title: string;
  description: string;
  image: string;
  button: Button;
};

export type Button = {
  enable: boolean;
  label: string;
  btnvedio: string;
  link: string;
  btngetstarted:string
};
// About me 

export interface AboutMeData {
  chartCard: {
    subtitle: string;
    title: string;
    counter: number;
    unit: string;
    year: number;
    image: { src: string; alt: string; width: number; height: number };
  };
  faceScanCard: {
    image: { src: string; alt: string; width: number; height: number };
    overlay: { src: string; alt: string; width: number; height: number };
    caption: { counter: number; unit: string; text: string };
    bottom: { title: string; subtitle: string };
  };
  successCard: {
    title: string;
    counter: number;
    unit: string;
    description: string;
    sections: { label: string; value: number; color: string }[];
  };
}

export interface IndustryItem {
  title: string;
  description: string;
  icon: string;
  alt: string;
}

export interface IndustryData {
  header?: {
    skewtext?: string;
    skewBg?: string;
    textColor?: string;
    alignment?: string;
    title?: string;
    description?: string;
    rotateY?: string;
  };
  industries: IndustryItem[];
}
export interface TechnologyCard {
  title: string;
  subtitle: string;
  tags: string[];
  image: string;
}

export interface TechnologiesData {
  header: {
    skewtext: string;
    skewBg: string;
    alignment: "left" | "center" | "right";
    title: string;
    description: string;
  };
  cards: TechnologyCard[];
}

export interface GettingStartedStep {
  stepText: string;
  skewRotate: string;
  bgColorClass: string;
  title: string;
  description: string;
  heroImage: string;
  tags: string[];
  tileImage: string;
}

export interface GettingStartedData {
  header: {
    skewtext: string;
    skewBg: string;
    alignment: "left" | "center" | "right";
    title: string;
    description: string;
    rotateY?: string;
  };
  steps: GettingStartedStep[];
}
// Smart management data
export interface SmartManagementData {
  header: {
    skewtext: string;
    skewBg: string;
    title: string;
    description?: string;
  };
  leftCard: {
    image: string;
    alt: string;
    text: string;
    counter: number;
    buttonText: string;
    buttonLink: string;
  };
  middleCard: {
    image: string;
    alt: string;
    overlayTitle: string;
    overlayText: string;
    buttonLink: string;
    floatingCardValue: number;
  };
  rightCards: Array<{
    icon: string;
    title: string;
    text: string;
  }>;
}
// testimonial
export interface PageData {
  enable?: boolean;
  stars?: string;
  title?: string;
  description?: string;
  fact: string;
  factP: string;
  count: number;
  testimonials: Testimonial[];
}


// call to action 
export interface CallToActionData {
  enable: boolean;
  title: string;
  description: string;
  button: {
    enable: boolean;
    label: string;
    link: string;
  };
  image: string;
}


// FAQ
export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQData {
  header: {
    skewtext: string;
    skewBg: string;
    alignment: "left" | "center" | "right";
    title: string;
    description: string;
  };
  items: FAQItem[];
}

// blog
export interface BlogCard {
  id: number;
  category: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  duration: number;
  href: string;
}

export interface BlogData {
  header: {
    skewtext: string;
    skewBg: string;
    alignment: "left" | "center" | "right";
    title: string;
    description: string;
    rotateY?: string;
  };
  items: BlogCard[];
}
// brandimg
export interface Brand {
  src: string;
  alt: string;
}

export interface BrandData {
  brands: Brand[];
}


// footer
export interface INavChild {
  name: string;
  url: string;
}

export interface INavItem {
  name?: string;
  url?: string;
  hasChildren?: boolean;
  children?: INavChild[];
  img?: string;
}

export interface IHeader {
  logo?: string;
  menu: INavItem[];
}

export interface ISocial {
  name: string;
  icon: string;
  url: string;
}

export interface IFooterSection {
  title: string;
  links?: INavChild[];
  address?: string;
  phone?: string;
}

export interface IFooter {
  logo: string;
  description: string;
  socials: ISocial[];
  sections: IFooterSection[];
  bottomLinks: INavChild[];
}

export interface IMenuJSON {
  header: IHeader;
  footer: IFooter;
}

