import { Toaster as SonnerToaster } from "sonner";

function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        style: {
          fontFamily: "var(--font-pixel)",
          border: "2px solid black",
          borderRadius: "0px",
          boxShadow: "4px 4px 0px 0px var(--background-primary)",
        },
      }}
    />
  );
}

export { Toaster };
