"use client";

import { useState } from "react";
import { generateDesignTips, type GenerateDesignTipsOutput } from "@/ai/flows/generate-design-tips";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Loader2, AlertTriangle } from "lucide-react";

export function AiTips() {
  const [result, setResult] = useState<GenerateDesignTipsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetTips = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const tips = await generateDesignTips({});
      setResult(tips);
    } catch (e) {
      setError("An error occurred while fetching tips. Please try again.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <section id="ai-pro-tips" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">AI-Powered Design Pro Tips</h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-muted-foreground">
            Get instant, AI-generated tips to level up your design skills. Click the button to get started!
          </p>
        </div>
        <div className="mt-8 flex justify-center">
          <Button size="lg" onClick={handleGetTips} disabled={loading} className="text-lg">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Lightbulb className="mr-2 h-5 w-5" />
                Get Design Tips
              </>
            )}
          </Button>
        </div>

        <div className="mt-12">
          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && (
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-headline text-2xl font-bold mb-4">Your Design Tips:</h3>
                <ul className="list-disc space-y-2 pl-5 font-body text-base text-muted-foreground">
                  {result.tips.split('- ').filter(tip => tip.trim() !== '').map((tip, index) => (
                    <li key={index}>{tip.trim()}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
