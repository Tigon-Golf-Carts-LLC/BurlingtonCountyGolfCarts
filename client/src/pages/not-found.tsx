import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { createSEOMetadata } from "@/lib/seo";
import { getBackgroundImageForPage } from "@shared/backgroundImages";

export default function NotFound() {
  // SEO metadata
  const seoData = createSEOMetadata({
    h1Text: "404 Page Not Found - Burlington County Golf Carts",
    pagePath: "/404",
    customBenefit: "The page you're looking for doesn't exist. Find what you need at Burlington County Golf Carts.",
    heroImage: getBackgroundImageForPage("/404")
  });
  
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <SEOHead 
        title={seoData.title}
        description={seoData.description}
        ogImage={seoData.ogImage}
        ogImageWidth={seoData.ogImageWidth}
        ogImageHeight={seoData.ogImageHeight}
        canonicalUrl={seoData.canonicalUrl}
      />
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found - Burlington County Golf Carts</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
