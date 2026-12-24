"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@repo/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@repo/ui/drawer";

const DESKTOP_BREAKPOINT = "(min-width: 768px)";

const useIsDesktop = () => {
    const [isDesktop, setIsDesktop] = useState(false);
    useEffect(() => {
        const m = window.matchMedia(DESKTOP_BREAKPOINT);
        const handler = () => setIsDesktop(m.matches);
        queueMicrotask(() => handler());
        m.addEventListener("change", handler);
        return () => m.removeEventListener("change", handler);
    }, []);
    return isDesktop;
};

const A2HSContent = ({
    isIOS,
    onNotNow,
    onDoNotShowAgain,
}: {
    isIOS: boolean;
    onNotNow: () => void;
    onDoNotShowAgain: () => void;
}) => {
    return (
        <>
            <p className="text-muted-foreground text-sm leading-relaxed">
                {isIOS ? (
                    <>
                        📲 Tap the <strong>Share</strong> button in Safari, then choose{" "}
                        <strong>“Add to Home Screen”</strong> to install. Quick and easy!
                    </>
                ) : (
                    <>
                        📱 Use your browser’s <strong>“Add to Home Screen”</strong> or install
                        prompt to get the app on your device.
                    </>
                )}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                <button
                    type="button"
                    onClick={onNotNow}
                    className="text-muted-foreground hover:text-foreground text-sm underline-offset-2 hover:underline"
                >
                    Not now
                </button>
                <button
                    type="button"
                    onClick={onDoNotShowAgain}
                    className="text-muted-foreground hover:text-foreground text-sm underline-offset-2 hover:underline"
                >
                    Do not tell me again
                </button>
            </div>
        </>
    );
};

interface A2HSPromptProps {
    isIOS: boolean;
    onNotNow: () => void;
    onDoNotShowAgain: () => void;
}

export const A2HSPrompt = ({ isIOS, onNotNow, onDoNotShowAgain }: A2HSPromptProps) => {
    const isDesktop = useIsDesktop();

    const handleOpenChange = (open: boolean) => {
        if (!open) onNotNow();
    };

    const content = (
        <A2HSContent isIOS={isIOS} onNotNow={onNotNow} onDoNotShowAgain={onDoNotShowAgain} />
    );

    if (isDesktop) {
        return (
            <Dialog open onOpenChange={handleOpenChange}>
                <DialogContent className="max-w-sm" showCloseButton>
                    <DialogHeader>
                        <DialogTitle>📱 Add to Home Screen</DialogTitle>
                    </DialogHeader>
                    <div className="px-1">{content}</div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Drawer open onOpenChange={handleOpenChange} direction="bottom">
            <DrawerContent className="max-h-[85vh] border-t">
                <div className="mx-auto w-full max-w-lg">
                    <DrawerHeader>
                        <DrawerTitle>📱 Add to Home Screen</DrawerTitle>
                    </DrawerHeader>
                    <div className="px-4 pb-6 pt-0">{content}</div>
                </div>
            </DrawerContent>
        </Drawer>
    );
};
