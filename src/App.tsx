import { Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";
import "./App.css";
import { MovieInfoPage } from "./pages/MovieInfoPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { MoviesPage } from "./pages/MoviesPage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-center" richColors />
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<MoviesPage />} />
          <Route path="/favorites" element={<MoviesPage />} />
          <Route path="/:id" element={<MovieInfoPage />} />
        </Routes>
      </main>
    </QueryClientProvider>
  );
}

export default App;
