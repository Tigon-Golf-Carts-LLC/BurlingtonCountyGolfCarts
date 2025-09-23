import { getBackgroundImageForPage } from "@shared/backgroundImages";
import { ReactNode } from "react";

/**
 * Extract title from H1 element or infer from fallbacks
 */
export function extractPageTitle(
  h1Text?: string,
  pageTitle?: string,
  fileName?: string
): string {
  if (h1Text && h1Text.trim()) {
    return h1Text.trim();
  }
  
  if (pageTitle && pageTitle.trim()) {
    return pageTitle.trim();
  }
  
  if (fileName) {
    // Clean and normalize filename
    const cleanFileName = fileName
      .replace(/\.(tsx?|jsx?)$/, '') // Remove file extensions
      .replace(/[-_]/g, ' ') // Convert kebab/snake case to spaces
      .replace(/([A-Z])/g, ' $1') // Add space before capital letters (PascalCase)
      .replace(/\s+/g, ' ') // Normalize multiple spaces
      .trim()
      .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter
    
    return cleanFileName || "Burlington County Golf Carts";
  }
  
  return "Burlington County Golf Carts";
}

/**
 * Generate meta description with benefit sentence + phone number
 */
export function generateMetaDescription(title: string, customBenefit?: string): string {
  let benefit = customBenefit;
  
  if (!benefit) {
    // Generate benefit sentence based on title
    if (title.includes("Golf Cart") || title.includes("Vehicle")) {
      benefit = "Discover premium electric golf carts with professional service and expert support.";
    } else if (title.includes("Service")) {
      benefit = "Professional golf cart maintenance and repair services you can trust.";
    } else if (title.includes("Rental")) {
      benefit = "Flexible golf cart rental packages for any occasion or duration.";
    } else if (title.includes("Inventory")) {
      benefit = "Browse our extensive selection of new electric golf carts from trusted brands.";
    } else if (title.includes("About")) {
      benefit = "Burlington County's trusted golf cart dealer with years of experience.";
    } else if (title.includes("Contact")) {
      benefit = "Get in touch with Burlington County's premier golf cart experts.";
    } else {
      benefit = "Burlington County's premier golf cart dealership serving all your electric vehicle needs.";
    }
  }
  
  return `${benefit} Call 1-844-844-6638.`;
}

/**
 * Validate and normalize image URL
 */
function normalizeImageUrl(url: string): string {
  // Remove any whitespace
  const cleanUrl = url.trim();
  
  // Ensure URL starts with / or http
  if (!cleanUrl.startsWith('/') && !cleanUrl.startsWith('http')) {
    return `/attached_assets/${cleanUrl}`;
  }
  
  return cleanUrl;
}

/**
 * Get hero background image for Open Graph with validation
 */
export function getHeroImageForOG(
  pagePath: string,
  heroImageProp?: string,
  backgroundImageData?: string
): string {
  // Priority: explicit hero prop > background data > page-specific image > fallback
  if (heroImageProp && heroImageProp.trim()) {
    try {
      return normalizeImageUrl(heroImageProp);
    } catch {
      // Continue to next option if invalid
    }
  }
  
  if (backgroundImageData && backgroundImageData.trim()) {
    try {
      return normalizeImageUrl(backgroundImageData);
    } catch {
      // Continue to next option if invalid
    }
  }
  
  try {
    // Use the same background image system for consistency
    const pageImage = getBackgroundImageForPage(pagePath);
    return normalizeImageUrl(pageImage);
  } catch {
    // Fallback to logo
    return "/attached_assets/Burlington Golf Carts (1)_1755791539213.png";
  }
}

/**
 * Extract H1 text from React element or string - recursively traverses ReactNode trees
 */
export function extractH1Text(element: ReactNode): string | undefined {
  if (typeof element === 'string' || typeof element === 'number') {
    return String(element);
  }
  
  if (!element || typeof element === 'boolean') {
    return undefined;
  }
  
  // Handle React elements
  if (typeof element === 'object' && 'props' in element) {
    return extractTextFromChildren(element.props.children);
  }
  
  // Handle arrays of elements
  if (Array.isArray(element)) {
    return element
      .map(child => extractH1Text(child))
      .filter(Boolean)
      .join('')
      .trim() || undefined;
  }
  
  return undefined;
}

/**
 * Recursively extract text from ReactNode children
 */
function extractTextFromChildren(children: ReactNode): string | undefined {
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  
  if (Array.isArray(children)) {
    const text = children
      .map(child => extractH1Text(child))
      .filter(Boolean)
      .join('')
      .trim();
    return text || undefined;
  }
  
  if (children && typeof children === 'object' && 'props' in children) {
    return extractTextFromChildren(children.props.children);
  }
  
  return undefined;
}

/**
 * Create complete SEO metadata object
 */
export interface SEOMetadata {
  title: string;
  description: string;
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  canonicalUrl?: string;
}

export function createSEOMetadata({
  h1Text,
  pageTitle,
  fileName,
  pagePath,
  customBenefit,
  heroImage,
  baseUrl = "https://burlingtoncountygolfcarts.com"
}: {
  h1Text?: string;
  pageTitle?: string;
  fileName?: string;
  pagePath: string;
  customBenefit?: string;
  heroImage?: string;
  baseUrl?: string;
}): SEOMetadata {
  const title = extractPageTitle(h1Text, pageTitle, fileName);
  const description = generateMetaDescription(title, customBenefit);
  const ogImage = getHeroImageForOG(pagePath, heroImage);
  const canonicalUrl = `${baseUrl}${pagePath}`;
  
  return {
    title,
    description,
    ogImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    canonicalUrl
  };
}