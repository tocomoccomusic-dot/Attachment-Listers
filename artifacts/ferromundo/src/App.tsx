import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { Home } from "@/pages/Home";
import { Ofertas } from "@/pages/Ofertas";
import { Sucursales } from "@/pages/Sucursales";
import { Contacto } from "@/pages/Contacto";
import { Trabaja } from "@/pages/Trabaja";
import { ServicioTecnico } from "@/pages/ServicioTecnico";
import { FAQ } from "@/pages/FAQ";
import { Terminos } from "@/pages/Terminos";
import { PoliticasDevolucion } from "@/pages/PoliticasDevolucion";
import { Privacidad } from "@/pages/Privacidad";
import { DerechosDatos } from "@/pages/DerechosDatos";
import { Arrepentimiento } from "@/pages/Arrepentimiento";
import { ProductDetail } from "@/pages/ProductDetail";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/ofertas" component={Ofertas} />
          <Route path="/sucursales" component={Sucursales} />
          <Route path="/contacto" component={Contacto} />
          <Route path="/trabaja" component={Trabaja} />
          <Route path="/servicio-tecnico" component={ServicioTecnico} />
          <Route path="/faq" component={FAQ} />
          <Route path="/terminos" component={Terminos} />
          <Route path="/politicas-devolucion" component={PoliticasDevolucion} />
          <Route path="/privacidad" component={Privacidad} />
          <Route path="/derechos-datos" component={DerechosDatos} />
          <Route path="/arrepentimiento" component={Arrepentimiento} />
          <Route path="/producto/:id" component={ProductDetail} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
