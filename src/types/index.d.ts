export type Testimonial = {
  stars: number;
  title: string;
  subtitle: string;
  img: string;
  name: string;
  role: string;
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

export interface INavigationLink {
  name: string;
  url: string;
  hasChildren?: boolean;
  children?: IChildNavigationLink[];
}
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
  btn1: string;
  btn2: string;
  link: string;
};
