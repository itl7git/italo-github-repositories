import { ThemeProvider } from "styled-components";
import { QueryClientProvider } from "@tanstack/react-query";
import { defaultTheme } from "./styles/themes/default";
import { BrowserRouter } from "react-router";
import { Router } from "./Router";
import { GlobalStyle } from "./styles/global";
import { queryClient } from "./lib/react-query";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={defaultTheme}>
        <BrowserRouter>
          <Router />
        </BrowserRouter>
        <GlobalStyle />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
