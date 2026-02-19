import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Send, CheckCircle2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import type { Review } from "@shared/schema";
import heroGutter from "@/assets/images/hero-gutter.jpg";

function StarRating({ rating, onRate, interactive = false }: { rating: number; onRate?: (r: number) => void; interactive?: boolean }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-5 h-5 ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} ${interactive ? "cursor-pointer hover:scale-110 transition-transform" : ""}`}
          onClick={() => interactive && onRate?.(star)}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="border-none shadow-lg hover:shadow-xl transition-shadow" data-testid={`card-review-${review.id}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <StarRating rating={review.rating} />
          <span className="text-xs text-muted-foreground">
            {new Date(review.createdAt).toLocaleDateString("en-AU", { year: "numeric", month: "short", day: "numeric" })}
          </span>
        </div>
        <p className="text-foreground leading-relaxed mb-4">"{review.message}"</p>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-heading font-bold text-lg">{review.name.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <p className="font-heading font-bold text-secondary text-sm">{review.name}</p>
            <p className="text-xs text-muted-foreground">{review.location}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Reviews() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const submitMutation = useMutation({
    mutationFn: async (data: { name: string; location: string; rating: number; message: string }) => {
      const res = await apiRequest("POST", "/api/reviews", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      setName("");
      setLocation("");
      setRating(5);
      setMessage("");
    },
  });

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroGutter} alt="Gutter Cleaning" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase leading-tight mb-4">
            Customer Reviews
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-6">
            See what our customers have to say about our gutter cleaning services.
          </p>
          {reviews.length > 0 && (
            <div className="flex items-center justify-center gap-3">
              <StarRating rating={Math.round(parseFloat(averageRating))} />
              <span className="text-2xl font-heading font-bold text-white">{averageRating}</span>
              <span className="text-gray-400">({reviews.length} review{reviews.length !== 1 ? "s" : ""})</span>
            </div>
          )}
        </div>
      </div>

      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Loading reviews...</p>
            </div>
          ) : reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-2">No reviews yet.</p>
              <p className="text-muted-foreground">Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">Share Your Experience</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-black text-secondary uppercase">Leave a Review</h3>
            </div>

            {submitted ? (
              <div className="text-center py-12 bg-muted rounded-2xl">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-2xl font-heading font-bold text-secondary mb-2">Thank You!</h4>
                <p className="text-muted-foreground mb-6">Your review has been submitted and will appear once approved.</p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="font-heading uppercase"
                  data-testid="button-another-review"
                >
                  Submit Another Review
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitMutation.mutate({ name, location, rating, message });
                }}
                className="space-y-6 bg-muted rounded-2xl p-8 border border-border"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary mb-2">Your Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John Smith"
                      data-testid="input-review-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary mb-2">Location *</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g. Healesville, VIC"
                      data-testid="input-review-location"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Rating *</label>
                  <StarRating rating={rating} onRate={setRating} interactive />
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Your Review *</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell us about your experience..."
                    data-testid="input-review-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitMutation.isPending}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-lg uppercase"
                  data-testid="button-submit-review"
                >
                  {submitMutation.isPending ? "Submitting..." : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Submit Review
                    </>
                  )}
                </Button>

                {submitMutation.isError && (
                  <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
