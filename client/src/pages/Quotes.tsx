import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Mail, Phone, Clock, User, MessageSquare, LogOut, Star, Check, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { apiRequest, getAuthToken, clearAuthToken } from "@/lib/queryClient";
import type { Review } from "@shared/schema";

interface QuoteRequest {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function Quotes() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<"quotes" | "reviews">("quotes");

  const { data: authStatus, isLoading: authLoading } = useQuery<{ isAdmin: boolean }>({
    queryKey: ["/api/admin/me"],
    queryFn: async () => {
      const token = getAuthToken();
      if (!token) return { isAdmin: false };
      const res = await fetch("/api/admin/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.json();
    },
  });

  useEffect(() => {
    if (!authLoading && authStatus && !authStatus.isAdmin) {
      setLocation("/admin/login");
    }
  }, [authStatus, authLoading, setLocation]);

  const { data: quotes, isLoading, error } = useQuery<QuoteRequest[]>({
    queryKey: ["/api/quotes"],
    queryFn: async () => {
      const token = getAuthToken();
      const res = await fetch("/api/quotes", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.status === 401) {
        setLocation("/admin/login");
        throw new Error("Unauthorized");
      }
      if (!res.ok) throw new Error("Failed to fetch quotes");
      return res.json();
    },
    enabled: !!authStatus?.isAdmin,
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/admin/reviews"],
    queryFn: async () => {
      const token = getAuthToken();
      const res = await fetch("/api/admin/reviews", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error("Failed to fetch reviews");
      return res.json();
    },
    enabled: !!authStatus?.isAdmin,
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      clearAuthToken();
    },
    onSuccess: () => {
      queryClient.clear();
      setLocation("/admin/login");
    },
  });

  const approveMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("PATCH", `/api/admin/reviews/${id}/approve`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/reviews/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
    },
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!authStatus?.isAdmin) {
    return null;
  }

  const pendingReviews = reviews.filter((r) => !r.approved).length;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-secondary text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <Link href="/" className="inline-flex items-center text-gray-300 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Website
            </Link>
            <Button
              variant="ghost"
              onClick={() => logoutMutation.mutate()}
              className="text-gray-300 hover:text-white hover:bg-white/10"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          <h1 className="text-4xl font-heading font-black uppercase">Admin Panel</h1>

          <div className="flex gap-4 mt-6">
            <button
              onClick={() => setActiveTab("quotes")}
              className={`px-4 py-2 font-heading font-bold uppercase text-sm rounded-t-lg transition-colors ${activeTab === "quotes" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
              data-testid="tab-quotes"
            >
              Quote Requests {quotes ? `(${quotes.length})` : ""}
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-4 py-2 font-heading font-bold uppercase text-sm rounded-t-lg transition-colors relative ${activeTab === "reviews" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
              data-testid="tab-reviews"
            >
              Reviews ({reviews.length})
              {pendingReviews > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {pendingReviews}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {activeTab === "quotes" && (
          <>
            {isLoading && (
              <div className="text-center py-20 text-muted-foreground">Loading quote requests...</div>
            )}

            {error && (
              <div className="text-center py-20 text-destructive">Failed to load quotes. Please try again.</div>
            )}

            {quotes && quotes.length === 0 && (
              <div className="text-center py-20">
                <MessageSquare className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold text-secondary uppercase mb-2">No Quotes Yet</h3>
                <p className="text-muted-foreground">When customers submit a quote request, they will appear here.</p>
              </div>
            )}

            {quotes && quotes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quotes.map((quote) => (
                  <Card key={quote.id} className="shadow-md hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl font-heading uppercase text-secondary flex items-center gap-2">
                          <User className="w-5 h-5 text-primary" />
                          {quote.name}
                        </CardTitle>
                        <Badge variant="secondary" className="text-xs shrink-0">
                          #{quote.id}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-4 h-4 text-primary" />
                          <a href={`mailto:${quote.email}`} className="hover:text-primary transition-colors">{quote.email}</a>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-primary" />
                          <a href={`tel:${quote.phone}`} className="hover:text-primary transition-colors">{quote.phone}</a>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {new Date(quote.createdAt).toLocaleDateString("en-AU", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-3 text-sm text-foreground leading-relaxed">
                        {quote.message}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "reviews" && (
          <>
            {reviewsLoading && (
              <div className="text-center py-20 text-muted-foreground">Loading reviews...</div>
            )}

            {reviews.length === 0 && !reviewsLoading && (
              <div className="text-center py-20">
                <Star className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold text-secondary uppercase mb-2">No Reviews Yet</h3>
                <p className="text-muted-foreground">When customers submit reviews, they will appear here for approval.</p>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className={`shadow-md ${!review.approved ? "border-l-4 border-l-yellow-500" : "border-l-4 border-l-green-500"}`}>
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-heading font-bold text-secondary">{review.name}</span>
                            <span className="text-sm text-muted-foreground">{review.location}</span>
                            <Badge variant={review.approved ? "default" : "secondary"} className={review.approved ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                              {review.approved ? "Approved" : "Pending"}
                            </Badge>
                          </div>
                          <div className="flex gap-0.5 mb-2">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-4 h-4 ${s <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
                            ))}
                          </div>
                          <p className="text-sm text-foreground leading-relaxed">"{review.message}"</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(review.createdAt).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          {!review.approved && (
                            <Button
                              size="sm"
                              onClick={() => approveMutation.mutate(review.id)}
                              disabled={approveMutation.isPending}
                              className="bg-green-600 hover:bg-green-700"
                              data-testid={`button-approve-${review.id}`}
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteMutation.mutate(review.id)}
                            disabled={deleteMutation.isPending}
                            data-testid={`button-delete-review-${review.id}`}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
