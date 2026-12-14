import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
const RankingTikTokShop = lazy(() => import("./pages/RankingTikTokShop"));
const TikTokGo = lazy(() => import("./pages/TikTokGo"));
const Guia = lazy(() => import("./pages/Guia"));
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
const ProductResearch = lazy(() => import("./pages/ProductResearch"));
const ContenidoIA = lazy(() => import("./pages/ContenidoIA"));
const Productos = lazy(() => import("./pages/Productos"));
const AgenciaLocal = lazy(() => import("./pages/AgenciaLocal"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Login = lazy(() => import("./pages/Login"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const MiCuenta = lazy(() => import("./pages/MiCuenta"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));
const UgcStudio = lazy(() => import("./pages/UgcStudio"));
const AdminTokens = lazy(() => import("./pages/AdminTokens"));
const AdminPulso = lazy(() => import("./pages/AdminPulso"));
import RequireAuth from "./components/RequireAuth";
import RequireAdmin from "./components/RequireAdmin";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/product-research" element={<ProductResearch />} />
          <Route path="/contenido-ia" element={<ContenidoIA />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/agencia-tiktok-shop/:ciudad" element={<AgenciaLocal />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/ranking-tiktok-shop-espana" element={<RankingTikTokShop />} />
          <Route path="/tiktok-go" element={<TikTokGo />} />
          <Route path="/guias/:slug" element={<Guia />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route
            path="/ugc-studio"
            element={
              <RequireAuth>
                <UgcStudio />
              </RequireAuth>
            }
          />
          <Route
            path="/mi-cuenta"
            element={
              <RequireAuth>
                <MiCuenta />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/tokens"
            element={
              <RequireAuth>
                <RequireAdmin>
                  <AdminTokens />
                </RequireAdmin>
              </RequireAuth>
            }
          />
          <Route
            path="/admin/pulso"
            element={
              <RequireAuth>
                <RequireAdmin>
                  <AdminPulso />
                </RequireAdmin>
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
