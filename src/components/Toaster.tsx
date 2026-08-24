import { Toaster as SonnerToaster } from "sonner";

/**
 * Brand-styled toast layer: sharp corners, navy on off-white, label type.
 * Mounted once in the root route.
 */
export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-center"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "bg-foreground text-background flex items-center gap-5 px-5 py-4 text-[0.8rem] leading-relaxed tracking-wide",
          title: "font-medium",
          description: "text-[0.75rem] opacity-70",
          actionButton:
            "label shrink-0 cursor-pointer border border-background/40 px-3 py-2 transition-colors duration-300 hover:bg-background hover:text-foreground",
          cancelButton: "hidden",
        },
      }}
    />
  );
}
